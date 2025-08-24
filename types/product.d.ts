import { Product, Category, Prisma } from "@prisma/client";

export type ProductWithCategory = Product & {
  categories: Category[];
};


// Product basic props dengan ID kategori
export type ProductProps = Prisma.ProductGetPayload<{
  include: {
    categories: {
      select: {
        categoryId: true;
      };
    };
  };
}>;

// Product detail props dengan nama kategori
export type ProductDetailProps = Prisma.ProductGetPayload<{
  include: {
    categories: {
      include: {
        category: {
          select: {
            name: true;
          };
        };
      };
    };
  };
}>;
