import { ProductCardComponent } from "./ProductCardComponent";
import type { Product } from "@/lib/products";

type Props = {
  query: string;
  products: Product[];
};

export default function ProductList({ query, products }: Props) {
  const normalizedQuery = query.trim().toLowerCase();
  const filteredProducts = products.filter(({ title, description }) =>
    `${title} ${description}`.toLowerCase().includes(normalizedQuery)
  );

  return (
    <section className="container mx-auto grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (
          <ProductCardComponent key={product.id} {...product} />
        ))
      ) : (
        <p className="col-span-full text-muted-foreground">
          No products found.
        </p>
      )}
    </section>
  );
}