import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CTASection } from "@/components/ui/CTASection";
import { supportedEntities, sustainabilityHero, sustainabilityIntro } from "@/lib/data/sustainability";

export const metadata: Metadata = {
  title: "Sustentabilidade | Responsabilidade Social",
  description:
    "Conheça as ações, parcerias e projetos sociais e ambientais da MAGRAL e as entidades que apoiamos: AACD, GRAACC, Fundação Abrinq, Legião Mirim e NACAC.",
};

export default function SustainabilityPage() {
  const [welcome, ...rest] = sustainabilityIntro;

  return (
    <>
      <section className="bg-white py-12">
        <div className="container-site">
          <Breadcrumb
            items={[
              { label: "Início", href: "/" },
              { label: "Empresa", href: "/empresa" },
              { label: "Sustentabilidade" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Empresa</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy md:text-5xl">
            Sustentabilidade <span className="font-normal text-line">|</span> Responsabilidade Social
          </h1>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_440px]">
            <div className="space-y-4 text-base leading-7 text-slate">
              <p className="text-lg font-medium text-navy">{welcome}</p>
              {rest.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <div className="pt-2">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-accent">Entidades que apoiamos</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {supportedEntities.map((entity) => (
                    <li key={entity.slug}>
                      <a
                        href={`#${entity.slug}`}
                        className="inline-flex rounded-full border border-line px-4 py-1.5 text-sm font-semibold text-navy transition hover:border-accent hover:text-accent"
                      >
                        {entity.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl shadow-card ring-1 ring-line">
              <Image
                src={sustainabilityHero.src}
                alt={sustainabilityHero.alt}
                width={sustainabilityHero.width}
                height={sustainabilityHero.height}
                className="h-auto w-full"
                sizes="(min-width: 1024px) 440px, 100vw"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-mist py-14" aria-labelledby="selos">
        <div className="container-site">
          <h2 id="selos" className="text-2xl font-semibold tracking-tight text-navy md:text-3xl">
            Selos e certificados
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-slate">
            Reconhecimentos e registros das entidades que a MAGRAL apoia. Clique na imagem para ampliar.
          </p>
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {supportedEntities.map((entity) => (
              <article
                key={entity.slug}
                id={entity.slug}
                className="scroll-mt-28 overflow-hidden rounded-xl bg-white shadow-card ring-1 ring-line"
              >
                <a href={entity.image.src} target="_blank" rel="noopener noreferrer" className="block bg-white">
                  <Image
                    src={entity.image.src}
                    alt={entity.image.alt}
                    width={entity.image.width}
                    height={entity.image.height}
                    className="h-auto w-full"
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                  />
                </a>
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-navy">{entity.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate">{entity.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Quer conhecer mais sobre a MAGRAL?"
        text="Fale com a nossa equipe e saiba como trabalhamos."
        href="/contato"
        label="Fale com a MAGRAL"
      />
    </>
  );
}
