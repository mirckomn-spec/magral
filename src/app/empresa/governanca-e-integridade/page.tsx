import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CTASection } from "@/components/ui/CTASection";

export const metadata: Metadata = {
  title: "Governança & Integridade",
  description:
    "A MAGRAL conduz suas atividades com ética, integridade, transparência e responsabilidade corporativa, alinhada às boas práticas de governança.",
};

const guidelines = [
  "Conformidade legal e regulatória",
  "Integridade nas relações comerciais",
  "Prevenção a conflitos de interesse, fraude e corrupção",
  "Gestão responsável de riscos operacionais e financeiros",
];

export default function GovernancePage() {
  return (
    <>
      <section className="bg-white py-14">
        <div className="container-site max-w-3xl">
          <Breadcrumb
            items={[
              { label: "Início", href: "/" },
              { label: "Empresa", href: "/empresa" },
              { label: "Governança & Integridade" },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Empresa</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy md:text-5xl">Governança &amp; Integridade</h1>

          <div className="mt-8 space-y-5 text-base leading-7 text-slate">
            <p>
              A MAGRAL conduz suas atividades com base em princípios sólidos de ética, integridade, transparência e responsabilidade corporativa, alinhados às boas práticas de governança corporativa.
            </p>
            <p>
              Internamente, mantemos políticas formais de integridade, incluindo Código de Ética e Conduta e Política Anticorrupção, aplicáveis a colaboradores, administradores, fornecedores, prestadores de serviços e parceiros de negócios.
            </p>
            <p>Essas diretrizes orientam nossa atuação diária, reforçando:</p>
          </div>

          <ul className="mt-5 space-y-3">
            {guidelines.map((item) => (
              <li key={item} className="flex items-start gap-3 text-base leading-7 text-navy">
                <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                  <Check size={14} strokeWidth={3} aria-hidden />
                </span>
                {item}
              </li>
            ))}
          </ul>

          <p className="mt-5 text-base leading-7 text-slate">
            Essas práticas sustentam relações de confiança com clientes, parceiros, fornecedores, colaboradores e demais partes interessadas.
          </p>

          <div className="mt-10 rounded-xl border border-line border-l-4 border-l-accent bg-white p-6 shadow-card">
            <h2 className="text-xl font-semibold text-navy">Avaliação independente de saúde financeira</h2>
            <div className="mt-3 space-y-4 text-base leading-7 text-slate">
              <p>
                Como parte desse compromisso com governança e transparência, a MAGRAL recebeu uma avaliação positiva de saúde financeira, realizada pela RapidRatings, empresa internacional especializada em análise quantitativa de risco corporativo.
              </p>
              <p>
                Esse reconhecimento independente reforça a solidez financeira, a consistência operacional e a confiabilidade da MAGRAL em relações comerciais de longo prazo.
              </p>
            </div>
          </div>

          <h2 className="mt-10 text-xl font-semibold text-navy">Governança aplicada ao dia a dia</h2>
          <div className="mt-3 space-y-4 text-base leading-7 text-slate">
            <p>
              Acreditamos que governança vai além de normas formais — ela se reflete na forma como conduzimos nossos negócios diariamente.
            </p>
            <p>
              Seguimos focados em entregar soluções confiáveis para o controle de movimentos e fluidos, com base técnica, ética empresarial e solidez organizacional.
            </p>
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
