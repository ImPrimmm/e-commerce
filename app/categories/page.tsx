import { getCategories } from "@/lib/data";
import Link from "next/link";
import { IoPricetagOutline } from "react-icons/io5";

import React from "react";

const Category = async () => {
  const categories = await getCategories();

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-8">Categories</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {categories?.map((category) => (
          <Link
            href={`/categories/${category.id}`}
            key={category.id}
            className="p-6 bg-white shadow-md rounded-lg hover:shadow-lg transition"
          >
            <div className="flex items-center space-x-3 mb-3">
              <IoPricetagOutline className="text-2xl text-gray-500" />
              <h2 className="text-xl font-semibold">{category.name}</h2>
            </div>
            <p className="text-gray-600 text-sm">
              {category.products.length} Products
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Category;
