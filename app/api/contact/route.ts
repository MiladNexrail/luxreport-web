import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { name, email, company, reports, message } = await request.json();

    if (!name || !email) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const reportsText = reports?.length
      ? `\nRequested Reports:\n${(reports as string[]).map((r: string) => `  - ${r}`).join("\n")}`
      : "";

    const emailBody = `Name: ${name}\nEmail: ${email}\nCompany: ${company || "N/A"}${reportsText}\n\nMessage:\n${message || "(no message)"}`;

    if (process.env.RESEND_API_KEY) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "M&M Advisory <onboarding@resend.dev>",
          to: "contact@mm-advisory.lu",
          subject: `Custom report request from ${name}${company ? ` (${company})` : ""}`,
          text: emailBody,
        }),
      });

      if (!res.ok) {
        return NextResponse.json({ error: "Failed to send" }, { status: 500 });
      }
    } else {
      console.log("Contact form submission:", { name, email, company, reports, message });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
