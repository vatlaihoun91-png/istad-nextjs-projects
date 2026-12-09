
"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import ProductList from "./ProductList";
import { isProduct, type Product } from "@/lib/products";

export default function ProductCardListComponents() {
  const query = useSearchParams().get("query") ?? "";
  const [products, setProducts] = useState<Product[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      try {
        const response = await fetch("/api/auth/product", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to load products (${response.status})`);
        }

        const data: unknown = await response.json();
        if (
          typeof data !== "object" ||
          data === null ||
          !("products" in data) ||
          !Array.isArray(data.products) ||
          !data.products.every(isProduct)
        ) {
          throw new Error("The products response has an invalid format.");
        }

        setProducts(data.products);
      } catch (fetchError) {
        if (controller.signal.aborted) {
          return;
        }

        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "Unable to load products."
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchData();

    return () => controller.abort();
  }, []);

  if (isLoading) {
    return <p role="status">Loading products...</p>;
  }

  if (error) {
    return <p role="alert">Unable to load products: {error}</p>;
  }

  return (
    <ProductList query={query} products={products} />
  );
}