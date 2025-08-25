import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import crypto from "crypto";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // ✅ Verifikasi Signature Key
    const { order_id, status_code, gross_amount, signature_key, transaction_status } = body;
    const serverKey = process.env.MIDTRANS_SERVER_KEY as string;
    const input = order_id + status_code + gross_amount + serverKey;
    const expectedSignature = crypto.createHash("sha512").update(input).digest("hex");

    if (signature_key !== expectedSignature) {
      return NextResponse.json({ message: "Invalid signature" }, { status: 403 });
    }

    // ✅ Tentukan status
    let status = "pending";
    if (transaction_status === "settlement" || transaction_status === "capture") {
      status = "paid";
    } else if (transaction_status === "expire") {
      status = "expired";
    } else if (transaction_status === "cancel") {
      status = "cancelled";
    } else if (transaction_status === "deny") {
      status = "failed";
    }

    // ✅ Update ke DB
    await prisma.order.update({
      where: { id: order_id },
      data: { status },
    });

    return NextResponse.json({ message: "Order updated", status });
  } catch (error) {
    console.error("Payment notification error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
