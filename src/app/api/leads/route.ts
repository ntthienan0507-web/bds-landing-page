import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { extendedLeadFormSchema } from "@/lib/validations";
import { LeadSource } from "@prisma/client";

// GET /api/leads - Fetch leads with optional filters
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const project = searchParams.get("project");
    const source = searchParams.get("source");
    const status = searchParams.get("status");
    const from = searchParams.get("from");
    const to = searchParams.get("to");

    const where: Record<string, unknown> = {};

    if (project) where.project = { contains: project, mode: "insensitive" };
    if (source) where.source = source;
    if (status) where.status = status;
    if (from || to) {
      where.createdAt = {};
      if (from) (where.createdAt as Record<string, Date>).gte = new Date(from);
      if (to) (where.createdAt as Record<string, Date>).lte = new Date(to);
    }

    const leads = await prisma.lead.findMany({
      where,
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ leads, total: leads.length });
  } catch (error) {
    console.error("Error fetching leads:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate input (use extended schema which includes base fields)
    const validationResult = extendedLeadFormSchema.safeParse(body);
    if (!validationResult.success) {
      return NextResponse.json(
        { error: "Invalid input", details: validationResult.error.flatten() },
        { status: 400 }
      );
    }

    const { name, phone, email, project, zone, budget, propertyType, needsLoan, purchaseTimeline } = validationResult.data;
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
        zone: zone || null,
        budget: budget || null,
        propertyType: propertyType || null,
        needsLoan: needsLoan ?? null,
        purchaseTimeline: purchaseTimeline || null,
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
  zone: string | null;
  budget: string | null;
  propertyType: string | null;
  needsLoan: boolean | null;
  purchaseTimeline: string | null;
}) {
  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return; // Skip if not configured
  }

  // Build extended info section
  const extendedInfo = [
    lead.zone && `📍 Phân khu: ${lead.zone}`,
    lead.budget && `💰 Tài chính: ${lead.budget}`,
    lead.propertyType && `🏗️ Loại hình: ${lead.propertyType}`,
    lead.needsLoan !== null && `🏦 Vay: ${lead.needsLoan ? "Cần hỗ trợ vay" : "Thanh toán trực tiếp"}`,
    lead.purchaseTimeline && `📅 Thời gian mua: ${lead.purchaseTimeline}`,
  ].filter(Boolean).join("\n");

  const message = `
🔔 *Lead mới!*

👤 Tên: ${lead.name}
📱 SĐT: ${lead.phone}
${lead.email ? `📧 Email: ${lead.email}` : ""}
🏠 Dự án: ${lead.project}
📊 Nguồn: ${lead.source}
${extendedInfo ? `\n${extendedInfo}` : ""}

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
