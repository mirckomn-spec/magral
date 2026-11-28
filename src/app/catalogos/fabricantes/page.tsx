import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Download, Factory, FileText } from "lucide-react";
import { CTASection } from "@/components/ui/CTASection";
import { manufacturers } from "@/lib/data/manufacturers";

export const metadata: Metadata = {
  title: "Catálogos | Fabricantes",
  description:
    "Catálogos e fabricantes representados pela MAGRAL: Stabilus, AMC Mecanocaucho, HAM-LET, Maximator e ITT.",
};

export default function CatalogsPage() {
  return (
    <>
      <section id="catalogos" className="scroll-mt-28 bg-white py-14">
        <div className="container-site">
          <div className="flex items-center gap-3">
            <BookOpen size={34} className="text-accent" aria-hidden />
            <h1 className="text-3xl font-semibold tracking-tight text-navy md:text-4xl">
              Catálogos <span className="font-normal text-line">|</span> Fabricantes
            </h1>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-slate">
            Consulte os catálogos dos fabricantes que a MAGRAL representa. Se não encontrar o que procura, nossa equipe
            técnica envia o material ideal para a sua aplicação.
          </p>

          <h2 className="mt-10 text-2xl font-semibold tracking-tight text-navy">Catálogos</h2>
          <div className="mt-6 grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-5">
            {manufacturers.map((item) => (
              <article key={item.slug} className="flex flex-col text-center">
                {item.pdf ? (
                  <a
                    href={item.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-sm bg-white p-2 shadow-card ring-1 ring-line transition hover:ring-accent"
                  >
                    <Image
                      src={item.cover.src}
                      alt={item.cover.alt}
                      width={item.cover.width}
                      height={item.cover.height}
                      className="h-auto w-full"
                      sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
                    />
                  </a>
                ) : (
                  <div className="rounded-sm bg-white p-2 shadow-card ring-1 ring-line">
                    <Image
                      src={item.cover.src}
                      alt={item.cover.alt}
                      width={item.cover.width}
                      height={item.cover.height}
                      className="h-auto w-full"
                      sizes="(min-width: 1024px) 20vw, (min-width: 768px) 33vw, 50vw"
                    />
                  </div>
                )}
                <h3 className="mt-4 text-sm font-semibold text-navy">{item.name}</h3>
                <p className="mt-1 text-xs leading-5 text-slate">{item.catalogTitle}</p>
                {item.pdf ? (
                  <div className="mt-3 flex justify-center gap-2">
                    <a
                      href={item.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-2 text-xs font-semibold text-white transition hover:bg-accent-dark"
                    >
                      <FileText size={14} aria-hidden /> Abrir
                    </a>
                    <a
                      href={item.pdf}
                      download
                      className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-2 text-xs font-semibold text-navy transition hover:border-accent hover:text-accent"
                    >
                      <Download size={14} aria-hidden /> Baixar
                    </a>
                  </div>
                ) : (
                  <Link
                    href="/contato"
                    className="mx-auto mt-3 inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-2 text-xs font-semibold text-navy transition hover:border-accent hover:text-accent"
                  >
                    <FileText size={14} aria-hidden /> Solicitar catálogo
                  </Link>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="fabricantes" className="scroll-mt-28 bg-mist py-14">
        <div className="container-site">
          <div className="flex items-center gap-3">
            <Factory size={28} className="text-accent" aria-hidden />
            <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">Fabricantes</h2>
          </div>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate">
            Marcas líderes em seus segmentos, distribuídas pela MAGRAL para fabricantes (O.E.M.) e para o mercado de reposição.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {manufacturers.map((item) => (
              <article key={item.slug} id={item.slug} className="scroll-mt-28 rounded-xl border border-line bg-white p-6 shadow-card">
                <h3 className="text-xl font-semibold text-navy">{item.name}</h3>
                <p className="mt-3 text-sm leading-6 text-slate">{item.text}</p>
                {item.lines ? (
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {item.lines.map((line) => (
                      <li key={line} className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-navy">
                        {line}
                      </li>
                    ))}
                  </ul>
                ) : null}
                <div className="mt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">Produtos no site</p>
                  <ul className="mt-2 space-y-1">
                    {item.categories.map((category) => (
                      <li key={category.href}>
                        <Link href={category.href} className="text-sm font-medium text-navy underline-offset-4 hover:text-accent hover:underline">
                          {category.label} →
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Precisa de um catálogo específico?"
        text="Fale com a equipe técnica da MAGRAL e receba o material do fabricante para a sua aplicação."
        href="/contato"
        label="Fale com a MAGRAL"
      />
    </>
  );
}
