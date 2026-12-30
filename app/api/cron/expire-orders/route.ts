
import { NextRequest, NextResponse } from "next/server";

import { releaseExpiredReservations } from "@/lib/order-reservation";

export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;

  if (!secret) {
    return NextResponse.json(
      { success: false, message: "CRON_SECRET is not configured." },
      { status: 500 },
    );
  }

  const authorization = request.headers.get("authorization");

  if (authorization !== `Bearer ${secret}`) {
    return NextResponse.json(
      { success: false, message: "Unauthorized." },
      { status: 401 },
    );
  }

  try {
    const result = await releaseExpiredReservations();

    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error("Expire orders cron error:", error);

    return NextResponse.json(
      { success: false, message: "Failed to expire orders." },
      { status: 500 },
    );
  }
}
