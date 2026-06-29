import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, message, subject, context, travelDates } = body;

    if (!name || !email || !phone || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    // Stub: log enquiry for development; wire to email/CRM in production
    console.log("[AVN Enquiry]", {
      timestamp: new Date().toISOString(),
      subject: subject ?? "General Enquiry",
      context,
      name,
      email,
      phone,
      travelDates,
      message,
    });

    return NextResponse.json({
      success: true,
      message: "Enquiry received. Our team will contact you shortly.",
    });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 500 });
  }
}
