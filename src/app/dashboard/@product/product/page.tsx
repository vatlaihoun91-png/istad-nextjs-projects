import ProductCardListComponents from "@/components/products/ProductCardListComponent";
import { Suspense } from "react";

export default function DashboardProductsPage() {
  return (
    <section className="space-y-4">
      <h2 className="text-2xl font-semibold">Product catalog</h2>
      <Suspense fallback={<p role="status">Loading products...</p>}>
        <ProductCardListComponents />
      </Suspense>
    </section>
  );
}