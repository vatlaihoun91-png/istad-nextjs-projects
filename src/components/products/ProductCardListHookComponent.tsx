"use client"
import { use } from "react";
import ProductList from "./ProductList";
import type { ProductResponse } from "./ProductCardComponent";

export default function ProductCardListHookComponent({
    product,
    query,
}:{
    product: Promise<ProductResponse[]>;
    query: string;
}) {
    const products = use(product);

    return <ProductList query={query} products={products} />;
}