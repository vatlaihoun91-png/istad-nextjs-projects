import ProductCardListComponents from "@/components/products/ProductCardListComponent";
import SearchProductComponent from "@/components/search/SearchProductComponent";
import { Suspense } from "react";

export default function ProductsPage() {
  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="mb-6 text-3xl font-bold">Our Products</h1>

      <div className="mb-6">
        <Suspense fallback={<p>Loading search...</p>}>
          <SearchProductComponent />
        </Suspense>
      </div>

      <Suspense fallback={<p>Loading products...</p>}>
        <ProductCardListComponents />
      </Suspense>
    </main>
  );
}