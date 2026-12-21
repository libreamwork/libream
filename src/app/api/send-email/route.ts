import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import type { WebsiteFormPayload } from "@/lib/submitForm";

export const runtime = "nodejs";

const DEFAULT_RECIPIENT = "support@libream.com";
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function makeRef(prefix: string): string {
  return `${prefix}-${Math.floor(1000 + Math.random() * 9000)}`;
}

interface BuiltEmail {
  referenceId: string;
  subject: string;
  replyTo: string;
  text: string;
  html: string;
}

function renderHtmlTable(
  badge: string,
  title: string,
  referenceId: string,
  rows: Array<{ label: string; value: string }>,
  messageBody?: { heading: string; content: string }
): string {
  const rowsHtml = rows
    .filter((r) => r.value.trim().length > 0)
    .map(
      (r) => `
        <tr>
          <td style="padding:10px 14px;border-bottom:1px solid #E8DFD5;font-size:13px;font-weight:700;color:#7A3B26;width:165px;vertical-align:top;">
            ${escapeHtml(r.label)}
          </td>
          <td style="padding:10px 14px;border-bottom:1px solid #E8DFD5;font-size:14px;color:#1F1A17;vertical-align:top;">
            ${escapeHtml(r.value)}
          </td>
        </tr>`
    )
    .join("");

  const bodyBlock = messageBody
    ? `
      <div style="margin-top:20px;padding:16px 18px;background:#F9F6F0;border:1px solid #E8DFD5;border-radius:12px;">
        <p style="margin:0 0 8px 0;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:0.08em;color:#C85332;">
          ${escapeHtml(messageBody.heading)}
        </p>
        <p style="margin:0;font-size:14px;line-height:1.6;color:#1F1A17;white-space:pre-wrap;">${escapeHtml(
          messageBody.content
        )}</p>
      </div>`
    : "";

  return `<!DOCTYPE html>
<html>
  <body style="margin:0;padding:24px;background:#F9F6F0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#1F1A17;">
    <div style="max-width:620px;margin:0 auto;background:#FFFFFF;border:1px solid #E8DFD5;border-radius:18px;overflow:hidden;">
      <div style="background:linear-gradient(135deg,#C85332 0%,#9E3B1E 100%);padding:22px 26px;color:#FFFFFF;">
        <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:0.12em;text-transform:uppercase;opacity:0.9;">
          ${escapeHtml(badge)} &bull; ${escapeHtml(referenceId)}
        </p>
        <h1 style="margin:6px 0 0 0;font-size:20px;font-weight:800;line-height:1.25;">
          ${escapeHtml(title)}
        </h1>
      </div>
      <div style="padding:24px 26px;">
        <table style="width:100%;border-collapse:collapse;">
          ${rowsHtml}
        </table>
        ${bodyBlock}
        <p style="margin:22px 0 0 0;font-size:12px;color:#7A3B26;">
          Submitted via <strong>libream.com</strong>. Reply directly to this email to respond to the sender.
        </p>
      </div>
    </div>
  </body>
</html>`;
}

function buildEmail(payload: WebsiteFormPayload): BuiltEmail | { error: string } {
  if (!payload || typeof payload !== "object" || !("type" in payload)) {
    return { error: "Invalid submission payload." };
  }

  if (payload.type === "enquiry") {
    const name = payload.name?.trim() || "";
    const email = payload.email?.trim() || "";
    const service = payload.service?.trim() || "General Enquiry";
    const timeline = payload.timeline?.trim() || "Not specified";
    const budget = payload.budget?.trim() || "Not specified";
    const details = payload.details?.trim() || "";

    if (!name || !email || !details) {
      return { error: "Please fill in your name, email, and project details." };
    }
    if (!EMAIL_REGEX.test(email)) {
      return { error: "Please enter a valid email address." };
    }

    const referenceId = makeRef("LIB-REQ");
    const subject = `Project Enquiry (${referenceId}): ${service} — ${name}`;
    const text = [
      `New Project Enquiry (${referenceId})`,
      ``,
      `Name: ${name}`,
      `Email: ${email}`,
      `Service: ${service}`,
      `Timeline: ${timeline}`,
      `Budget: ${budget}`,
      ``,
      `Project Details:`,
      details,
    ].join("\n");

    const html = renderHtmlTable(
      "New Project Enquiry",
      `${service} — ${name}`,
      referenceId,
      [
        { label: "Full Name", value: name },
        { label: "Email", value: email },
        { label: "Service", value: service },
        { label: "Timeline", value: timeline },
        { label: "Estimated Budget", value: budget },
      ],
      { heading: "Project Details", content: details }
    );

    return { referenceId, subject, replyTo: email, text, html };
  }

  if (payload.type === "application") {
    const fullName = payload.fullName?.trim() || "";
    const email = payload.email?.trim() || "";
    const phone = payload.phone?.trim() || "";
    const interestArea =
      payload.interestArea?.trim() || "Open / General Application";
    const portfolioUrl = payload.portfolioUrl?.trim() || "";
    const linkedinUrl = payload.linkedinUrl?.trim() || "";
    const aboutWork = payload.aboutWork?.trim() || "";

    if (!fullName || !email || !aboutWork) {
      return {
        error: "Please enter your name, email, and a short note about your work.",
      };
    }
    if (!EMAIL_REGEX.test(email)) {
      return { error: "Please enter a valid email address." };
    }

    const referenceId = makeRef("LIB-TEAM");
    const subject = `Team Application (${referenceId}): ${interestArea} — ${fullName}`;
    const text = [
      `New Team Application (${referenceId})`,
      ``,
      `Full Name: ${fullName}`,
      `Email: ${email}`,
      phone ? `Phone / WhatsApp: ${phone}` : "",
      `Area of Interest: ${interestArea}`,
      portfolioUrl ? `Portfolio / GitHub / Resume: ${portfolioUrl}` : "",
      linkedinUrl ? `LinkedIn: ${linkedinUrl}` : "",
      ``,
      `About Their Work:`,
      aboutWork,
    ]
      .filter(Boolean)
      .join("\n");

    const html = renderHtmlTable(
      "Build With Us Application",
      `${interestArea} — ${fullName}`,
      referenceId,
      [
        { label: "Full Name", value: fullName },
        { label: "Email", value: email },
        { label: "Phone / WhatsApp", value: phone },
        { label: "Area of Interest", value: interestArea },
        { label: "Portfolio / GitHub", value: portfolioUrl },
        { label: "LinkedIn", value: linkedinUrl },
      ],
      { heading: "About Their Work", content: aboutWork }
    );

    return { referenceId, subject, replyTo: email, text, html };
  }

  if (payload.type === "waitlist") {
    const product = payload.product?.trim() || "Libream Lab";
    const email = payload.email?.trim() || "";
    const source = payload.source?.trim() || "/our-lab";

    if (!email || !EMAIL_REGEX.test(email)) {
      return { error: "Please enter a valid email address." };
    }

    const referenceId = makeRef("LIB-LAB");
    const subject = `Early Access Signup (${referenceId}): ${product}`;
    const text = [
      `New Early Access Signup (${referenceId})`,
      ``,
      `Product: ${product}`,
      `Email: ${email}`,
      `Source Page: ${source}`,
    ].join("\n");

    const html = renderHtmlTable(
      "Early Access Waitlist",
      `${product} — New Subscriber`,
      referenceId,
      [
        { label: "Product", value: product },
        { label: "Subscriber Email", value: email },
        { label: "Source Page", value: source },
      ]
    );

    return { referenceId, subject, replyTo: email, text, html };
  }

  return { error: "Unsupported form type." };
}

