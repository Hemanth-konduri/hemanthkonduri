import { SITE_INFO } from "@/data/portfolio";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatMultiline(value: string): string {
  return escapeHtml(value).replace(/\r?\n/g, "<br />");
}

function renderEmailShell({
  kicker,
  heading,
  badgeText,
  bodyHtml,
  footerNote,
}: {
  kicker: string;
  heading: string;
  badgeText: string;
  bodyHtml: string;
  footerNote: string;
}): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(heading)}</title>
</head>
<body style="margin:0;padding:0;background-color:#e9e8e8;color:#18231d;font-family:'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#e9e8e8;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;">

          <!-- Top Dark Brand Strip -->
          <tr>
            <td style="padding-bottom:14px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#18231d;border-radius:16px;padding:16px 22px;">
                <tr>
                  <td style="vertical-align:middle;">
                    <span style="display:inline-block;width:9px;height:9px;border-radius:999px;background-color:#bfdb39;vertical-align:middle;margin-right:10px;"></span>
                    <span style="font-size:13px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;color:#fafafa;vertical-align:middle;">
                      ${escapeHtml(SITE_INFO.brandName)} · Portfolio
                    </span>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;background-color:#bfdb39;color:#18231d;font-size:11px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;padding:5px 12px;border-radius:999px;">
                      ${escapeHtml(badgeText)}
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Main Off-White Card -->
          <tr>
            <td style="background-color:#fafafa;border:1px solid #d4d3d3;border-radius:20px;padding:32px 28px;">
              <p style="margin:0 0 8px 0;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,monospace;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;color:#1a5241;font-weight:600;">
                [${escapeHtml(kicker)}]
              </p>
              <h1 style="margin:0 0 22px 0;font-size:26px;line-height:1.2;font-weight:500;letter-spacing:-0.02em;color:#17231d;">
                ${escapeHtml(heading)}
              </h1>

              ${bodyHtml}
            </td>
          </tr>

          <!-- Footer Meta Bar -->
          <tr>
            <td style="padding:18px 8px 0 8px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td style="font-size:12px;line-height:1.5;color:#5c5c5c;">
                    ${escapeHtml(footerNote)}
                  </td>
                </tr>
                <tr>
                  <td style="padding-top:8px;font-size:11px;color:#5c5c5c;">
                    ${escapeHtml(SITE_INFO.copyright)} ${escapeHtml(SITE_INFO.brandName)} · ${escapeHtml(SITE_INFO.locationBadge)}
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildContactAdminEmail(params: {
  id: string;
  senderEmail: string;
  topic: string | null;
  message: string;
  createdAt: string;
}) {
  const topicLabel = params.topic?.trim() || "General Inquiry";
  const subject = `[Portfolio] ${topicLabel} from ${params.senderEmail}`;

  const bodyHtml = `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#18231d;border-radius:14px;padding:18px 20px;margin-bottom:22px;">
      <tr>
        <td style="padding-bottom:10px;">
          <span style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#bfdb39;">From</span>
          <a href="mailto:${escapeHtml(params.senderEmail)}" style="display:inline-block;margin-top:4px;font-size:16px;font-weight:500;color:#fafafa;text-decoration:none;">
            ${escapeHtml(params.senderEmail)}
          </a>
        </td>
      </tr>
      <tr>
        <td style="border-top:1px solid rgba(250,250,250,0.12);padding-top:10px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
            <tr>
              <td width="50%" style="vertical-align:top;">
                <span style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#bfdb39;">Topic</span>
                <span style="display:inline-block;margin-top:4px;font-size:14px;color:#fafafa;">${escapeHtml(topicLabel)}</span>
              </td>
              <td width="50%" style="vertical-align:top;">
                <span style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#bfdb39;">DPDP Consent</span>
                <span style="display:inline-block;margin-top:4px;font-size:14px;color:#fafafa;">Confirmed</span>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>

    <p style="margin:0 0 8px 0;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#5c5c5c;">
      Message
    </p>
    <div style="background-color:#e9e8e8;border-left:3px solid #1a5241;border-radius:12px;padding:18px 20px;font-size:15px;line-height:1.6;color:#17231d;">
      ${formatMultiline(params.message)}
    </div>

    <p style="margin:22px 0 0 0;font-size:12px;color:#5c5c5c;">
      Saved in Neon Postgres · Record ID: <span style="font-family:ui-monospace,monospace;color:#18231d;">${escapeHtml(params.id)}</span> · ${escapeHtml(params.createdAt)}
    </p>
  `;

  const html = renderEmailShell({
    kicker: "NEW MESSAGE",
    heading: "Someone reached out from your portfolio.",
    badgeText: topicLabel,
    bodyHtml,
    footerNote:
      "Hit reply directly in Gmail to respond—Reply-To is pre-set to the sender's address.",
  });

  const text = `New portfolio inquiry\n\nFrom: ${params.senderEmail}\nTopic: ${topicLabel}\nDPDP Consent: Confirmed\nRecord ID: ${params.id}\n\nMessage:\n${params.message}\n`;

  return { subject, html, text };
}

