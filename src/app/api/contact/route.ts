import { NextResponse } from "next/server";
import { ConfigError, ensureTables, getSql } from "@/lib/db";
import {
  buildContactAdminEmail,
  buildContactReceiptEmail,
} from "@/lib/email-templates";
import { sendPortfolioEmails, assertMailConfigured } from "@/lib/mailer";
import { normalizeEmail, normalizeText } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as Record<
      string,
      unknown
    > | null;

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const email = normalizeEmail(body.email);
    if (!email) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const message = normalizeText(body.message, 4000);
    if (!message) {
      return NextResponse.json(
        { error: "Please enter a message (up to 4,000 characters)." },
        { status: 400 }
      );
    }

    if (body.consent !== true) {
      return NextResponse.json(
        {
          error:
            "Please provide consent under the Privacy Policy (DPDP Act, 2023) before sending.",
        },
        { status: 400 }
      );
    }

    const topic =
      typeof body.topic === "string" && body.topic.trim()
        ? body.topic.trim().slice(0, 80)
        : null;

    assertMailConfigured();
    await ensureTables();
    const sql = getSql();

    const rows = (await sql`
      INSERT INTO contact_messages (email, topic, message, dpdp_consent)
      VALUES (${email}, ${topic}, ${message}, ${true})
      RETURNING id, created_at
    `) as { id: string; created_at: string }[];

    const record = rows[0];
    const createdAt = new Date(record.created_at).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    });

    await sendPortfolioEmails({
      replyTo: email,
      adminEmail: buildContactAdminEmail({
        id: record.id,
        senderEmail: email,
        topic,
        message,
        createdAt,
      }),
      userEmail: buildContactReceiptEmail({
        senderEmail: email,
        topic,
        message,
      }),
    });

    return NextResponse.json(
      { ok: true, id: record.id, createdAt },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof ConfigError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    console.error("Contact submission error:", err);
    return NextResponse.json(
      {
        error:
          "Something went wrong while sending your message. Please try again or email directly.",
      },
      { status: 500 }
    );
  }
}
