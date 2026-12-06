import nodemailer, { type Transporter } from "nodemailer";
import { SITE_INFO } from "@/data/portfolio";
import { ConfigError } from "./db";

let cachedKey = "";
let cachedTransporter: Transporter | null = null;

function getMailConfig() {
  const user = process.env.GMAIL_USER?.trim();
  const rawPass = process.env.GMAIL_APP_PASSWORD?.trim();
  const pass = rawPass ? rawPass.replace(/\s+/g, "") : "";
  const notifyTo = process.env.CONTACT_NOTIFY_EMAIL?.trim() || user || "";

  if (!user || !pass) {
    throw new ConfigError(
      "Gmail SMTP is not configured yet. Add GMAIL_USER and GMAIL_APP_PASSWORD to your .env.local file."
    );
  }

  return { user, pass, notifyTo };
}

export function assertMailConfigured() {
  getMailConfig();
}

function getTransporter() {
  const { user, pass, notifyTo } = getMailConfig();
  const key = `${user}:${pass}`;

  if (!cachedTransporter || cachedKey !== key) {
    cachedTransporter = nodemailer.createTransport({
      service: "gmail",
      auth: { user, pass },
    });
    cachedKey = key;
  }

  return { transporter: cachedTransporter, user, notifyTo };
}

export async function sendPortfolioEmails(options: {
  replyTo: string;
  adminEmail: { subject: string; html: string; text: string };
  userEmail: { subject: string; html: string; text: string };
}) {
  const { transporter, user, notifyTo } = getTransporter();
  const fromHeader = `"${SITE_INFO.brandName} · Portfolio" <${user}>`;

  await Promise.all([
    transporter.sendMail({
      from: fromHeader,
      to: notifyTo,
      replyTo: options.replyTo,
      subject: options.adminEmail.subject,
      html: options.adminEmail.html,
      text: options.adminEmail.text,
    }),
    transporter.sendMail({
      from: fromHeader,
      to: options.replyTo,
      replyTo: notifyTo,
      subject: options.userEmail.subject,
      html: options.userEmail.html,
      text: options.userEmail.text,
    }),
  ]);
}
