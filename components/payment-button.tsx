"use client";

import { OrderProps } from "@/types/order";
import { useState, useTransition } from "react";

declare global {
  interface Window {
    snap?: {
      pay: (token: string) => void;
    };
  }
}

interface PaymentResponse {
  token?: string;
  error?: string;
}

const PaymentButton = ({ order }: { order: OrderProps }) => {
  const [isPending, startTransition] = useTransition();
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    startTransition(async () => {
      setLoading(true);
      try {
        const res = await fetch("/api/payment", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId: order.id }),
        });

        const data: PaymentResponse = await res.json();

        if (data.token) {
          if (window.snap) {
            window.snap.pay(data.token);
          } else {
            console.warn("Midtrans Snap not loaded on window");
          }
        } else if (data.error) {
          console.error("Payment API error:", data.error);
        }
      } catch (err) {
        console.error("Error processing payment:", err);
      } finally {
        setLoading(false);
      }
    });
  };

  return (
    <button
      onClick={handlePayment}
      disabled={isPending || loading}
      className={`px-10 py-4 mt-2 w-full text-center font-semibold text-white rounded-sm ${
        isPending || loading ? "bg-gray-300 cursor-not-allowed" : "bg-gray-400 hover:bg-gray-500"
      }`}
    >
      {isPending || loading ? "Processing..." : "Process Payment"}
    </button>
  );
};

export default PaymentButton;
