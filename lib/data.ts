import { auth } from '@/auth';
import { prisma } from '@/lib/prisma';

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

