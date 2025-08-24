import Image from "next/image";
import Link from "next/link";
import React from "react";
import { IoPricetagOutline } from "react-icons/io5";
import { formatCurrency } from "@/lib/utils";
import { ProductWithCategory } from "@/types/product";

const Card = ({ product }: { product: ProductWithCategory }) => {
  return (
    <div className="bg-white shadow-lg rounded-sm transition duration-100 hover:shadow-sm">
      <div className="h-[260px] w-auto rounded-t-sm relative">
        <Image
          src={product.image || ""}
          width={384}
          height={256}
          alt="Product image"
          className="w-full h-full object-cover rounded-t-sm"
        />
      </div>
      <div className="p-8">
        <h4 className="text-2xl font-medium mb-2">
          <Link
            href={`/products/${product.id}`}
            className="hover:text-gray-800 transition duration-150"
          >
            {product.name}
          </Link>
        </h4>

        {/* Kategori */}
        <div className="flex items-center space-x-2 mb-4">
          <IoPricetagOutline className="text-xl text-gray-700" />
          <span
            className="text-gray-500 cursor-pointer text-sm"
            title={product.categories.map((c) => c.name).join(", ")}
          >
            {product.categories.length > 2
              ? `${product.categories[0].name}, ${product.categories[1].name} ...`
              : product.categories.map((c) => c.name).join(", ")}
          </span>
        </div>

        {/* Harga dan Buy Now bersampingan */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-2xl font-semibold text-gray-600">
            {formatCurrency(product.price)}
            <span className="text-gray-400 text-sm ml-1">/ Meter</span>
          </span>
          <Link
            href={`/products/${product.id}`}
            className="px-6 py-2.5 md:px-10 md:py-3 font-semibold text-white bg-gray-700 rounded-sm hover:bg-gray-800 transition duration-150"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Card;
