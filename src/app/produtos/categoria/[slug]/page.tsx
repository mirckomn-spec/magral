import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryPageTemplate } from "@/components/templates/CategoryPageTemplate";
import { categoryPages, getCategoryPage } from "@/lib/data/categories";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return categoryPages.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getCategoryPage(slug);
  if (!page) return { title: "Categoria" };
  return {
    title: page.title,
    description: page.intro[0],
  };
}

export default async function CategoryDetailPage({ params }: Props) {
  const { slug } = await params;
  const page = getCategoryPage(slug);
  if (!page) notFound();
  return <CategoryPageTemplate page={page} />;
}
