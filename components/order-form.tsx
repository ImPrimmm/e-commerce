"use client";

import React, { useState, useEffect } from "react";
import { useActionState } from "react";
import clsx from "clsx";
import Swal from "sweetalert2";
import { createWallpaperOrder } from "@/lib/actions";
import { ProductDetailProps } from "@/types/product";
import { formatCurrency } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface OrderFormProps {
  product: ProductDetailProps;
  userId: string;
}

interface OrderState {
  message?: string;
  orderId?: string;
  error?: { message: string };
}

const OrderForm = ({ product, userId }: OrderFormProps) => {
  const [quantity, setQuantity] = useState(1);
  const [totalPrice, setTotalPrice] = useState(product.price);
  const [address, setAddress] = useState(""); // simpan address dari input

  const router = useRouter();

  const [state, formAction, isPending] = useActionState<
    OrderState | null,
    FormData
  >(
    async (_prevState, formData: FormData) => {
      formData.set("address", address);
      return await createWallpaperOrder(userId, product.id, quantity, formData);
    },
    null // sekarang aman
  );

  // Update total price saat quantity berubah
  useEffect(() => {
    setTotalPrice(product.price * quantity);
  }, [quantity, product.price]);

  // Handle success / error
  useEffect(() => {
    if (state?.message && state?.orderId) {
      Swal.fire({
        icon: "success",
        title: "Success",
        text: state.message,
      }).then(() => {
        router.push(`/checkout/${state.orderId}`);
      });
    } else if (state?.error?.message) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: state.error.message,
      });
    }
  }, [state, router]);

  const handleQuantityChange = (value: number) => {
    if (value > product.stock) setQuantity(product.stock);
    else if (value < 1) setQuantity(1);
    else setQuantity(value);
  };

  return (
    <form action={formAction} className="space-y-4">
      {/* Name */}
      <div>
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Your Name
        </label>
        <input
          type="text"
          name="name"
          className="py-2 px-4 rounded-md border w-full"
          placeholder="Fullname"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Phone Number
        </label>
        <input
          type="text"
          name="phone"
          className="py-2 px-4 rounded-md border w-full"
          placeholder="Phone Number"
        />
      </div>

      {/* Quantity */}
      <div>
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Quantity
        </label>
        <input
          type="number"
          min={1}
          max={product.stock}
          value={quantity}
          onChange={(e) => handleQuantityChange(Number(e.target.value))}
          className="py-2 px-4 rounded-md border w-full"
        />
        <p className="text-sm text-gray-500 mt-1">
          Stock available: {product.stock}
        </p>
      </div>

      {/* Total Price */}
      <div>
        <span className="block text-gray-700 font-medium">
          Total Price: {formatCurrency(totalPrice)}
        </span>
      </div>

      {/* Address */}
      <div>
        <label className="block mb-2 text-sm font-medium text-gray-900">
          Your Address
        </label>
        <input
          type="text"
          name="address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="py-2 px-4 rounded-md border w-full"
          placeholder="Your Address..."
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isPending}
        className={clsx(
          "px-10 py-3 w-full bg-gray-400 text-white rounded-sm font-semibold hover:bg-gray-500",
          { "opacity-50 cursor-progress": isPending }
        )}
      >
        {isPending ? "Loading..." : `Order ${product.name}`}
      </button>
    </form>
  );
};

export default OrderForm;
