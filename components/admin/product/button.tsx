"use client";
import { deleteProduct } from "@/lib/actions";
import Link from "next/link";
import { IoPencil, IoTrashOutline } from "react-icons/io5";
import Swal from "sweetalert2";
import React, { useRef } from "react";

export const EditButton = ({ id }: { id: string }) => {
  return (
    <Link
      href={`/admin/manageproduct/edit/${id}`}
      className="rounded-sm p-1 hover:bg-gray-200"
    >
      <IoPencil className="size-5" />
    </Link>
  );
};

export const DeleteButton = ({ id, image }: { id: string; image: string }) => {
  const formRef = useRef<HTMLFormElement>(null);

  const handleDelete = async (e: React.FormEvent) => {
    e.preventDefault();

    // SweetAlert konfirmasi
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This product will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      // submit form untuk memanggil server action
      formRef.current?.requestSubmit();

      // tampilkan success alert
      Swal.fire({
        title: "Deleted!",
        text: "The product has been removed successfully.",
        icon: "success",
        timer: 2000,
        showConfirmButton: false,
      });
    }
  };
  return (
    <form ref={formRef} action={deleteProduct.bind(null, id, image)}>
      <button
        type="button" // jadi button biasa, bukan submit langsung
        onClick={handleDelete}
        className="rounded-sm p-1 hover:bg-gray-200 cursor-pointer"
      >
        <IoTrashOutline className="size-5 text-red-500" />
      </button>
    </form>
  );
};
