import { Suspense } from "react";
import { Metadata } from "next";
import CheckoutDetail from "@/components/checkout-detail";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Reserveation Summery",
};

const CheckoutPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}) => {
  const orderId = (await params).id;
  return (
    <div className="max-w-screen-xl px-4 mx-auto py-20 mt-12">
      <h1 className="text-2xl font-semibold mb-8">Checkout Page</h1>
      <Suspense fallback={<p>Loading...</p>}>
        <CheckoutDetail orderId={orderId} />
      </Suspense>
      <Script
        src="https://app.sandbox.midtrans.com/snap/snap.js"
        data-client-key={process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY}
        strategy="lazyOnload"
      />
    </div>
  );
};

export default CheckoutPage;
