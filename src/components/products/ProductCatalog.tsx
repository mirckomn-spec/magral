"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/cards/ProductCard";
import { getCategoryHref, getCategoryPageByName } from "@/lib/data/categories";
import { categoryImages, getDivisionByCategory, productDivisions, products } from "@/lib/data/products";

export function ProductCatalog({
  initialCategory = "",
  initialDivision = "",
}: {
  initialCategory?: string;
  initialDivision?: string;
}) {
  const [category, setCategory] = useState(initialCategory);
  const [divisionId, setDivisionId] = useState<string>(
    getDivisionByCategory(initialCategory)?.id ??
      productDivisions.find((item) => item.id === initialDivision)?.id ??
      productDivisions[0].id,
  );

  const division = productDivisions.find((item) => item.id === divisionId) ?? productDivisions[0];

  const filtered = useMemo(
    () =>
      products.filter((item) =>
        category ? item.category === category : division.categories.includes(item.category),
      ),
    [category, division],
  );

  const chip = (active: boolean) =>
    `rounded-full px-4 py-2 text-sm transition ${
      active ? "bg-navy text-white" : "border border-line bg-white text-navy hover:border-accent/40"
    }`;

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        {productDivisions.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => {
              setDivisionId(item.id);
              setCategory("");
            }}
            className={`rounded-xl border px-5 py-4 text-left transition ${
              item.id === division.id
                ? "border-navy bg-navy text-white"
                : "border-line bg-white text-navy hover:border-accent/40"
            }`}
          >
            <span className="block text-base font-semibold">{item.catalogTitle}</span>
            <span className={`text-xs ${item.id === division.id ? "text-white/70" : "text-slate"}`}>
              {item.categories.length} categorias
            </span>
          </button>
        ))}
      </div>

      {division.categories.some((item) => !getCategoryPageByName(item)) ? (
        <div className="mt-6 flex flex-wrap gap-2">
          <button type="button" onClick={() => setCategory("")} className={chip(!category)}>
            Todas as categorias
          </button>
          {division.categories.map((item) =>
            getCategoryPageByName(item) ? null : (
              <button key={item} type="button" onClick={() => setCategory(item)} className={chip(category === item)}>
                {item}
              </button>
            ),
          )}
        </div>
      ) : null}

      {!category ? (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {division.categories.map((item) => {
            const cardClass =
              "group overflow-hidden rounded-xl border border-line bg-white text-left shadow-card transition hover:border-accent/40";
            const content = (
              <>
                <div className="relative h-44 overflow-hidden bg-white">
                  {categoryImages[item] ? (
                    <Image
                      src={categoryImages[item]}
                      alt={item}
                      fill
                      className="object-contain p-3 transition duration-500 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-mist text-xs font-semibold uppercase tracking-[0.16em] text-slate">
                      Imagem em breve
                    </div>
                  )}
                </div>
                <div className="border-t border-line p-4">
                  <h3 className="text-sm font-semibold text-navy">{item}</h3>
                </div>
              </>
            );
            return getCategoryPageByName(item) ? (
              <Link key={item} href={getCategoryHref(item)} className={`block ${cardClass}`}>
                {content}
              </Link>
            ) : (
              <button key={item} type="button" onClick={() => setCategory(item)} className={cardClass}>
                {content}
              </button>
            );
          })}
        </div>
      ) : filtered.length > 0 ? (
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <ProductCard
              key={item.slug}
              href={getCategoryHref(item.category)}
              name={item.name}
              series={item.series}
              excerpt={item.excerpt}
              image={item.image}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 rounded-xl border border-line bg-white p-8 text-center">
          <p className="text-lg font-semibold text-navy">{category || division.catalogTitle}</p>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate">
            Os produtos desta categoria estão disponíveis sob consulta. Fale com a equipe técnica para receber
            especificação, dimensionamento e cotação.
          </p>
          <Link
            href="/contato"
            className="mt-5 inline-block rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-white"
          >
            Solicitar cotação
          </Link>
        </div>
      )}
    </div>
  );
}
