import Image from "next/image";
import Link from "next/link";
import { productCategories, productStatuses, type Product, type ProductStatus } from "@content/products";
import { IsoScene } from "@/components/iso";
import { SampleTag } from "@/components/sample-tag";
import { localePath, type Locale } from "@/lib/i18n";

/** The square fills up as a product moves from concept to available. */
export function StatusBadge({ status, locale }: { status: ProductStatus; locale: Locale }) {
  const fill = { concept: "", experiment: "bg-[linear-gradient(to_top,var(--color-accent)_50%,transparent_50%)]", available: "bg-accent" }[status];
  return (
    <span className="inline-flex items-center gap-2 text-base font-medium text-ink">
      <span aria-hidden="true" className={`size-3 border-2 border-accent ${fill}`} />
      {productStatuses[status][locale]}
    </span>
  );
}

export function ProductCover({ product, locale, className = "" }: { product: Product; locale: Locale; className?: string }) {
  return (
    <div className={`relative grid aspect-[16/10] place-items-center overflow-hidden rounded-sm bg-accent-tint ${className}`}>
      {"image" in product.cover ? (
        <Image src={product.cover.image} alt={product.name[locale]} fill sizes="(min-width: 64rem) 40rem, 100vw" className="object-cover" />
      ) : (
        <IsoScene name={product.cover.scene} className="h-[60%] w-auto max-w-[70%]" />
      )}
    </div>
  );
}

export function ProductCard({ product, locale }: { product: Product; locale: Locale }) {
  return (
    <article className="group relative">
      <ProductCover product={product} locale={locale} />
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-base text-muted">
        <StatusBadge status={product.status} locale={locale} />
        <span>{productCategories[product.category][locale]}</span>
        {product.placeholder && <SampleTag locale={locale} />}
      </div>
      <h2 className="wide mt-3 text-item">
        <Link
          href={localePath(locale, `/build/${product.slug}`)}
          className="decoration-accent decoration-2 underline-offset-[0.25em] group-hover:underline after:absolute after:inset-0"
        >
          {product.name[locale]}
        </Link>
      </h2>
      <p className="mt-2 max-w-[34rem] text-muted">{product.description[locale]}</p>
    </article>
  );
}
