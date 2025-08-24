import { getCategories, getProductById } from "@/lib/data";
import EditForm from "@/components/admin/product/edit-form";
import { notFound } from "next/navigation";

const EditRoom = async ({ productId }: { productId: string }) => {
  const [categories, product] = await Promise.all([
    getCategories(),
    getProductById(productId),
  ]);
  if (!categories || !product) return notFound();
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-4">Edit Room</h1>
      <EditForm categories={categories} product={product} />
    </div>
  );
};

export default EditRoom;
