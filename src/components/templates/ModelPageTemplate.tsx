import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Download, ExternalLink, FileText } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/ui/CTASection";
import type { CategoryModel, CategoryPage } from "@/lib/data/categories";

const outlineLink =
  "inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-navy transition duration-200 hover:border-accent hover:text-accent";

export function ModelPageTemplate({ page, model }: { page: CategoryPage; model: CategoryModel }) {
  const details = model.details;
  if (!details) return null;

  const pdfs = details.pdfs ?? [];
  const highlights = details.highlights ?? [];
  const keyFacts = details.keyFacts ?? [];
  const options = details.options ?? [];
  const hasSideBySide = keyFacts.length > 0 && options.length > 0;

  return (
    <article className="bg-white">
      <div className="container-site py-12">
        <Breadcrumb
          items={[
            { label: "Início", href: "/" },
            { label: "Produtos", href: "/produtos" },
            { label: page.title, href: `/produtos/categoria/${page.slug}` },
            { label: model.name },
          ]}
        />

        <header className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">{page.title}</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy md:text-5xl">{model.name}</h1>
            <div className="mt-5 space-y-4 text-base leading-7 text-slate">
              {details.intro.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href="/contato">Solicitar cotação</Button>
              {pdfs.length > 0 ? (
                <a href="#catalogo" className={outlineLink}>
                  <Download size={16} />
                  {pdfs.length > 1 ? "Ver catálogos PDF" : "Ver catálogo PDF"}
                </a>
              ) : null}
            </div>
          </div>
          <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-line bg-white">
            <Image
              src={model.image}
              alt={model.name}
              fill
              className="object-contain p-6"
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
          </div>
        </header>

        {details.why ? (
          <section className="mt-16 rounded-2xl bg-mist p-6 md:p-8">
            <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">{details.why.title}</h2>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {details.why.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-6 text-slate">
                  <CheckCircle2 size={16} className="mt-1 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        {highlights.length > 0 ? (
          <section className="mt-16">
            <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">Características e benefícios</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {highlights.map((item) => (
                <article key={item.title} className="rounded-xl border border-line p-5 shadow-card">
                  <h3 className="font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate">{item.text}</p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {keyFacts.length > 0 || options.length > 0 ? (
          <section className={`mt-16 grid gap-10 ${hasSideBySide ? "lg:grid-cols-2" : ""}`}>
            {keyFacts.length > 0 ? (
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">Dados em resumo</h2>
                <dl className="mt-6">
                  {keyFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="grid gap-1 border-b border-line py-3 text-sm sm:grid-cols-2 sm:gap-4"
                    >
                      <dt className="font-medium text-navy">{fact.label}</dt>
                      <dd className="text-slate">{fact.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : null}
            {options.length > 0 ? (
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">
                  {details.optionsTitle ?? "Opções e aplicações"}
                </h2>
                <ul className="mt-6 space-y-3">
                  {options.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm leading-6 text-slate">
                      <CheckCircle2 size={16} className="mt-1 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </section>
        ) : null}

        {details.links && details.links.length > 0 ? (
          <section className="mt-16">
            <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">
              {details.links.length > 1 ? "Catálogos online do fabricante" : "Catálogo online do fabricante"}
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {details.links.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 rounded-xl border border-line p-5 shadow-card transition hover:border-accent"
                >
                  <ExternalLink size={20} className="mt-0.5 shrink-0 text-accent" />
                  <span>
                    <span className="block font-semibold text-navy">{item.label}</span>
                    {item.note ? <span className="mt-1 block text-sm text-slate">{item.note}</span> : null}
                    <span className="mt-1 block text-sm font-medium text-accent">Abrir no site do fabricante →</span>
                  </span>
                </a>
              ))}
            </div>
          </section>
        ) : null}

        {details.video ? (
          <section className="mt-16">
            <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">Vídeo</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate">{details.video.text}</p>
            <div className="mt-6 aspect-video max-w-4xl overflow-hidden rounded-2xl border border-line bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${details.video.id}`}
                title={details.video.title}
                className="h-full w-full"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </section>
        ) : null}

        {details.specImages && details.specImages.length > 0 ? (
          <section id="ficha-tecnica" className="mt-16 scroll-mt-28">
            <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">Ficha técnica</h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate">
              Componentes e dados técnicos do modelo. Clique na imagem para abrir em tamanho original.
            </p>
            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {details.specImages.map((item) => (
                <a
                  key={item.src}
                  href={item.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block max-w-xl overflow-hidden rounded-xl border border-line bg-white shadow-card transition hover:border-accent"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    className="h-auto w-full"
                    sizes="(max-width: 768px) 100vw, 576px"
                  />
                </a>
              ))}
            </div>
          </section>
        ) : null}

        {pdfs.length > 0 ? (
          <section id="catalogo" className="mt-16 scroll-mt-28">
            <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">
              {pdfs.length > 1 ? "Catálogos técnicos" : "Catálogo técnico"}
            </h2>
            <div className="mt-6 space-y-4">
              {pdfs.map((item) => (
                <div
                  key={item.href}
                  className="flex flex-col gap-4 rounded-xl border border-line bg-mist p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <FileText size={28} className="mt-0.5 shrink-0 text-accent" />
                    <div>
                      <p className="font-semibold text-navy">{item.name}</p>
                      {item.note ? <p className="mt-1 text-sm text-slate">{item.note}</p> : null}
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className={outlineLink}>
                      Abrir
                    </a>
                    <a
                      href={item.href}
                      download
                      className="inline-flex items-center justify-center gap-2 rounded-md bg-accent px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-accent-dark"
                    >
                      <Download size={16} />
                      Baixar PDF
                    </a>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 hidden h-[720px] overflow-hidden rounded-xl border border-line md:block">
              <iframe
                src={`${pdfs[0].href}#view=FitH`}
                title={pdfs[0].name}
                className="h-full w-full"
                loading="lazy"
              />
            </div>
          </section>
        ) : null}

        <p className="mt-12 text-sm">
          <Link href={`/produtos/categoria/${page.slug}#modelos`} className="font-semibold text-accent hover:underline">
            ← Voltar para todas as séries
          </Link>
        </p>
      </div>

      <CTASection
        title={details.cta?.title ?? "Precisa de ajuda para escolher o modelo?"}
        text={
          details.cta?.text ??
          "Envie as condições da aplicação (carga, velocidade, ciclos e ambiente). A equipe técnica indica o modelo e as opções adequadas."
        }
        href="/contato"
        label="Falar com especialista"
      />
    </article>
  );
}
