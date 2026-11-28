import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CTASection } from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "Associações e Entidades",
  description:
    "Organizações das quais a MAGRAL faz parte: CIESP, FIESP, CREA-SP, Associação Comercial de São Paulo, Associação Comercial de Santos e ABIMAQ.",
};

const entities = [
  { slug: "ciesp", name: "CIESP", file: "ciesp", href: "https://regional.ciesp.com.br/distritalleste/" },
  { slug: "fiesp", name: "FIESP", file: "fiesp", href: "https://www.fiesp.com.br/" },
  { slug: "crea-sp", name: "CREA-SP — Conselho Regional de Engenharia e Agronomia de São Paulo", file: "crea-sp", href: "https://www.creasp.org.br/" },
  { slug: "acsp", name: "Associação Comercial de São Paulo", file: "associacao-comercial-sp", href: "https://acsp.com.br/lp-associativismo" },
  { slug: "acs", name: "Associação Comercial de Santos", file: "associacao-comercial-santos", href: "https://acs.org.br/" },
  { slug: "abimaq", name: "ABIMAQ — Associação Brasileira da Indústria de Máquinas e Equipamentos", file: "abimaq", href: "https://abimaq.org.br/a-abimaq" },
];

export default function AssociationsPage() {
  return (
    <>
      <section className="bg-white py-14">
        <div className="container-site">
          <Breadcrumb
            items={[
              { label: "Início", href: "/" },
              { label: "Empresa", href: "/empresa" },
              { label: "Associações e Entidades" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Empresa</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy md:text-5xl">Associações e Entidades</h1>
          <p className="mt-6 max-w-3xl text-lg font-medium text-navy">
            Temos orgulho de fazer parte de organizações que compartilham nossos valores e nossa visão de futuro.
          </p>
          <p className="mt-3 max-w-3xl text-base leading-7 text-slate">
            Cada uma representa uma aliança estratégica que nos mantém na vanguarda do nosso setor, permitindo-nos oferecer soluções de ponta e serviços excepcionais aos nossos clientes.
          </p>

          <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {entities.map((entity) => (
              <li key={entity.slug} className="flex justify-center">
                <a
                  href={entity.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={entity.name}
                  className="block max-w-[332px] transition hover:opacity-80"
                >
                  <Image
                    src={`/associacoes/${entity.file}.png`}
                    alt={entity.name}
                    width={332}
                    height={136}
                    className="h-auto w-full"
                    sizes="(min-width: 1024px) 332px, (min-width: 640px) 45vw, 90vw"
                  />
                </a>
              </li>
            ))}
          </ul>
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
