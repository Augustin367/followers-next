import { prisma } from "../prisma";
import { ProductType } from "../types/ProductType";

export async function getProducts(): Promise<ProductType[]> {
  const data = await prisma.product.findMany();

  return data.map((p) => {

    const quantity = p.quantity as {
      value: (string | number)[];
      type: string;
    };

    const price = p.price as {
      type: string;
      value: number[];
    };

    return {
      id: p.id,
      title: p.title,
      subtitle: p.subtitle,
      quantity,
      price,
      CreatedAt: p.CreatedAt.toISOString(),
    };

  });
};