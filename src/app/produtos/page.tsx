import type { Metadata } from "next";
import { ProductCatalog } from "@/components/products/ProductCatalog";

export const metadata: Metadata = {
  title: "Produtos",
  description:
    "Catálogos de Motion Control e Fluid Control: amortecedores, isoladores, acumuladores, bombas, válvulas e unidades de potência.",
};

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string; divisao?: string }>;
}) {
  const { categoria = "", divisao = "" } = await searchParams;
  return (
    <section className="catalog-surface py-16">
      <div className="container-site">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Produtos</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy md:text-5xl">Catálogo de produtos</h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-slate">
          Escolha a divisão e abra a categoria. A equipe técnica apoia o dimensionamento.
        </p>
        <div className="mt-10">
          <ProductCatalog key={`${divisao}|${categoria}`} initialCategory={categoria} initialDivision={divisao} />
        </div>
      </div>
    </section>
  );
}
