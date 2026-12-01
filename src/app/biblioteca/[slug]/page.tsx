import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CTASection } from "@/components/ui/CTASection";
import { contentCategories, contents, getContent } from "@/lib/data/content";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return contents.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getContent(slug);
  if (!item) return { title: "Biblioteca" };
  return { title: item.title, description: item.excerpt };
}

export default async function LibraryArticlePage({ params }: Props) {
  const { slug } = await params;
  const item = getContent(slug);
  if (!item) notFound();
  const category = contentCategories.find((entry) => entry.slug === item.category);

  return (
    <>
      <article className="bg-white py-12">
        <div className="container-site max-w-3xl">
          <Breadcrumb
            items={[
              { label: "Início", href: "/" },
              { label: "Biblioteca", href: "/biblioteca" },
              { label: item.title },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
            {category?.label} · {item.date}
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy">{item.title}</h1>
          <p className="mt-4 text-base leading-7 text-slate">{item.excerpt}</p>
          <div className="relative mt-8 h-64 overflow-hidden rounded-xl bg-mist sm:h-80">
            <Image src={item.image} alt="" fill className="object-cover" sizes="(min-width: 768px) 768px, 100vw" priority />
          </div>
          <div className="mt-8 space-y-5 text-base leading-7 text-slate">
            {item.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-12">
            <Link href="/biblioteca" className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-accent">
              <ArrowLeft size={16} aria-hidden />
              Voltar para a biblioteca
            </Link>
          </div>
        </div>
      </article>
      <CTASection
        title="Quer aplicar isso na sua operação?"
        text="A equipe técnica da MAGRAL ajuda a especificar o componente certo para o seu caso."
        href="/contato"
        label="Fale com a MAGRAL"
      />
    </>
  );
}
