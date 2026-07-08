"use server";

import { Resend } from "resend";

export type DemoRequestState = {
  status: "idle" | "success" | "error";
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitDemoRequest(
  _prevState: DemoRequestState,
  formData: FormData
): Promise<DemoRequestState> {
  // Honeypot: real users never fill this hidden field.
  if (String(formData.get("company_website") ?? "").length > 0) {
    return { status: "success", message: "Thanks, we'll be in touch shortly." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !company) {
    return {
      status: "error",
      message: "Name, work email, and company are required.",
    };
  }

  if (!EMAIL_RE.test(email)) {
    return { status: "error", message: "Enter a valid email address." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  const notifyTo = process.env.DEMO_REQUEST_TO_EMAIL;

  if (!apiKey || !notifyTo) {
    console.error(
      "submitDemoRequest: RESEND_API_KEY or DEMO_REQUEST_TO_EMAIL is not configured"
    );
    return {
      status: "error",
      message:
        "Demo requests aren't wired up in this environment yet. Please try again later.",
    };
  }

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from: "Basalt <onboarding@resend.dev>",
      to: notifyTo,
      replyTo: email,
      subject: `Demo request from ${company}`,
      text: `Name: ${name}\nEmail: ${email}\nCompany: ${company}\n\nMessage:\n${message || "(none)"}`,
    });

    if (error) {
      console.error("submitDemoRequest: Resend error", error);
      return {
        status: "error",
        message: "Something went wrong sending your request. Please try again.",
      };
    }

    return {
      status: "success",
      message: "Thanks. Someone from our team will reach out within one business day.",
    };
  } catch (err) {
    console.error("submitDemoRequest: unexpected error", err);
    return {
      status: "error",
      message: "Something went wrong sending your request. Please try again.",
    };
  }
}
