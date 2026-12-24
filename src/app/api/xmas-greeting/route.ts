import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { buildXmasEmail, personalise } from "@/lib/xmas-email-template";

const RATE_WINDOW_MS = 60 * 60 * 1000; // 1 hour
const MAX_PER_IP = 5;
const ONE_DAY_MS = 24 * 60 * 60 * 1000;

const ipRequests = new Map<string, number[]>();
const sentEmails = new Map<string, number>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const history = (ipRequests.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (history.length >= MAX_PER_IP) {
    ipRequests.set(ip, history);
    return true;
  }
  history.push(now);
  ipRequests.set(ip, history);
  return false;
}

export async function POST(req: NextRequest) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many requests. Please try again later." },
        { status: 429 }
      );
    }

    const body = await req.json().catch(() => ({}));
    const email = String((body as { email?: string })?.email || "")
      .trim()
      .toLowerCase();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 120) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const lastSent = sentEmails.get(email);
    if (lastSent && Date.now() - lastSent < ONE_DAY_MS) {
      return NextResponse.json(
        { error: "A greeting was already sent to this address today." },
        { status: 429 }
      );
    }

    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = Number(process.env.SMTP_PORT) || 587;
    const smtpSecure = process.env.SMTP_SECURE === "true" || smtpPort === 465;
    const smtpFrom =
      process.env.SMTP_FROM && !process.env.SMTP_FROM.includes("your-email@gmail.com")
        ? process.env.SMTP_FROM
        : `"Ina TechFM" <${smtpUser}>`;

    if (
      !smtpUser ||
      !smtpPass ||
      smtpUser === "your-email@gmail.com" ||
      smtpPass === "your-smtp-password"
    ) {
      return NextResponse.json(
        { error: "Email service is not configured right now." },
        { status: 500 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const msg = buildXmasEmail(personalise(email));
    await transporter.sendMail({
      from: smtpFrom,
      to: email,
      subject: msg.subject,
      html: msg.html,
      text: msg.text,
    });

    sentEmails.set(email, Date.now());
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Xmas greeting mail error:", error);
    return NextResponse.json(
      { error: "Could not send right now. Please try again later." },
      { status: 500 }
    );
  }
}

