import { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { HiCheckCircle } from "react-icons/hi2";

export const metadata: Metadata = {
  title: "Payment Success",
};

const PaymentSuccess = async ({
  searchParams,
}: {
  searchParams: Promise<{ transection_status: string }>;
}) => {
  const paymentStatus = (await searchParams).transection_status;
  if (paymentStatus === "success") redirect("/payment/pending");
  if (paymentStatus === "failure") redirect("/payment/failure");
  return (
    <div className="max-w-screen-xl px-4 mx-auto py-20 mt-12">
      <div className="p-6 md:mx-auto">
        <HiCheckCircle className="text-green-600 w-20 h-20 mx-auto" />
        <div className="text-center">
          <h3 className="md:text-2xl text-base text-gray-900 font-semibold text-center">
            Payment Done!
          </h3>
          <p>Thank you for compliting your secure online payment.</p>
          <p>have a great day!</p>
          <div className="py-10 text-center">
            <Link
              href="/checkout"
              className="px-12 bg-sky-600 hover:bg-sky-500 text-white font-semibold py-3"
            >
              Go to My Order
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;
