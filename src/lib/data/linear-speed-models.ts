import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Controle de velocidade linear". */
export const linearSpeedModelDetails: Record<string, ModelDetails> = {
  da: {
    intro: [
      "A série DA reúne controladores hidráulicos de velocidade linear desenvolvidos para aplicações que exigem movimentos controlados.",
      "Eles atuam nos dois sentidos, tração e compressão, e foram projetados para aplicações de altas cargas.",
    ],
    highlights: [
      { title: "Ação nos dois sentidos", text: "Controle de velocidade na tração e na compressão." },
      { title: "Para altas cargas", text: "Projetados para aplicações de maior esforço." },
      { title: "Movimento controlado", text: "Reduz choque e vibração causados pela operação sem controle." },
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Série DA",
        href: "/downloads/velocidade-linear-da.pdf",
        note: "PDF com dados técnicos e dimensões da série.",
      },
    ],
  },

  hydrocheck: {
    intro: [
      "A série Hydrocheck é formada por controladores hidráulicos de ação simples, com regulagem de velocidade e livres de manutenção.",
      "Eles são usados para controlar a velocidade de aproximação em dispositivos que precisam executar uma operação em um tempo pré-determinado, como furadeiras, centros de usinagem e articuladores.",
    ],
    highlights: [
      { title: "Hidráulicos", text: "Controle de velocidade sem reservatório externo de fluido." },
      { title: "Velocidade regulável", text: "Ajuste por botão para o tempo desejado." },
      { title: "Ação simples", text: "Controla o movimento em um sentido." },
      { title: "Livres de manutenção", text: "Operação confiável, sem necessidade de manutenção." },
    ],
    keyFacts: [
      { label: "Temperatura ambiente de operação", value: "5 °C a 49 °C" },
      { label: "Modelos compactos", value: "série Mini (3002), sob consulta" },
    ],
    optionsTitle: "Instalação — para uma vida útil maior",
    options: [
      "Alinhe o controlador diretamente na linha de movimento do objeto",
      "Não deixe a carga deslizar sobre a haste",
      "Mantenha a haste sempre livre de sujeira",
      "Respeite a faixa de temperatura ambiente de operação",
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Série Hydrocheck",
        href: "/downloads/velocidade-linear-hydrocheck-1.pdf",
        note: "PDF com dados técnicos, dimensões e instalação.",
      },
      {
        name: "Controle de avanço Peck Chek — furação profunda",
        href: "/downloads/velocidade-linear-hydrocheck-2.pdf",
        note: "PDF sobre o controle de avanço em furação por etapas (em inglês).",
      },
    ],
    cta: {
      title: "Precisa controlar a velocidade de aproximação?",
      text: "Informe o curso, a força e o tempo desejado. A equipe técnica indica o Hydrocheck adequado.",
    },
  },

  "ada-700": {
    intro: [
      "A série ADA 700 tem as mesmas características da ADA 500, com cursos maiores e maior capacidade de absorção de energia.",
      "São controladores de dupla ação, que regulam com suavidade e precisão a velocidade na tração e na compressão, com ajustes independentes para cada sentido.",
    ],
    highlights: [
      { title: "Dupla ação", text: "Controle de velocidade na tração e na compressão." },
      { title: "Regulagens independentes", text: "Ajuste separado para cada sentido do movimento." },
      { title: "Cursos longos", text: "Opções de 50 a 800 mm." },
      { title: "Alta absorção de energia", text: "Até 721.000 Nm/h." },
    ],
    keyFacts: [
      { label: "Curso", value: "50 a 800 mm" },
      { label: "Absorção de energia", value: "até 721.000 Nm/h" },
      { label: "Ação", value: "dupla (tração e compressão)" },
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Série ADA 700",
        href: "/downloads/velocidade-linear-ada-700.pdf",
        note: "PDF com dados técnicos, dimensões e acessórios.",
      },
    ],
  },

  "ada-500": {
    intro: [
      "Os controladores da série ADA 500 têm dupla ação e controlam com suavidade e precisão a velocidade na tração e na compressão.",
      "Cada sentido tem regulagem independente, e o ajuste pode ser feito a distância, com os acessórios da série. São usados principalmente no controle de velocidade de cilindros pneumáticos.",
    ],
    highlights: [
      { title: "Dupla ação", text: "Controle de velocidade na tração e na compressão." },
      { title: "Regulagens independentes", text: "Ajuste separado para cada sentido do movimento." },
      { title: "Operação a distância", text: "Ajuste remoto com os acessórios da série." },
      { title: "Para cilindros pneumáticos", text: "Uso principal da série." },
    ],
    keyFacts: [
      { label: "Curso", value: "50 a 250 mm" },
      { label: "Absorção de energia", value: "até 163.850 Nm/h" },
      { label: "Ação", value: "dupla (tração e compressão)" },
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Série ADA 500",
        href: "/downloads/velocidade-linear-ada-500.pdf",
        note: "PDF com dados técnicos, dimensões e acessórios.",
      },
    ],
  },
};
