import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ModelPageTemplate } from "@/components/templates/ModelPageTemplate";
import { categoryPages, getCategoryModel } from "@/lib/data/categories";

type Props = { params: Promise<{ slug: string; modelo: string }> };

export function generateStaticParams() {
  return categoryPages.flatMap((page) =>
    page.models
      .filter((model) => model.slug && model.details)
      .map((model) => ({ slug: page.slug, modelo: model.slug as string })),
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, modelo } = await params;
  const found = getCategoryModel(slug, modelo);
  if (!found) return { title: "Série" };
  return {
    title: found.model.name,
    description: found.model.details?.intro[0],
  };
}

export default async function ModelDetailPage({ params }: Props) {
  const { slug, modelo } = await params;
  const found = getCategoryModel(slug, modelo);
  if (!found) notFound();
  return <ModelPageTemplate page={found.page} model={found.model} />;
}
