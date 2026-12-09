import { DUMMYJSON_BASE_URL } from "@/lib/dummyjson";
import { isProduct } from "@/lib/products";

export async function GET() {
  try {
    const response = await fetch(`${DUMMYJSON_BASE_URL}/products`);

    if (!response.ok) {
      return Response.json(
        { error: "The product service could not load products." },
        { status: 502 }
      );
    }

    const data: unknown = await response.json();

    if (
      typeof data !== "object" ||
      data === null ||
      !("products" in data) ||
      !Array.isArray(data.products) ||
      !data.products.every(isProduct)
    ) {
      return Response.json(
        { error: "The product service returned an invalid response." },
        { status: 502 }
      );
    }

    return Response.json(data);
  } catch {
    return Response.json(
      { error: "The product service is unavailable." },
      { status: 502 }
    );
  }
}