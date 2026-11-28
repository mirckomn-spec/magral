import type { Metadata } from "next";
import Image from "next/image";
import { Users } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Quem somos",
  description:
    "A MAGRAL atua há mais de 25 anos no mercado brasileiro com produtos de alta tecnologia para fabricantes (O.E.M.) e para reposição, divididos nas divisões Motion Control e Fluid Control.",
};

const divisions = [
  {
    name: "Divisão Motion Control",
    logo: "/logoMotion.png",
    logoWidth: 223,
    logoHeight: 75,
    color: "#A3161F",
    text: "Dispositivos e peças destinados às áreas de automação em geral.",
  },
  {
    name: "Divisão Fluid Control",
    logo: "/logoFluid.png",
    logoWidth: 163,
    logoHeight: 75,
    color: "#0B6B3A",
    text: "Equipamentos e peças destinados a aplicações hidráulicas e pneumáticas para baixas e altas pressões.",
  },
];

const photos = [
  { src: "/empresa/equipe-01.jpg", alt: "Técnico da MAGRAL montando um sistema com válvulas e tubulações", width: 339, height: 239 },
  { src: "/empresa/equipe-02.jpg", alt: "Técnico da MAGRAL trabalhando em uma bancada de montagem", width: 339, height: 239 },
  { src: "/empresa/equipe-03.jpg", alt: "Técnico da MAGRAL organizando componentes em um suporte", width: 338, height: 238 },
];

export default function CompanyPage() {
  return (
    <>
      <section className="bg-white py-14">
        <div className="container-site">
          <Breadcrumb items={[{ label: "Início", href: "/" }, { label: "Empresa", href: "/empresa" }, { label: "Quem somos" }]} />
          <div className="flex items-center gap-3">
            <Users size={34} className="text-accent" aria-hidden />
            <h1 className="text-4xl font-semibold tracking-tight text-navy md:text-5xl">Quem Somos</h1>
          </div>

          <div className="mt-8 grid items-start gap-10 lg:grid-cols-[1fr_340px]">
            <div className="space-y-5 text-base leading-7 text-slate">
              <p>
                A MAGRAL Equipamentos Hidráulicos e Pneumáticos atua há mais de 25 anos no mercado brasileiro. Trabalhamos com produtos de alta tecnologia, fabricados por empresas líderes mundiais em seus segmentos, que desenvolvem continuamente novos equipamentos e modelos para atender às necessidades industriais, tanto dos fabricantes (O.E.M.) quanto do mercado de reposição.
              </p>
              <p>
                Nossa equipe técnica está apta a indicar, projetar, desenvolver e realizar ajustes e manutenções, de forma a atender às exigências dos clientes. Também contamos com todo o apoio e o suporte das engenharias dos fabricantes que distribuímos. Para aprimorar nosso serviço e atendimento, os produtos estão segmentados nas duas divisões abaixo:
              </p>
            </div>

            <aside className="rounded-xl border border-line border-l-4 border-l-accent bg-white p-8 shadow-card">
              <p className="text-5xl font-semibold tracking-tight text-accent">+25</p>
              <p className="mt-1 text-lg font-semibold text-navy">anos de mercado</p>
              <p className="mt-4 text-sm leading-6 text-slate">
                Atendimento a fabricantes (O.E.M.) e ao mercado de reposição, com o suporte das engenharias dos fabricantes que distribuímos.
              </p>
            </aside>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {divisions.map((division) => (
              <div
                key={division.name}
                className="flex items-center gap-6 rounded-xl border border-line bg-white p-6 shadow-card sm:p-8"
                style={{ borderTop: `4px solid ${division.color}` }}
              >
                <span
                  role="img"
                  aria-label={division.name}
                  className="block h-14 shrink-0 sm:h-16"
                  style={{
                    aspectRatio: `${division.logoWidth} / ${division.logoHeight}`,
                    backgroundColor: division.color,
                    WebkitMaskImage: `url(${division.logo})`,
                    maskImage: `url(${division.logo})`,
                    WebkitMaskRepeat: "no-repeat",
                    maskRepeat: "no-repeat",
                    WebkitMaskSize: "contain",
                    maskSize: "contain",
                    WebkitMaskPosition: "center",
                    maskPosition: "center",
                  }}
                />
                <span aria-hidden className="h-14 w-px shrink-0 bg-line" />
                <p className="text-sm leading-6 text-slate">{division.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-mist py-14" aria-label="Fotos da equipe">
        <div className="container-site">
          <div className="grid gap-6 sm:grid-cols-3">
            {photos.map((photo) => (
              <div key={photo.src} className="overflow-hidden rounded-sm bg-white p-2 shadow-card ring-1 ring-line">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  className="h-auto w-full"
                  sizes="(min-width: 640px) 33vw, 100vw"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container-site max-w-3xl">
          <div id="certificacoes" className="scroll-mt-28 rounded-xl border border-line p-6">
            <h2 className="text-2xl font-semibold text-navy">Certificações</h2>
            <p className="mt-3 text-sm leading-7 text-slate">
              Processos alinhados a ISO 9001:2015 e atendimento a requisitos de clientes industriais, incluindo CRC Petrobras.
            </p>
          </div>
          <div className="mt-8">
            <Button href="/contato">Fale com a MAGRAL</Button>
          </div>
        </div>
      </section>
    </>
  );
}
