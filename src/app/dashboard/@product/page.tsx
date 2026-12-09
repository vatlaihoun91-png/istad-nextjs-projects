import Link from "next/link";

export default function ProductSlotPage() {
  return (
    <article className="rounded-lg border p-5">
      <h2 className="font-semibold">Products</h2>
      <p className="mt-2 text-sm text-muted-foreground">
        Browse and search the store category.
      </p>
      <Link
        href="/dashboard/product"
        className="mt-4 inline-block text-sm font-medium underline"
      >
        Open products
      </Link>
    </article>
  );
}