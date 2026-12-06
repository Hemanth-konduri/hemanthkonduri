import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { ConfigError, ensureTables, getSql } from "@/lib/db";
import {
  buildDataRequestAdminEmail,
  buildDataRequestReceiptEmail,
} from "@/lib/email-templates";
import { sendPortfolioEmails, assertMailConfigured } from "@/lib/mailer";
import {
  DPDP_REQUEST_MAP,
  DpdpRequestType,
  normalizeEmail,
  normalizeText,
} from "@/lib/validation";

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

    const requestTypeRaw = body.requestType;
    if (
      typeof requestTypeRaw !== "string" ||
      !(requestTypeRaw in DPDP_REQUEST_MAP)
    ) {
      return NextResponse.json(
        { error: "Please select a valid DPDP request type." },
        { status: 400 }
      );
    }

    const requestType = requestTypeRaw as DpdpRequestType;
    const meta = DPDP_REQUEST_MAP[requestType];

    const email = normalizeEmail(body.email);
    if (!email) {
      return NextResponse.json(
        { error: "Please enter the email address associated with your data." },
        { status: 400 }
      );
    }

    const details = normalizeText(body.details, 4000);
    if (!details) {
      return NextResponse.json(
        {
          error:
            "Please describe what you would like accessed, updated, or erased.",
        },
        { status: 400 }
      );
    }

    if (body.confirmed !== true) {
      return NextResponse.json(
        {
          error:
            "Please confirm you are the Data Principal making this request.",
        },
        { status: 400 }
      );
    }

    const referenceId = `DPDP-${new Date().getFullYear()}-${crypto.randomInt(1000, 10000)}`;

    assertMailConfigured();
    await ensureTables();
    const sql = getSql();

    const rows = (await sql`
      INSERT INTO data_requests (
        reference_id,
        request_type,
        request_label,
        email,
        details,
        confirmed
      )
      VALUES (
        ${referenceId},
        ${requestType},
        ${meta.label},
        ${email},
        ${details},
        ${true}
      )
      RETURNING id, reference_id, created_at
    `) as { id: string; reference_id: string; created_at: string }[];

    const record = rows[0];
    const createdAt = new Date(record.created_at).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    });

    await sendPortfolioEmails({
      replyTo: email,
      adminEmail: buildDataRequestAdminEmail({
        referenceId: record.reference_id,
        requestLabel: meta.label,
        section: meta.section,
        requesterEmail: email,
        details,
        createdAt,
      }),
      userEmail: buildDataRequestReceiptEmail({
        referenceId: record.reference_id,
        requestLabel: meta.label,
        section: meta.section,
        requesterEmail: email,
        details,
      }),
    });

    return NextResponse.json(
      { ok: true, referenceId: record.reference_id, createdAt },
      { status: 201 }
    );
  } catch (err) {
    if (err instanceof ConfigError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    console.error("Data request error:", err);
    return NextResponse.json(
      {
        error:
          "Something went wrong while logging your request. Please try again or email directly.",
      },
      { status: 500 }
    );
  }
}
