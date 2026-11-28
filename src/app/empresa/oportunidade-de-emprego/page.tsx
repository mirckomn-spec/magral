import type { Metadata } from "next";
import { Gift, ListChecks, Mail, MapPin } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { jobOpenings } from "@/lib/data/jobs";

export const metadata: Metadata = {
  title: "Oportunidades de Emprego",
  description:
    "Faça parte da equipe MAGRAL. Veja as vagas abertas e envie seu currículo para participar dos nossos processos seletivos.",
};

export default function JobsPage() {
  return (
    <section className="bg-white py-14">
      <div className="container-site max-w-4xl">
        <Breadcrumb
          items={[
            { label: "Início", href: "/" },
            { label: "Empresa", href: "/empresa" },
            { label: "Oportunidade de Emprego" },
          ]}
        />
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Empresa</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy md:text-5xl">Oportunidades de Emprego</h1>
        <p className="mt-6 text-base leading-7 text-slate">
          <strong className="font-semibold text-navy">Faça parte da nossa equipe!</strong> Confira abaixo as oportunidades disponíveis e envie seu currículo para participar de nossos processos seletivos. Valorizamos um ambiente colaborativo, com respeito e excelência.
        </p>
        <p className="mt-4 rounded-xl border border-line border-l-4 border-l-accent bg-mist px-5 py-4 text-sm leading-6 text-slate">
          <strong className="font-semibold text-navy">Nota:</strong> conforme nossa política de LGPD, os currículos ficam armazenados enquanto as vagas estiverem em aberto. Os não selecionados são excluídos automaticamente do nosso banco de dados após o preenchimento da vaga.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight text-navy">Vagas disponíveis</h2>
        <div className="mt-6 space-y-6">
          {jobOpenings.map((job) => (
            <article key={job.slug} id={job.slug} className="scroll-mt-28 rounded-xl border border-line bg-white p-6 shadow-card md:p-8">
              <h3 className="text-2xl font-semibold text-navy">{job.title}</h3>
              <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-slate">
                <MapPin size={16} className="text-accent" aria-hidden />
                {job.location}
              </p>

              <div className="mt-6 grid gap-8 md:grid-cols-[1.6fr_1fr]">
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    <ListChecks size={16} aria-hidden /> Atividades
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-slate">
                    {job.activities.map((activity) => (
                      <li key={activity} className="flex gap-3">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {activity}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
                    <Gift size={16} aria-hidden /> Benefícios
                  </h4>
                  <ul className="mt-3 space-y-2 text-sm leading-6 text-slate">
                    {job.benefits.map((benefit) => (
                      <li key={benefit} className="flex gap-3">
                        <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {benefit}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-5">
                <a
                  href={`mailto:${job.email}?subject=${encodeURIComponent(`Vaga: ${job.title}`)}`}
                  className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-3 text-[13px] font-semibold uppercase tracking-[0.08em] text-white transition hover:bg-accent-dark"
                >
                  <Mail size={16} aria-hidden /> Enviar currículo
                </a>
                <p className="text-sm text-slate">
                  E-mail de contato:{" "}
                  <a href={`mailto:${job.email}`} className="font-medium text-navy underline-offset-4 hover:text-accent hover:underline">
                    {job.email}
                  </a>
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
