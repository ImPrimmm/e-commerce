"use client";
import { IoCloudUploadOutline, IoTrashOutline } from "react-icons/io5";
import { useRef, useState, useTransition } from "react";
import { updateProduct } from "@/lib/actions";
import { useActionState } from "react";
import { type PutBlobResult } from "@vercel/blob";
import Image from "next/image";
import { BarLoader } from "react-spinners";
import { Category } from "@prisma/client";
import clsx from "clsx";
import { ProductProps } from "@/types/product";

const EditForm = ({
  categories,
  product,
}: {
  categories: Category[];
  product: ProductProps;
}) => {
  const inputFileRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState(product.image || "");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  const handleUpload = () => {
    if (!inputFileRef.current?.files?.[0]) {
      setMessage("Please select a file.");
      return;
    }

    const file = inputFileRef.current.files[0];
    const formData = new FormData();
    formData.set("file", file);

    startTransition(async () => {
      try {
        const respon = await fetch("/api/upload", {
          method: "PUT",
          body: formData,
        });

        // Cek apakah respons valid
        if (!respon.ok) {
          const errorData = await respon.json().catch(() => ({}));
          setMessage(errorData?.error || "Upload failed.");
          return;
        }

        const data = await respon.json();
        const img = data as PutBlobResult;
        setImage(img.url);
        console.log("Uploaded image URL:", img.url);
        setMessage("");
      } catch (error) {
        console.error("Upload error:", error);
        setMessage("Something went wrong while uploading.");
      }
    });
  };

  const deleteImage = (image: string) => {
    startTransition(async () => {
      try {
        await fetch(`/api/upload/?imageUrl=${image}`, { method: "DELETE" });
        setImage("");
      } catch (error) {
        console.log(error);
      }
    });
  };

  const [state, formAction, isPending] = useActionState(
    updateProduct.bind(null, image, product.id),
    null
  );

  const checkAmenities = product.categories.map((item) => item.categoryId);

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid md:grid-cols-12 gap-5">
        {/* Kiri: col-span-8 */}
        <div className="col-span-8 bg-white p-4 space-y-4">
          <div>
            <input
              type="text"
              name="name"
              defaultValue={product.name}
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Product Name..."
            />
            <div aria-live="polite" aria-atomic="true">
              <span className="text-sm text-red-500 mt-2">
                {state?.error?.name}
              </span>
            </div>
          </div>
          <div>
            <textarea
              name="description"
              rows={8}
              defaultValue={product.description}
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Description"
            ></textarea>
            <div aria-live="polite" aria-atomic="true">
              <span className="text-sm text-red-500 mt-2">
                {state?.error?.description}
              </span>
            </div>
          </div>
          <div className="grid md:grid-cols-3 items-center">
            {categories.map((item) => (
              <div className="flex items-center mb-4" key={item.id}>
                <input
                  type="checkbox"
                  name="categories"
                  defaultValue={item.id}
                  defaultChecked={checkAmenities.includes(item.id)}
                  id={item.name}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded"
                />
                <label
                  htmlFor={item.name}
                  className="ms-2 text-sm font-medium text-gray-900 capitalize cursor-pointer"
                >
                  {item.name}
                </label>
              </div>
            ))}
            <div aria-live="polite" aria-atomic="true">
              <span className="text-sm text-red-500 mt-2">
                {state?.error?.categories}
              </span>
            </div>
          </div>
        </div>

        {/* Kanan: col-span-4 */}
        <div className="col-span-4 bg-white p-4 space-y-4">
          <label
            htmlFor="input-file"
            className="flex flex-col items-center justify-center aspect-video border-2 border-gray-300 border-dashed rounded-md cursor-pointer bg-gray-50 relative"
          >
            {pending ? <BarLoader /> : null}
            {image ? (
              <button
                type="button"
                onClick={() => deleteImage(image)}
                className="flex items-center justify-center bg-transparent text-transparent size-6 rounded-sm absolute right-1 top-1 hover:text-white hover:bg-red-600 z-20"
              >
                <IoTrashOutline className="size-4" />
              </button>
            ) : (
              <div className="flex flex-col items-center justify-center text-gray-500 pt-5 pb-6 z-10">
                <IoCloudUploadOutline className="size-8" />
                <p className="mb-1 text-sm font-bold">Select Image</p>
                {message ? (
                  <p className="text-xs text-red-500">{message}</p>
                ) : (
                  <p className="text-xs">
                    SVG, PNG, JPG, GIF or Other (Max: 4MB)
                  </p>
                )}
              </div>
            )}

            {/* Hanya satu input file */}
            <input
              type="file"
              ref={inputFileRef}
              onChange={handleUpload}
              id="input-file"
              className="hidden"
              accept="image/*" // optional: membatasi hanya image
            />

            {/* Tampilkan gambar jika sudah ada */}
            {image && (
              <Image
                src={image}
                alt="image"
                width={640}
                height={360}
                className="rounded-md absolute aspect-video object-cover z-10"
              />
            )}
          </label>
          <div className="mb-4">
            <input
              type="text"
              name="stock"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Stock..."
              defaultValue={product.stock}
            />
            <div aria-live="polite" aria-atomic="true">
              <span className="text-sm text-red-500 mt-2">
                {state?.error?.stock}
              </span>
            </div>
          </div>

          <div className="mb-4">
            <input
              type="text"
              name="price"
              defaultValue={product.price}
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
              placeholder="Price..."
            />
            <div aria-live="polite" aria-atomic="true">
              <span className="text-sm text-red-500 mt-2">
                {state?.error?.price}
              </span>
            </div>
          </div>

          {/* General Message */}
          {state?.message ? (
            <div className="mb-4 bg-red-200 p-2">
              <span className="text-sm text-gray-700 mt-2">
                {state.message}
              </span>
            </div>
          ) : null}
          <button
            type="submit"
            className={clsx(
              "bg-gray-400 text-white w-full hover:bg-gray-500 py-2.5 px-6 text-lg font-semibold cursor-pointer",
              {
                "opacity-50 cursor-progress": isPending,
              }
            )}
            disabled={isPending}
          >
            {isPending ? "Updating..." : "Update"}
          </button>
        </div>
      </div>
    </form>
  );
};

export default EditForm;
