import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Download, FileText } from "lucide-react";
import { catalogsPerPage, magralCatalogs } from "@/lib/data/magral-catalogs";

export const metadata: Metadata = {
  title: "Catálogos | MAGRAL",
  description: "Faça o download dos catálogos de produtos da MAGRAL e conheça o nosso portfólio.",
};

type Props = { searchParams: Promise<{ pagina?: string }> };

export default async function MagralCatalogsPage({ searchParams }: Props) {
  const { pagina } = await searchParams;
  const totalPages = Math.max(1, Math.ceil(magralCatalogs.length / catalogsPerPage));
  const requested = Number.parseInt(pagina ?? "1", 10);
  const page = Number.isFinite(requested) ? Math.min(Math.max(requested, 1), totalPages) : 1;
  const items = magralCatalogs.slice((page - 1) * catalogsPerPage, page * catalogsPerPage);
  const pageHref = (target: number) => (target === 1 ? "/catalogos/magral" : `/catalogos/magral?pagina=${target}`);

  return (
    <section className="bg-white py-14">
      <div className="container-site">
        <div className="flex items-center gap-3">
          <BookOpen size={34} className="text-navy" aria-hidden />
          <h1 className="text-3xl font-semibold tracking-tight text-navy md:text-4xl">
            CATÁLOGOS <span className="font-normal text-line">|</span> MAGRAL
          </h1>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-slate">
          Faça o download dos nossos catálogos de produtos e conheça o portfólio MAGRAL:
        </p>

        <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {items.map((item) => (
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
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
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
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  />
                </div>
              )}
              <h2 className="mt-4 text-sm font-semibold uppercase tracking-wide text-navy">{item.title}</h2>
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

        {totalPages > 1 ? (
          <nav aria-label="Paginação" className="mt-12 flex items-center justify-center gap-2 text-sm">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
              <Link
                key={number}
                href={pageHref(number)}
                aria-current={number === page ? "page" : undefined}
                className={`inline-flex h-9 min-w-9 items-center justify-center rounded px-3 font-semibold transition ${
                  number === page ? "bg-navy text-white" : "text-navy hover:bg-mist"
                }`}
              >
                {number}
              </Link>
            ))}
            {page < totalPages ? (
              <Link href={pageHref(page + 1)} className="ml-2 font-semibold uppercase tracking-wide text-navy hover:text-accent">
                Próxima →
              </Link>
            ) : null}
          </nav>
        ) : null}
      </div>
    </section>
  );
}
