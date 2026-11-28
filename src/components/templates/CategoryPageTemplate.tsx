import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, Download, FileText } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import { CTASection } from "@/components/ui/CTASection";
import { getDivisionByCategory } from "@/lib/data/products";
import type { CategoryPage } from "@/lib/data/categories";

export function CategoryPageTemplate({ page }: { page: CategoryPage }) {
  const division = getDivisionByCategory(page.category);
  const hasApplications = Boolean(
    page.applications && page.applications.length > 0,
  );

  return (
    <article className="bg-white">
      <div className="container-site py-12">
        <Breadcrumb
          items={[
            { label: "Início", href: "/" },
            { label: "Produtos", href: "/produtos" },
            { label: division?.catalogTitle ?? "Catálogo", href: "/produtos" },
            { label: page.title },
          ]}
        />

        <header className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">
              {division?.catalogTitle}
            </p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy md:text-5xl">
              {page.title}
            </h1>
            <div className="mt-5 space-y-4 text-base leading-7 text-slate">
              {page.intro.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button href="/contato">Solicitar cotação</Button>
              <Button href="#modelos" variant="outline">
                Ver modelos
              </Button>
            </div>
          </div>
          <div className="relative min-h-[320px] overflow-hidden rounded-2xl border border-line bg-white">
            <Image
              src={page.image}
              alt={page.title}
              fill
              className="object-contain p-6"
              sizes="(max-width: 1024px) 100vw, 40vw"
              priority
            />
          </div>
        </header>

        {page.advantages && page.advantages.length > 0 ? (
          <section className="mt-16">
            <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">
              {page.advantagesTitle}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {page.advantages.map((item, index) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-line p-5 shadow-card"
                >
                  <span className="text-sm font-semibold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 font-semibold text-navy">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate">
                    {item.text}
                  </p>
                </article>
              ))}
            </div>
          </section>
        ) : null}

        {page.sections?.map((section) => (
          <section key={section.title} className="mt-16">
            <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">{section.title}</h2>
            {section.intro ? (
              <p className="mt-4 max-w-3xl text-sm leading-6 text-slate">{section.intro}</p>
            ) : null}
            <ul className="mt-6 grid gap-x-8 gap-y-3 md:grid-cols-2">
              {section.items.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm leading-6 text-slate">
                  <CheckCircle2 size={16} className="mt-1 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}

        {hasApplications || page.sizing ? (
          <section
            className={`mt-16 grid gap-10 ${hasApplications && page.sizing ? "lg:grid-cols-2" : ""}`}
          >
            {hasApplications ? (
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">
                  {page.applicationsTitle ?? "Aplicações"}
                </h2>
                {page.applicationsIntro ? (
                  <p className="mt-4 max-w-3xl text-sm leading-6 text-slate">
                    {page.applicationsIntro}
                  </p>
                ) : null}
                <ul className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                  {page.applications?.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-slate"
                    >
                      <CheckCircle2
                        size={16}
                        className="mt-0.5 shrink-0 text-accent"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
            {page.sizing ? (
              <div>
                <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">
                  Dimensionamento
                </h2>
                <p className="mt-4 max-w-3xl text-sm leading-6 text-slate">
                  {page.sizing.intro}
                </p>
                <ol className="mt-5 space-y-3">
                  {page.sizing.steps.map((step) => (
                    <li key={step.title} className="rounded-lg bg-mist p-4">
                      <p className="text-sm font-semibold text-navy">
                        {step.title}
                      </p>
                      <p className="mt-1 text-sm leading-6 text-slate">
                        {step.text}
                      </p>
                    </li>
                  ))}
                </ol>
                {page.sizing.note ? (
                  <p className="mt-4 text-sm leading-6 text-slate">
                    {page.sizing.note}
                  </p>
                ) : null}
                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <Button href="/contato" variant="outline">
                    Pedir apoio no dimensionamento
                  </Button>
                  {page.sizing.links?.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-white px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-navy transition duration-200 hover:border-accent hover:text-accent"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </section>
        ) : null}

        {page.video ? (
          <section className="mt-16">
            <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">
              Vídeo
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-slate">
              {page.video.text}
            </p>
            <div className="mt-6 aspect-video max-w-4xl overflow-hidden rounded-2xl border border-line bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${page.video.id}`}
                title={page.video.title}
                className="h-full w-full"
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </section>
        ) : null}

        {page.pdfs && page.pdfs.length > 0 ? (
          <section id="catalogo" className="mt-16 scroll-mt-28">
            <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">
              {page.pdfs.length > 1 ? "Catálogos técnicos" : "Catálogo técnico"}
            </h2>
            <div className="mt-6 space-y-4">
              {page.pdfs.map((item) => (
                <div
                  key={item.href}
                  className="flex flex-col gap-4 rounded-xl border border-line bg-mist p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-start gap-3">
                    <FileText size={28} className="mt-0.5 shrink-0 text-accent" />
                    <div>
                      <p className="font-semibold text-navy">{item.name}</p>
                      {item.note ? (
                        <p className="mt-1 text-sm text-slate">{item.note}</p>
                      ) : null}
                    </div>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-md border border-line bg-white px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-navy transition hover:border-accent hover:text-accent"
                    >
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
            <div className="mt-6 hidden h-[560px] overflow-hidden rounded-xl border border-line md:block">
              <iframe
                src={`${page.pdfs[0].href}#view=FitH`}
                title={page.pdfs[0].name}
                className="h-full w-full"
                loading="lazy"
              />
            </div>
          </section>
        ) : null}

        <section id="modelos" className="mt-16 scroll-mt-28">
          <h2 className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">
            {page.modelsTitle}
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate">
            {page.modelsText ??
              "Selecione a série conforme a energia, o curso e o ambiente da aplicação. Se tiver dúvida, nossa equipe técnica ajuda na escolha."}
          </p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {page.models.map((model) => (
              <article
                key={model.name}
                className="flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative h-44 bg-white">
                  <Image
                    src={model.image}
                    alt={model.name}
                    fill
                    className="object-contain p-3"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between gap-3 border-t border-line p-4">
                  <h3 className="text-sm font-semibold text-navy">
                    {model.name}
                  </h3>
                  {model.externalHref ? (
                    <a
                      href={model.externalHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold uppercase tracking-[0.12em] text-accent hover:underline"
                    >
                      Ver no site do fabricante →
                    </a>
                  ) : model.slug && model.details ? (
                    <Link
                      href={`/produtos/categoria/${page.slug}/${model.slug}`}
                      className="text-xs font-semibold uppercase tracking-[0.12em] text-accent hover:underline"
                    >
                      {model.details.pdfs && model.details.pdfs.length > 0
                        ? "Ver detalhes e PDF →"
                        : "Ver detalhes →"}
                    </Link>
                  ) : (
                    <Link
                      href="/contato"
                      className="text-xs font-semibold uppercase tracking-[0.12em] text-accent hover:underline"
                    >
                      Solicitar cotação
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

      </div>

      <CTASection
        title={page.cta?.title ?? "Precisa dimensionar seu amortecedor?"}
        text={
          page.cta?.text ??
          "Envie peso, velocidade, ciclos e curso. A equipe técnica indica o modelo mais adequado."
        }
        href="/contato"
        label="Falar com especialista"
      />
    </article>
  );
}
