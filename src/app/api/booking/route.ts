import { NextRequest, NextResponse } from "next/server";
import { services, stylists } from "@/lib/data";
import { generateId } from "@/lib/utils";

export const runtime = "edge";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { serviceId, stylistId, date, time, customerName, customerEmail, customerPhone, notes } = body;

    if (!serviceId || !date || !time || !customerName || !customerEmail) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const service = services.find((s) => s.id === serviceId);
    const stylist = stylists.find((s) => s.id === stylistId);

    if (!service) {
      return NextResponse.json({ error: "Service not found" }, { status: 404 });
    }

    const booking = {
      id: generateId(),
      customerName,
      customerEmail,
      customerPhone: customerPhone || "",
      serviceId: service.id,
      serviceName: service.name,
      stylistId: stylist?.id || "auto",
      stylistName: stylist?.name || "Auto-assigned",
      date,
      time,
      duration: service.duration,
      price: service.price,
      status: "confirmed" as const,
      notes: notes || "",
      createdAt: new Date().toISOString(),
    };

    return NextResponse.json({ success: true, booking });
  } catch {
    return NextResponse.json(
      { error: "Failed to create booking" },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ services, stylists });
}
