import type { Metadata } from "next";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Saiba quais dados pessoais a MAGRAL coleta, para que usa e quais são os seus direitos sobre eles.",
};

const topics = [
  {
    title: "Mídia",
    text: "Nosso site não permite o upload de mídia pelos visitantes. As mídias adicionadas às nossas postagens pelos autores são cuidadosamente revisadas e monitoradas.",
  },
  {
    title: "Formulário de contato",
    text: "Os dados coletados no formulário de contato são direcionados para a área comercial e de marketing, para a condução dos contatos solicitados pelos usuários e para o envio de boletins de notícias sobre nossa empresa.",
  },
  {
    title: "Cookies",
    text: "Não há uma área de usuários no site, por isso não utilizamos cookies para controle de sessão.",
  },
  {
    title: "Conteúdo de outros sites",
    text: "Artigos e notícias podem eventualmente apontar para conteúdo de sites externos. A forma como esses sites tratam os dados depende da política de privacidade de cada um.",
  },
  {
    title: "Compartilhamento de dados",
    text: "A MAGRAL não tem como prática a divulgação de informações que possam identificá-lo, salvo quando autorizado por você.",
  },
  {
    title: "Tempo de retenção dos dados",
    text: "Os dados coletados nos formulários e nas solicitações de contato são mantidos por tempo indeterminado.",
  },
  {
    title: "Direitos sobre os dados pessoais",
    text: "Você pode, a qualquer momento, solicitar uma cópia dos seus dados pessoais, fornecidos quando preencheu um formulário ou solicitou algum contato. Também pode pedir que eles sejam apagados quando desejar.",
  },
  {
    title: "Dados coletados",
    text: "Nós, da MAGRAL, garantimos a segurança dos seus dados e os usamos exclusivamente para contato direto com o usuário cadastrado. Por isso, solicitamos pela internet apenas os dados básicos para contato, como nome, e-mail, telefone, empresa e cargo.",
  },
];

export default function PrivacyPolicyPage() {
  return (
    <section className="bg-white py-14">
      <div className="container-site max-w-3xl">
        <Breadcrumb
          items={[
            { label: "Início", href: "/" },
            { label: "Empresa", href: "/empresa" },
            { label: "Política de Privacidade" },
          ]}
        />
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Empresa</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy md:text-5xl">Política de Privacidade</h1>
        <p className="mt-6 text-base leading-7 text-slate">
          A MAGRAL Equipamentos Hidráulicos e Pneumáticos Ltda. está presente no mercado brasileiro desde 2002, fornecendo soluções e produtos de alta tecnologia para o controle de movimentos e fluidos, e atende desde o fabricante original até o mercado de reposição.
        </p>

        <h2 className="mt-12 text-2xl font-semibold tracking-tight text-navy">Quais dados pessoais coletamos e para quê</h2>
        <ul className="mt-6 space-y-6">
          {topics.map((topic) => (
            <li key={topic.title} className="flex gap-4">
              <span aria-hidden className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-accent" />
              <div>
                <h3 className="text-lg font-semibold text-navy">{topic.title}</h3>
                <p className="mt-1 text-base leading-7 text-slate">{topic.text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-12">
          <Button href="/contato">Fale com a MAGRAL</Button>
        </div>
      </div>
    </section>
  );
}
