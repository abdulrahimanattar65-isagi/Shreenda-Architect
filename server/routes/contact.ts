import type { RequestHandler } from "express";
import nodemailer from "nodemailer";
import { contactSchema, type ContactResponse } from "../../shared/contact";

export const contactHandler: RequestHandler<unknown, ContactResponse> = async (req, res) => {
  const parsed = contactSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ success: false, message: parsed.error.issues[0].message });
    return;
  }

  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;
  if (!emailUser || !emailPass) {
    res.status(503).json({ success: false, message: "We're unable to send messages right now. Please contact us using the phone or email shown on this page." });
    return;
  }

  const emailTo = process.env.CONTACT_TO_EMAIL || "abdulrahimanattar65@gmail.com";
  const { firstName, lastName, email, phone, message } = parsed.data;
  const text = ["New Shreenda Architects enquiry", `Name: ${[firstName, lastName].filter(Boolean).join(" ")}`, `Email: ${email}`, `Phone: ${phone}`, "", message].join("\n");
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: { user: emailUser, pass: emailPass },
    connectionTimeout: 15000,
    greetingTimeout: 15000,
    socketTimeout: 20000,
  });

  try {
    const result = await transporter.sendMail({
      from: { name: "Shreenda Architects", address: emailUser },
      to: emailTo,
      replyTo: email,
      subject: "New Contact Form Submission",
      text,
    });
    if (!result.accepted?.length) throw new Error("Email was not accepted");
    res.json({ success: true, message: "Thank you! Your enquiry has been submitted.", delivery: { email: true } });
  } catch {
    res.status(502).json({ success: false, message: "We couldn't send your enquiry. Please try again or contact us directly.", delivery: { email: false } });
  }
};
