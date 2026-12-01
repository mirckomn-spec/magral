"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { ProductCard } from "@/components/cards/ProductCard";
import { getCategoryHref, getCategoryPageByName } from "@/lib/data/categories";
import { categoryImages, getDivisionByCategory, productDivisions, products } from "@/lib/data/products";

const divisionMarks = {
  motion: {
    logo: "/logoMotion.png",
    width: 223,
    height: 75,
    color: "#A3161F",
    text: "Automação, movimento e amortecimento",
  },
  fluid: {
    logo: "/logoFluid.png",
    width: 163,
    height: 75,
    color: "#0B6B3A",
    text: "Hidráulica, pneumática e alta pressão",
  },
} as const;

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
      <div className="grid gap-4 sm:grid-cols-2">
        {productDivisions.map((item) => {
          const mark = divisionMarks[item.id];
          const selected = item.id === division.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={selected}
              onClick={() => {
                setDivisionId(item.id);
                setCategory("");
              }}
              className={`flex items-center gap-5 rounded-xl border bg-white px-5 py-5 text-left shadow-card transition ${
                selected ? "shadow-lg" : "border-line hover:-translate-y-0.5 hover:shadow-lg"
              }`}
              style={
                selected
                  ? { borderColor: mark.color, boxShadow: `inset 0 4px 0 ${mark.color}, 0 12px 30px rgba(7,17,31,0.08)` }
                  : undefined
              }
            >
              <span
                role="img"
                aria-label={item.name}
                className="block h-12 shrink-0 sm:h-14"
                style={{
                  aspectRatio: `${mark.width} / ${mark.height}`,
                  backgroundColor: mark.color,
                  WebkitMaskImage: `url(${mark.logo})`,
                  maskImage: `url(${mark.logo})`,
                  WebkitMaskRepeat: "no-repeat",
                  maskRepeat: "no-repeat",
                  WebkitMaskSize: "contain",
                  maskSize: "contain",
                  WebkitMaskPosition: "center",
                  maskPosition: "center",
                }}
              />
              <span className="min-w-0">
                <span className="block text-base font-semibold text-navy sm:text-lg">{item.catalogTitle}</span>
                <span className="mt-1 block text-sm text-slate">{mark.text}</span>
                <span className="mt-2 block text-xs font-medium" style={{ color: mark.color }}>
                  {item.categories.length} categorias
                </span>
              </span>
            </button>
          );
        })}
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
              "group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-lg";
            const content = (
              <>
                <div className="relative h-44 overflow-hidden bg-white">
                  {categoryImages[item] ? (
                    <Image
                      src={categoryImages[item]}
                      alt=""
                      fill
                      className="object-contain p-4"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center text-xs font-semibold text-slate">
                      Imagem em breve
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 border-t border-line p-4">
                  <h3 className="text-sm font-semibold leading-5 text-navy">{item}</h3>
                  <span className="text-xs font-semibold text-accent">Ver categoria</span>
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
              image={categoryImages[item.category] ?? item.image}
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
