import Image from "next/image";
import React from "react";
import { getOrderById } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import PaymentButton from "@/components/payment-button";

const CheckoutDetail = async ({ orderId }: { orderId: string }) => {
  const order = await getOrderById(orderId);
  console.log("ini payment", order?.status);
  console.log("ini data order", order);
  if (!order || !order.status) return <h1>Order not found</h1>;

  const orderItem = order.orderItems[0]; // asumsi 1 produk per order
  const totalPrice = orderItem.price * orderItem.quantity;

  return (
    <div className="grid md:grid-cols-2 gap-5">
      <div className="order-2">
        <div className="flex flex-col mb-3 items-start bg-white border border-gray-200 rounded-sm md:flex-row md:w-full">
          <div className="aspect-video relative">
            <Image
              src={orderItem.product.image || ""}
              alt={orderItem.product.name}
              width={500}
              height={300}
              className="object-cover w-full rounded-t-sm aspect-video md:rounded-none md:rounded-s-sm"
            />
          </div>
          <div className="flex flex-col justify-between p-4 leading-normal w-full">
            <h5 className="mb-1 text-4xl font-bold tracking-tight text-gray-900">
              {orderItem.product.name}
            </h5>
            <div className="flex items-center gap-1 text-2xl text-gray-700">
              <span className="text-sm">
                {formatCurrency(orderItem.price)}
              </span>
              <span className="text-sm"> x {orderItem.quantity}</span>
              <span className="text-sm">= {formatCurrency(totalPrice)}</span>
            </div>
          </div>
        </div>
        {/* Payment button */}
        <PaymentButton order={order} />
      </div>
      <div className="border border-gray-200 px-3 py-5 bg-white rounded-sm">
        <table className="w-full">
          <tbody>
            <tr>
              <td className="py-2">Order ID</td>
              <td className="py-2 text-right truncate">#{order.id}</td>
            </tr>
            <tr>
              <td className="py-2">Name</td>
              <td className="py-2 text-right truncate">{order.user.name}</td>
            </tr>
            <tr>
              <td className="py-2">Email</td>
              <td className="py-2 text-right truncate">{order.user.email}</td>
            </tr>
            <tr>
              <td className="py-2">Phone Number</td>
              <td className="py-2 text-right truncate">{order.user.phone}</td>
            </tr>
            <tr>
              <td className="py-2">Address</td>
              <td className="py-2 text-right truncate">{order.address}</td>
            </tr>
            <tr>
              <td className="py-2">Quantity</td>
              <td className="py-2 text-right truncate">{orderItem.quantity}</td>
            </tr>
            <tr>
              <td className="py-2">Total</td>
              <td className="py-2 text-right truncate">
                {formatCurrency(totalPrice)}
              </td>
            </tr>
            <tr>
              <td className="py-2">Status</td>
              <td className="py-2 text-right truncate">
                {order.status}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default CheckoutDetail;
