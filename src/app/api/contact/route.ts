/* eslint-disable */
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, company, projectType, budget, message } = body;

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, error: "Name, email, and message are required fields." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { success: false, error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const recipientEmail = "faizanhassan47@gmail.com";
    const timestamp = new Date().toLocaleString("en-US", { timeZone: "Asia/Karachi" });

    // SMTP Configuration
    const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
    const smtpPort = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT) : 465;
    const smtpUser = process.env.SMTP_USER || "faizanhassan47@gmail.com";
    const smtpPass = process.env.SMTP_PASS?.trim();

    if (!smtpPass) {
      console.warn("[SMTP Notice]: SMTP_PASS is not set in .env.local yet. Please enter your 16-character Gmail App Password in .env.local to enable automatic background email dispatch.");
      return NextResponse.json({
        success: true,
        smtpConfigured: false,
        message: `Inquiry recorded. To enable automated background email delivery directly to ${recipientEmail}, add your Gmail App Password to SMTP_PASS in .env.local.`,
        recipient: recipientEmail,
        timestamp,
        mailtoUrl: `mailto:${recipientEmail}?subject=${encodeURIComponent(`[Portfolio Inquiry] ${projectType || 'New Project'} - from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCompany: ${company || 'N/A'}\nProject: ${projectType}\nBudget: ${budget}\n\nMessage:\n${message}`)}`
      });
    }

    // Direct background SMTP dispatch via Nodemailer
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const mailOptions = {
      from: `"${name}" <${smtpUser}>`,
      replyTo: email,
      to: recipientEmail,
      subject: `[Portfolio Inquiry] ${projectType || "New Project"} - from ${name}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0c0c0c; color: #f2f0ea; padding: 32px; border-radius: 12px; border: 1px solid rgba(255,255,255,0.1);">
          <div style="border-bottom: 1px solid rgba(255,255,255,0.1); padding-bottom: 16px; margin-bottom: 24px;">
            <span style="color: #c7ff35; font-family: monospace; font-size: 12px; letter-spacing: 2px;">// NEW PORTFOLIO INQUIRY</span>
            <h2 style="color: #ffffff; margin: 8px 0 0 0; font-size: 24px;">Message for Muhammad Faizan</h2>
          </div>

          <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #969696; width: 140px;">Client Name:</td>
              <td style="padding: 8px 0; color: #f2f0ea; font-weight: bold;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #969696;">Client Email:</td>
              <td style="padding: 8px 0; color: #c7ff35;"><a href="mailto:${email}" style="color: #c7ff35; text-decoration: none;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #969696;">Company:</td>
              <td style="padding: 8px 0; color: #f2f0ea;">${company || "Not specified"}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #969696;">Project Type:</td>
              <td style="padding: 8px 0; color: #6c8cff; font-weight: bold;">${projectType || "General Inquiry"}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #969696;">Budget Range:</td>
              <td style="padding: 8px 0; color: #f2f0ea;">${budget || "Flexible"}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #969696;">Received (PKT):</td>
              <td style="padding: 8px 0; color: #969696; font-family: monospace; font-size: 12px;">${timestamp}</td>
            </tr>
          </table>

          <div style="background: #141414; padding: 20px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.05); margin-bottom: 24px;">
            <h4 style="margin: 0 0 10px 0; color: #c7ff35; font-size: 12px; font-family: monospace; text-transform: uppercase;">Message Content:</h4>
            <p style="margin: 0; color: #d8d8d8; line-height: 1.6; white-space: pre-wrap; font-size: 14px;">${message}</p>
          </div>

          <div style="text-align: center; border-top: 1px solid rgba(255,255,255,0.1); padding-top: 16px;">
            <a href="mailto:${email}?subject=Re: ${encodeURIComponent(projectType || 'Project Inquiry')} - Muhammad Faizan" style="display: inline-block; background: #c7ff35; color: #080808; padding: 12px 28px; border-radius: 9999px; font-weight: bold; text-decoration: none; font-size: 13px;">Reply to ${name} (${email})</a>
          </div>
        </div>
      `,
    };

    await transporter.sendMail(mailOptions);
    console.log(`[SMTP SUCCESS] Automated email dispatched to ${recipientEmail} from ${name} (${email})`);

    return NextResponse.json({
      success: true,
      smtpConfigured: true,
      message: `Automated email successfully sent to ${recipientEmail}!`,
      recipient: recipientEmail,
      timestamp,
    });
  } catch (error: any) {
    console.error("[SMTP ERROR]:", error);
    return NextResponse.json(
      { success: false, error: `Email sending failed: ${error.message || "Please check your SMTP credentials"}` },
      { status: 500 }
    );
  }
}

