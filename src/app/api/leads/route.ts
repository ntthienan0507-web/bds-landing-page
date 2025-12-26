import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { leadFormSchema } from "@/lib/validations";
import { LeadSource } from "@prisma/client";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input
    const validationResult = leadFormSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Invalid input", details: validationResult.error.flatten() },
        { status: 400 }
      );
    }

    const { name, phone, email, project } = validationResult.data;
    const { source, utmSource, utmMedium, utmCampaign } = body;

    // Map source string to enum
    const leadSource: LeadSource =
      source && Object.values(LeadSource).includes(source)
        ? (source as LeadSource)
        : LeadSource.OTHER;

    // Save to database
    const lead = await prisma.lead.create({
      data: {
        name,
        phone,
        email: email || null,
        project,
        source: leadSource,
        utmSource: utmSource || null,
        utmMedium: utmMedium || null,
        utmCampaign: utmCampaign || null,
      },
    });

    // Send Telegram notification (optional)
    await sendTelegramNotification(lead);

    return NextResponse.json(
      { success: true, id: lead.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating lead:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

async function sendTelegramNotification(lead: {
  name: string;
  phone: string;
  email: string | null;
  project: string;
  source: LeadSource;
}) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return; // Skip if not configured
  }

  const message = `
🔔 *Lead mới!*

👤 Tên: ${lead.name}
📱 SĐT: ${lead.phone}
${lead.email ? `📧 Email: ${lead.email}` : ""}
🏠 Dự án: ${lead.project}
📊 Nguồn: ${lead.source}

⏰ ${new Date().toLocaleString("vi-VN")}
  `.trim();

  try {
    await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: "Markdown",
      }),
    });
  } catch (error) {
    console.error("Error sending Telegram notification:", error);
  }
}
