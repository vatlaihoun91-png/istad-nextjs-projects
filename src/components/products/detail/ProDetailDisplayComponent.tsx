import Image from "next/image";
import type { ProductResponse } from "../ProductCardComponent";

export default function ProductDetailDisplayComponent({
  product,
}: {
  product: ProductResponse;
}) {
  const imageSrc = product.images[0];

  return (
    <section className="grid gap-8 rounded-xl border-2 border-border p-6 md:grid-cols-2">
      <div className="relative aspect-square overflow-hidden rounded-xl border border-border bg-muted">
        {imageSrc ? (
          <Image
            src={imageSrc}
            alt={product.title}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="eager"
            className="object-contain"
          />
        ) : (
          <div
            role="img"
            aria-label={`No image available for ${product.title}`}
            className="flex size-full items-center justify-center text-sm text-muted-foreground"
          >
            No image available
          </div>
        )}
      </div>
      <div className="space-y-4">
        <h1 className="text-2xl font-semibold">{product.title}</h1>
        <p className="text-muted-foreground">{product.description}</p>
        <p className="text-xl font-semibold">${product.price.toFixed(2)}</p>
      </div>
    </section>
  );
}