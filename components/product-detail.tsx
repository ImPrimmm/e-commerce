import Image from "next/image";
import { getProductDetailById } from "@/lib/data";
import { notFound } from "next/navigation";
import { IoCheckmark, IoCubeOutline } from "react-icons/io5";
import { formatCurrency } from "@/lib/utils";
import OrderForm from "@/components/order-form";

// Contoh: userId bisa diambil dari session
const userId = "current-logged-in-user-id"; // ganti dengan session sebenarnya

const ProductDetail = async ({ productId }: { productId: string }) => {
  const product = await getProductDetailById(productId);
  if (!product) return notFound();

  return (
    <div className="max-w-screen-xl py-16 px-4 grid lg:grid-cols-12 gap-8 mx-auto">
      <div className="md:col-span-8">
        <Image
          src={product.image || ""}
          alt={product.name}
          width={770}
          height={300}
          priority
          className="w-full h-[300px] rounded-sm object-cover mb-8"
        />
        <h1 className="text-5xl font-semibold text-gray-900 mb-4">
          {product.name}
        </h1>
        <p className="mb-6">{product.description}</p>

        <h5 className="text-lg font-bold mb-2">Categories:</h5>
        <div className="grid md:grid-cols-3 gap-2">
          {product.categories.map((item) => (
            <div className="flex gap-1 items-center" key={item.category.name}>
              <IoCheckmark className="text-green-500" />
              <span>{item.category.name}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="md:col-span-4">
        <div className="border-2 border-gray-300 border-dashed px-4 py-5 bg-slate-50 rounded-md">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center space-x-2">
              <IoCubeOutline className="text-lg" />
              <span>{product.stock} Stock</span>
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-2xl font-semibold text-gray-600">
                {formatCurrency(product.price)}
              </span>
              <span className="text-gray-400 text-sm">/ Meter</span>
            </div>
          </div>

          {/* Order Form */}
          <OrderForm product={product} userId={userId} />
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