export function buildContactReceiptEmail(params: {
  senderEmail: string;
  topic: string | null;
  message: string;
}) {
  const topicLabel = params.topic?.trim() || "General Inquiry";
  const subject = `Got your message — ${SITE_INFO.brandName}`;

  const bodyHtml = `
    <p style="margin:0 0 18px 0;font-size:15px;line-height:1.65;color:#3b3b3b;">
      Hi there, thanks for reaching out! I’ve received your note and will get back to you within 24 hours.
    </p>

    <div style="background-color:#e9e8e8;border-left:3px solid #bfdb39;border-radius:12px;padding:16px 18px;margin-bottom:20px;">
      <p style="margin:0 0 6px 0;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#1a5241;">
        Copy of your message · ${escapeHtml(topicLabel)}
      </p>
      <p style="margin:0;font-size:14px;line-height:1.6;color:#17231d;">
        ${formatMultiline(params.message)}
      </p>
    </div>

    <div style="background-color:#1a5241;border-radius:14px;padding:16px 20px;color:#fafafa;">
      <p style="margin:0;font-size:13px;line-height:1.55;color:#fafafa;">
        <strong style="color:#bfdb39;">Privacy note (DPDP Act):</strong> Your email and message are used solely to reply to this inquiry. You can request access, updates, or erasure anytime via the Data Request page.
      </p>
    </div>
  `;

  const html = renderEmailShell({
    kicker: "MESSAGE RECEIVED",
    heading: "Thanks for getting in touch.",
    badgeText: "Confirmed",
    bodyHtml,
    footerNote: `Sent automatically when you contacted ${SITE_INFO.brandName}. Reply to this email if you need to add more details.`,
  });

  const text = `Hi there,\n\nThanks for reaching out! I received your message (${topicLabel}) and will reply within 24 hours.\n\nYour message:\n${params.message}\n\n— ${SITE_INFO.brandName}`;

  return { subject, html, text };
}