export async function POST(req: Request) {
  let payload: WebsiteFormPayload;
  try {
    payload = (await req.json()) as WebsiteFormPayload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const built = buildEmail(payload);
  if ("error" in built) {
    return NextResponse.json({ ok: false, error: built.error }, { status: 400 });
  }

  const recipient = process.env.MAIL_TO || DEFAULT_RECIPIENT;
  const fromAddress =
    process.env.MAIL_FROM || `Libream Website <${recipient}>`;

  // 1. Provider: Resend API (RESEND_API_KEY)
  if (process.env.RESEND_API_KEY) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [recipient],
          reply_to: built.replyTo,
          subject: built.subject,
          text: built.text,
          html: built.html,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        console.error("[Libream Email / Resend] Failed:", errText);
        return NextResponse.json(
          {
            ok: false,
            error:
              "Email delivery failed. Please try again or email support@libream.com directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        referenceId: built.referenceId,
        provider: "resend",
        recipient,
      });
    } catch (err) {
      console.error("[Libream Email / Resend] Error:", err);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email service unreachable. Please email support@libream.com directly.",
        },
        { status: 502 }
      );
    }
  }

  // 2. Provider: Direct SMTP via Nodemailer (SMTP_HOST, SMTP_USER, SMTP_PASS)
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    try {
      const port = Number(process.env.SMTP_PORT || 465);
      const secure =
        process.env.SMTP_SECURE !== undefined
          ? process.env.SMTP_SECURE === "true"
          : port === 465;

      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port,
        secure,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: fromAddress,
        to: recipient,
        replyTo: built.replyTo,
        subject: built.subject,
        text: built.text,
        html: built.html,
      });

      return NextResponse.json({
        ok: true,
        referenceId: built.referenceId,
        provider: "smtp",
        recipient,
      });
    } catch (err) {
      console.error("[Libream Email / SMTP] Error:", err);
      return NextResponse.json(
        {
          ok: false,
          error:
            "SMTP delivery failed. Please try again or email support@libream.com directly.",
        },
        { status: 502 }
      );
    }
  }

  // 3. Provider: Web3Forms API (WEB3FORMS_ACCESS_KEY)
  if (process.env.WEB3FORMS_ACCESS_KEY) {
    try {
      const web3Res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: process.env.WEB3FORMS_ACCESS_KEY,
          subject: built.subject,
          from_name: "Libream Website",
          email: built.replyTo,
          message: built.text,
        }),
      });

      const web3Data = (await web3Res.json()) as { success?: boolean };
      if (!web3Res.ok || !web3Data.success) {
        console.error("[Libream Email / Web3Forms] Failed:", web3Data);
        return NextResponse.json(
          {
            ok: false,
            error:
              "Email delivery failed. Please try again or email support@libream.com directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        referenceId: built.referenceId,
        provider: "web3forms",
        recipient,
      });
    } catch (err) {
      console.error("[Libream Email / Web3Forms] Error:", err);
      return NextResponse.json(
        {
          ok: false,
          error:
            "Email service unreachable. Please email support@libream.com directly.",
        },
        { status: 502 }
      );
    }
  }

  // 4. Local / Unconfigured Fallback (logs submission cleanly until SMTP/Resend/Web3Forms key is added)
  console.info(
    `[Libream Email] No email provider configured yet. Set RESEND_API_KEY, SMTP_*, or WEB3FORMS_ACCESS_KEY in .env.local.\nTo: ${recipient}\nReply-To: ${built.replyTo}\nSubject: ${built.subject}\n\n${built.text}`
  );

  return NextResponse.json({
    ok: true,
    referenceId: built.referenceId,
    provider: "fallback",
    recipient,
  });
}
