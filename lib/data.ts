import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';
import { redirect } from "next/navigation";

export const getCategories = async () => {
    const session = await auth();
    if (!session || !session.user) {
        throw new Error("Unauthorized Access")
    }
  try {
    const categories = await prisma.category.findMany({
      include: {
        products: true, // ambil produk yang terkait
      },
      orderBy: { name: "asc" },
    });
    return categories;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export const getProduct = async () => {
  try {
    const result = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        categories: {
          include: {
            category: true, // ambil data category sebenarnya
          },
        },
      },
    });

    // opsional: mapping supaya langsung dapat array kategori saja
    return result.map((product) => ({
      ...product,
      categories: product.categories.map((c) => c.category),
    }));
  } catch (error) {
    console.log(error);
  }
};

export const getProductById = async (productId: string) => {
  try {
    const result = await prisma.product.findUnique({
      where: { id: productId },
      include: {
        categories: {
          select: { categoryId: true },
        },
      },
    });

    return result;
  } catch (error) {
    console.log(error);
  }
};

export const getProductDetailById = async (productId: string) => {
  try {
    const result = await prisma.product.findUnique({
      where: { id: productId },
      include: {
        categories: {
          include: {
            category: {
              select: { name: true },
            },
          },
        },
      },
    });

    return result;
  } catch (error) {
    console.log(error);
  }
};

export const getOrderById = async (orderId: string) => {
  if (!orderId) {
    console.error("getOrderById: orderId is required");
    return null;
  }

  try {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            phone: true,
            address: true,
          },
        },
        orderItems: {
          include: {
            product: {
              select: {
                name: true,
                image: true,
                price: true,
              },
            },
          },
        },
        payment: true,
      },
    });

    if (!order) {
      console.warn(`getOrderById: Order not found for ID ${orderId}`);
      return null;
    }

    return order;
  } catch (error) {
    console.error("getOrderById error:", error);
    return null;
  }
};

export const getUserId = async () => {
  const session = await auth(); // ambil session
  if (!session?.user?.id) {
    redirect("/signin"); // redirect langsung ke halaman login
  }
  return session.user.id;

};

export const getOrderByUserId = async (userId: string) => {
  if (!userId) {
    console.error("getOrderByUserId: userId is required");
    return null;
  }

  try {
    const orders = await prisma.order.findMany({
      where: { userId },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            phone: true,
            address: true,
          },
        },
        orderItems: {
          include: {
            product: {
              select: {
                name: true,
                image: true,
                price: true,
              },
            },
          },
        },
        payment: true,
      },
      orderBy: { createdAt: "desc" },
    });

    if (!orders || orders.length === 0) {
      console.warn(`getOrderByUserId: No orders found for user ${userId}`);
      return [];
    }

    return orders;
  } catch (error) {
    console.error("getOrderByUserId error:", error);
    return null;
  }
};

export const getOrders = async () => {
  try {
    const result = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: {
            name: true,
            email: true,
            phone: true,
            address: true,
          },
        },
        orderItems: {
          include: {
            product: {
              select: {
                name: true,
                image: true,
                price: true,
              },
            },
          },
        },
        payment: true,
      },
    });

    return result;
  } catch (error) {
    console.log(error);
  }

};
