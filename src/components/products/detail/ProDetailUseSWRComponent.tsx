"use client"

import { useEffect, useState } from "react";
import { isProduct, type Product } from "@/lib/products";
import ProductDetailDisplayComponent from "./ProDetailDisplayComponent";

type Props = {
  proId: number;
};

export default function ProductDetailUseSWRComponent({ proId }: Props) {
  const [product, setProduct] = useState<Product | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchProduct() {
      try {
        const response = await fetch(`/api/auth/product/${proId}`, {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to load product (${response.status})`);
        }

        const result: unknown = await response.json();
        if (!isProduct(result)) {
          throw new Error("The product service returned an invalid response.");
        }

        setProduct(result);
      } catch (fetchError) {
        if (controller.signal.aborted) {
          return;
        }

        setError(
          fetchError instanceof Error
            ? fetchError.message
            : "Unable to load product."
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    fetchProduct();

    return () => controller.abort();
  }, [proId]);

  if (isLoading) {
    return <p role="status">Loading product...</p>;
  }

  if (error) {
    return <p role="alert">Unable to load product: {error}</p>;
  }

  if (!product) {
    return <p role="alert">Product not found.</p>;
  }

  return <ProductDetailDisplayComponent product={product} />;
}
