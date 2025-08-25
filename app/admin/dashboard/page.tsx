import { IoCubeOutline, IoCartOutline, IoLayersOutline } from "react-icons/io5";
import DashboardCard from "@/components/admin/dashboard/dashboard-card";
import { getOrders, getProduct } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";

export default async function Dashboard() {
  const orders = await getOrders();
  console.log(orders);
  const revenue =
    orders?.reduce((acc, order) => acc + (order.total || 0), 0) || 0;
  const products = await getProduct();
  const totalOrders = orders ? orders.length : 0;
  const totalStock = products
    ? products.reduce((acc, product) => acc + (product.stock || 0), 0)
    : 0;

  return (
    <div className="flex flex-col">
      {/* card */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-6 mt-28">
        <DashboardCard
          title="Total Orders"
          value={totalOrders}
          icon={IoCartOutline}
          color="bg-green-500"
        />
        <DashboardCard
          title="Stock Available"
          value={totalStock}
          icon={IoCubeOutline}
          color="bg-purple-500"
        />
        <DashboardCard
          title="Total Revenue"
          value={formatCurrency(revenue)}
          icon={IoLayersOutline}
          color="bg-yellow-500"
        />
      </div>
      {/* Table */}
      <div className="grid grid-cols-2">
        {orders?.map((order) => (
          <div
            key={order.id}
            className="m-4 p-6 bg-white rounded-xl shadow-md border border-gray-200"
          >
            {/* Header Order */}
            <div className="flex justify-between items-center mb-4">
              <p className="font-medium text-gray-700">
                Order ID: <span className="font-normal">{order.id}</span>
              </p>
              <p className="font-medium text-gray-700">
                Total:{" "}
                <span className="font-bold">{formatCurrency(order.total)}</span>
              </p>
            </div>

            <p className="mb-3">
              Status:{" "}
              <span
                className={`font-medium capitalize px-2 py-1 rounded ${
                  order.status === "paid"
                    ? "bg-green-100 text-green-700"
                    : order.status === "pending"
                    ? "bg-yellow-100 text-yellow-700"
                    : "bg-red-100 text-red-700"
                }`}
              >
                {order.status}
              </span>
            </p>
            <p className="mb-4 text-gray-600">
              Address: <span className="font-normal">{order.address}</span>
            </p>

            {/* List Items */}
            <div className="space-y-4">
              {order.orderItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-3 border rounded-lg hover:shadow-lg transition-shadow bg-gray-50"
                >
                  {/* Product Image */}
                  {item.product.image && (
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      width={100}
                      height={100}
                      className="rounded-lg object-cover border"
                    />
                  )}

                  {/* Product Info */}
                  <div className="flex-1 flex flex-col justify-between">
                    <p className="text-gray-800 font-semibold text-lg">
                      {item.product.name}
                    </p>
                    <p className="text-gray-600">
                      Quantity:{" "}
                      <span className="font-medium">{item.quantity}</span>
                    </p>
                    <p className="text-gray-600">
                      Price:{" "}
                      <span className="font-medium">
                        {formatCurrency(item.price)}
                      </span>
                    </p>
                    <p className="text-gray-700 font-medium">
                      Subtotal: {formatCurrency(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Detail Button */}
            <div className="flex justify-end mt-4">
              <Link
                href={`/checkout/${order.id}`}
                className="py-2 px-6 bg-gray-700 hover:bg-gray-900 text-white rounded-lg font-semibold"
              >
                Detail
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
