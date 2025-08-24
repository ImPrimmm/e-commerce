import { getProduct } from "@/lib/data";
import Image from "next/image";
import { formatDate, formatCurrency } from "@/lib/utils";
import { DeleteButton, EditButton } from "@/components/admin/product/button";

const ProductTable = async () => {
  const products = await getProduct();
  if (!products?.length) return <p>No Room Found</p>;
  return (
    <div className="bg-white p-4 mt-5 shadow-sm">
      <table className="w-full divide-y divide-gray-200">
        <thead>
          <tr className="px-6 py-3 w-32 text-sm font-bold text-gray-700 uppercase text-left">
            <th className="px-6 py-3 w-32 text-sm text-gray-700 uppercase text-left">
              image
            </th>
            <th className="px-6 py-3 w-32 text-sm text-gray-700 uppercase text-left">
              product name
            </th>
            <th className="px-6 py-3 w-32 text-sm text-gray-700 uppercase text-left">
              stock
            </th>
            <th className="px-6 py-3 w-32 text-sm text-gray-700 uppercase text-left">
              price
            </th>
            <th className="px-6 py-3 w-32 text-sm text-gray-700 uppercase text-left">
              category
            </th>
            <th className="px-6 py-3 w-32 text-sm text-gray-700 uppercase text-left">
              created at
            </th>
            <th className="px-6 py-3 w-32 text-sm text-gray-700 uppercase">
              action
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {products.map((product) => (
            <tr key={product.id} className="hover:bg-gray-100">
              <td className="px-6 p-4">
                <div className="h-20 w-32 relative">
                  <Image
                    src={product.image || "/fallback-image.jpg"}
                    fill
                    sizes="20vw"
                    alt="product image"
                    className="object-cover"
                  />
                </div>
              </td>
              <td className="px-6 p-4">{product.name}</td>
              <td className="px-6 p-4">{product.stock}</td>
              <td className="px-6 p-4">{formatCurrency(product.price)}</td>
              <td className="px-6 p-4">
                {product.categories.map((category) => (
                  <span className="text-sm" key={category.id}>
                    {category.name},{" "}
                  </span>
                ))}
              </td>
              <td className="px-6 p-4">
                {formatDate(product.createdAt.toString())}
              </td>
              <td className="px-6 p-4 text-right">
                <div className="flex items-center justify-center gap-1">
                  <EditButton id={product.id} />
                  <DeleteButton id={product.id} image={product.image || ""} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
