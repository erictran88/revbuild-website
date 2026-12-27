"use client";

import { useState } from "react";
import { productCategories, type Product, type ProductCategory } from "@content/products";
import { ui } from "@content/ui";
import { FilterChips } from "@/components/filter-chips";
import { ProductCard } from "@/components/product-card";
import type { Locale } from "@/lib/i18n";

export function ProductExplorer({ products, locale }: { products: Product[]; locale: Locale }) {
  const t = ui[locale];
  const [category, setCategory] = useState<ProductCategory | "all">("all");
  const shown = products.filter((p) => category === "all" || p.category === category);
  // Only categories that have something to show.
  const used = (Object.keys(productCategories) as ProductCategory[]).filter((c) => products.some((p) => p.category === c));
  const options = [{ value: "all" as const, label: t.all }, ...used.map((c) => ({ value: c, label: productCategories[c][locale] }))];
  return (
    <>
      <FilterChips label={t.filterBy} options={options} value={category} onChange={setCategory} />
      <p role="status" className="sr-only">{t.productCount(shown.length)}</p>
      <ul className="mt-12 grid gap-x-10 gap-y-16 md:grid-cols-2">
        {shown.map((p) => <li key={p.slug}><ProductCard product={p} locale={locale} /></li>)}
      </ul>
    </>
  );
}
