import React from "react";
import { getOrderByUserId } from "@/lib/data";
import { auth } from "@/auth";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";

const Checkout = async () => {
  const session = await auth();
  const userId = session?.user?.id;

  if (!userId) {
    return <div className="py-20 mt-10 text-center">No user found.</div>;
  }

  const orders = await getOrderByUserId(userId);

  if (!orders || orders.length === 0) {
    return <div className="py-20 mt-10 text-center">No orders found.</div>;
  }

  return (
    <div className="py-20 mt-10">
      <h1 className="text-2xl font-bold mb-6">Your Orders</h1>
      <div className="grid grid-cols-2">
        {orders.map((order) => (
          <div
            key={order.id}
            className="m-2 p-6 bg-gray-50 rounded-lg shadow-sm border border-gray-200"
          >
            <div className="flex justify-between mb-3">
              <p className="font-medium text-gray-700">
                Order ID: <span className="font-normal">{order.id}</span>
              </p>
              <p className="font-medium text-gray-700">
                Total:{" "}
                <span className="font-normal">
                  {formatCurrency(order.total)}
                </span>
              </p>
            </div>

            <p className="text-gray-600 mb-1">
              Status:{" "}
              <span className="font-medium capitalize">{order.status}</span>
            </p>
            <p className="text-gray-600 mb-3">
              Address: <span className="font-normal">{order.address}</span>
            </p>

            <div>
              <strong className="text-gray-700">Items:</strong>
              <ul className="list-disc list-inside mt-2 space-y-1">
                {order.orderItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between items-center text-gray-600"
                  >
                    <span className="text-lg text-gray-500">
                      {item.product.name} -
                    </span>
                    Qty: {item.quantity}
                    <span>{formatCurrency(item.price)}</span>
                  </div>
                ))}
              </ul>
            </div>
            <div className="flex justify-center items-center py-2 ">
              <Link
                href={`/checkout/${order.id}`}
                className="py-2 px-16 bg-gray-700 hover:bg-gray-900 text-white rounded-lg"
              >
                Detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Checkout;
