import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { name, email, company, message } = await request.json();

    if (!name || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // If RESEND_API_KEY is configured, send via Resend
    if (process.env.RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "LuxReport <onboarding@resend.dev>",
          to: "contact@luxreport.lu",
          subject: `New inquiry from ${name}${company ? ` (${company})` : ""}`,
          text: `Name: ${name}\nEmail: ${email}\nCompany: ${company || "N/A"}\n\nMessage:\n${message}`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json({ error: "Failed to send" }, { status: 500 });
      }
    } else {
      // Log to console when no email service is configured
      console.log("Contact form submission:", { name, email, company, message });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
