"use server"

import { ContactSchema, ProductSchema } from "@/lib/zod"
import {prisma} from "@/lib/prisma"
import { redirect } from "next/navigation"
import { del } from '@vercel/blob';
import { revalidatePath } from "next/cache";
// import { auth } from "@/auth";
// import { differenceInCalendarDays } from "date-fns";


export const saveProduct = async (image:string, prevState:unknown, formData: FormData) => {
    if (!image) return {message: "Image is required"}

    const rowdata = {
        name: formData.get("name"),
        description: formData.get("description"),
        stock: formData.get("stock"),
        price: formData.get("price"),
        categories: formData.getAll("categories"),

    }

    const validateFields = ProductSchema.safeParse(rowdata);
    if (!validateFields.success) {
        return {error: validateFields.error.flatten().fieldErrors}  ;        
    }

    const{name, description, price, stock, categories} =  validateFields.data

    try {
await prisma.product.create({
  data: {
    name,
    description,
    price,
    stock,
    image,
    categories: {
      create: categories.map((id: string) => ({
        category: { connect: { id } }, // langsung connect ke Category
      })),
    },
  },
});

    }
    catch (error) {
        console.log(error)
    }

    redirect("/admin/manageproduct")
}

export const ContactMessage = async (prevState:unknown, formData: FormData) => {
    const validateFields = ContactSchema.safeParse(Object.fromEntries(formData.entries()))

    if (!validateFields.success) {
        return {error: validateFields.error.flatten().fieldErrors}  ;
    }

    const { name, email, subject, message } = validateFields.data;

    try {
        await prisma.contact.create({
            data: {
                name,
                email,
                subject,
                message
            }
        })
        return {message: "Thanks for contact us."}

    } catch (error) {
        console.log(error)
    }
}

// delete room
export const deleteProduct = async (id: string, image:string) => {
    try {
        await del(image)
        await prisma.product.delete({
            where:{id}
        })
    } catch (error) {
        console.log(error)
    }
    revalidatePath("/admin/room")
}   

// update product
export const updateProduct = async (
  image: string,
  productId: string,
  prevState: unknown,
  formData: FormData
) => {
  if (!image) return { message: "Image is required" };

  const rowdata = {
    name: formData.get("name"),
    description: formData.get("description"),
    stock: formData.get("stock"),
    price: formData.get("price"),
    categories: formData.getAll("categories"),
  };

  const validateFields = ProductSchema.safeParse(rowdata);
  if (!validateFields.success) {
    return { error: validateFields.error.flatten().fieldErrors };
  }

  const { name, description, price, stock, categories } = validateFields.data;

  try {
    await prisma.$transaction([
      prisma.product.update({
        where: { id: productId },
        data: {
          name,
          description,
          price,
          stock,
          image,
          categories: {
            deleteMany: {}, // hapus kategori lama
          },
        },
      }),
      prisma.productCategory.createMany({
        data: categories.map((id: string) => ({
          productId,
          categoryId: id,
        })),
      }),
    ]);
  } catch (error) {
    console.log(error);
  }

  revalidatePath("/admin/manageproduct");
  redirect("/admin/manageproduct");
};

export const createWallpaperOrder = async (
  userId: string,
  productId: string,
  quantity: number,
  formData: FormData
) => {
  const name = formData.get("name") as string;
  const phone = formData.get("phone") as string;

  if (!name || !phone || !quantity || quantity <= 0) {
    return { error: { message: "Please fill all fields correctly." } };
  }

  try {
    // ambil harga produk dari database
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return { error: { message: "Product not found." } };
    }

    if (product.stock < quantity) {
      return { error: { message: "Not enough stock." } };
    }

    const total = product.price * quantity;

    // buat order beserta orderItem
    const order = await prisma.order.create({
      data: {
        userId,
        total,
        status: "pending",
        orderItems: {
          create: [
            {
              productId,
              quantity,
              price: product.price,
            },
          ],
        },
      },
      include: {
        orderItems: { include: { product: true } },
      },
    });

    // update stock produk
    await prisma.product.update({
      where: { id: productId },
      data: { stock: product.stock - quantity },
    });

    return { message: "Order successfully created!", order };
  } catch (error) {
    console.log(error);
    return { error: { message: "Failed to create order." } };
  }
};
