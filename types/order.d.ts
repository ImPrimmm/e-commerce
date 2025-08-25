import { Prisma } from "@prisma/client";

export type OrderProps = Prisma.OrderGetPayload<{
  include: {
    user: {
      select: {
        name: true;
        email: true;
        phone: true;
        address: true;
      };
    };
    orderItems: {
      include: {
        product: {
          select: {
            name: true;
            image: true;
            price: true;
          };
        };
      };
    };
    payment: true;
  };
}>;
