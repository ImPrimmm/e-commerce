export const dynamic = 'force-dynamic';
export const runtime = 'nodejs';

import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { Snap } from "midtrans-client";

export const POST = async (request: Request) => {
  try {
    const { orderId }: { orderId: string } = await request.json();

    if (!orderId) {
      return NextResponse.json({ error: "orderId is required" }, { status: 400 });
    }

    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        user: true,
        payment: true,
        orderItems: { include: { product: true } },
      },
    });

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const grossAmount = order.total;

    const snap = new Snap({
      isProduction: false,
      clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY!,
      serverKey: process.env.MIDTRANS_SERVER_KEY!,
    });

    const parameter = {
      transaction_details: { order_id: order.id, gross_amount: grossAmount },
      credit_card: { secure: true },
      customer_details: {
        first_name: order.user.name,
        email: order.user.email,
        phone: order.user.phone,
        billing_address: {
          first_name: order.user.name,
          address: order.address || "",
        },
      },
    };

    const transaction = await snap.createTransaction(parameter);

    await prisma.payment.upsert({
      where: { orderId: order.id },
      update: { token: transaction.token },
      create: {
        orderId: order.id,
        amount: grossAmount,
        status: "pending",
        token: transaction.token,
      },
    });

    return NextResponse.json({ token: transaction.token });
  } catch (error) {
    console.error("Midtrans transaction error:", error);
    return NextResponse.json({ error: "Failed to create transaction" }, { status: 500 });
  }
};
