import ProductTable from "@/components/admin/product/product-table";
import Link from "next/link";
import { Suspense } from "react";

const RoomPage = () => {
  return (
    <div className="max-w-screen-xl px-4 py-16 mt-10 mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-4xl font-bold text-gray-800">Product List</h1>
        <Link
          href="/admin/manageproduct/create"
          className="bg-gray-400 px-6 py-2.5 hover:bg-gray-500 text-white font-bold"
        >
          Create New
        </Link>
      </div>
      <Suspense fallback={<div className="text-center">Loading Data...</div>}>
        <ProductTable />
      </Suspense>
    </div>
  );
};

export default RoomPage;