export function buildDataRequestAdminEmail(params: {
  referenceId: string;
  requestLabel: string;
  section: string;
  requesterEmail: string;
  details: string;
  createdAt: string;
}) {
  const subject = `[DPDP Request ${params.referenceId}] ${params.requestLabel}`;

  const bodyHtml = `
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#18231d;border-radius:14px;padding:18px 20px;margin-bottom:22px;">
      <tr>
        <td style="padding-bottom:10px;">
          <span style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#bfdb39;">Reference ID</span>
          <span style="display:inline-block;margin-top:4px;font-family:ui-monospace,monospace;font-size:16px;font-weight:600;color:#fafafa;">
            ${escapeHtml(params.referenceId)}
          </span>
        </td>
      </tr>
      <tr>
        <td style="border-top:1px solid rgba(250,250,250,0.12);padding-top:10px;">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
            <tr>
              <td width="50%" style="vertical-align:top;">
                <span style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#bfdb39;">Data Principal</span>
                <a href="mailto:${escapeHtml(params.requesterEmail)}" style="display:inline-block;margin-top:4px;font-size:14px;color:#fafafa;text-decoration:none;">
                  ${escapeHtml(params.requesterEmail)}
                </a>
              </td>
              <td width="50%" style="vertical-align:top;">
                <span style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#bfdb39;">Legal Basis</span>
                <span style="display:inline-block;margin-top:4px;font-size:14px;color:#fafafa;">
                  ${escapeHtml(params.requestLabel)} (${escapeHtml(params.section)})
                </span>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>

    <p style="margin:0 0 8px 0;font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#5c5c5c;">
      Request Details
    </p>
    <div style="background-color:#e9e8e8;border-left:3px solid #1a5241;border-radius:12px;padding:18px 20px;font-size:15px;line-height:1.6;color:#17231d;">
      ${formatMultiline(params.details)}
    </div>

    <p style="margin:22px 0 0 0;font-size:12px;color:#5c5c5c;">
      Logged in Neon Postgres (data_requests) · ${escapeHtml(params.createdAt)}
    </p>
  `;

  const html = renderEmailShell({
    kicker: "DPDP RIGHTS REQUEST",
    heading: `${params.requestLabel} submitted.`,
    badgeText: params.referenceId,
    bodyHtml,
    footerNote:
      "Review and process matching rows for this email address in your Neon Postgres dashboard.",
  });

  const text = `DPDP Data Request [${params.referenceId}]\nType: ${params.requestLabel} (${params.section})\nEmail: ${params.requesterEmail}\n\nDetails:\n${params.details}\n`;

  return { subject, html, text };
}

export function buildDataRequestReceiptEmail(params: {
  referenceId: string;
  requestLabel: string;
  section: string;
  requesterEmail: string;
  details: string;
}) {
  const subject = `DPDP Request Logged (${params.referenceId}) — ${SITE_INFO.brandName}`;

  const bodyHtml = `
    <p style="margin:0 0 18px 0;font-size:15px;line-height:1.65;color:#3b3b3b;">
      Your <strong>${escapeHtml(params.requestLabel)}</strong> request under the Digital Personal Data Protection Act, 2023 (${escapeHtml(params.section)}) has been recorded.
    </p>

    <div style="background-color:#18231d;border-radius:14px;padding:18px 20px;margin-bottom:20px;">
      <span style="display:block;font-size:11px;text-transform:uppercase;letter-spacing:0.1em;color:#bfdb39;">Tracking Reference</span>
      <span style="display:inline-block;margin-top:4px;font-family:ui-monospace,monospace;font-size:18px;font-weight:600;color:#fafafa;">
        ${escapeHtml(params.referenceId)}
      </span>
    </div>

    <div style="background-color:#e9e8e8;border-left:3px solid #1a5241;border-radius:12px;padding:16px 18px;">
      <p style="margin:0 0 6px 0;font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;color:#1a5241;">
        Submitted Details
      </p>
      <p style="margin:0;font-size:14px;line-height:1.6;color:#17231d;">
        ${formatMultiline(params.details)}
      </p>
    </div>
  `;

  const html = renderEmailShell({
    kicker: "DPDP ACKNOWLEDGMENT",
    heading: "We received your data request.",
    badgeText: params.referenceId,
    bodyHtml,
    footerNote: `Keep reference ${params.referenceId} for follow-ups regarding ${params.requesterEmail}.`,
  });

  const text = `Your ${params.requestLabel} request (${params.section}) has been logged.\nReference ID: ${params.referenceId}\n\nDetails:\n${params.details}\n\n— ${SITE_INFO.brandName}`;

  return { subject, html, text };
}
