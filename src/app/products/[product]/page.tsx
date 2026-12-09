

import { notFound } from "next/navigation";
import ProductDetailUseSWRComponent from "@/components/products/detail/ProDetailUseSWRComponent";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ product: string }>;
}) {
  const { product } = await params;
  const productId = Number(product);

  if (!Number.isSafeInteger(productId) || productId < 1) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-5xl p-8">
      <ProductDetailUseSWRComponent proId={productId} />
    </main>
  );
}