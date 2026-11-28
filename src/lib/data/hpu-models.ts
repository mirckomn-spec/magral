import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Unidade de potência hidráulica". */
export const hpuModelDetails: Record<string, ModelDetails> = {
  "paineis-de-teste": {
    intro: [
      "Os painéis de teste MAGRAL servem aos mais diversos testes hidráulicos, como acionamentos, controle de poços e assinatura de válvulas, entre outros.",
      "Há configurações de até 100.000 psi, com sistemas de aquisição de dados, acionamento remoto e controles automatizados.",
      "Os sistemas de controle hidráulico offshore costumam exigir um test stand, equipamento auxiliar usado em testes e flushing. A bancada de teste permite conectar com facilidade e operar com segurança o equipamento testado.",
      "A MAGRAL é especialista em projetar bancadas de teste de vários tipos: painéis de interface simples, bancadas com gabinetes de controle e também estruturas autônomas e certificadas, com ninhos para os equipamentos testados.",
    ],
    keyFacts: [
      { label: "Pressão", value: "configurações de até 100.000 psi" },
      { label: "Recursos", value: "aquisição de dados, acionamento remoto e controles automatizados" },
    ],
    optionsTitle: "Usos",
    options: ["Testes de acionamentos", "Controle de poços", "Assinatura de válvulas", "Testes e flushing em sistemas offshore (test stand)"],
    cta: {
      title: "Precisa de um painel de teste?",
      text: "Informe o equipamento a testar, as pressões e os recursos desejados. A equipe técnica projeta o painel.",
    },
  },

  "unidades-moveis": {
    intro: [
      "As unidades móveis de potência foram desenvolvidas para facilitar o transporte da unidade até o local onde os testes são feitos. Elas são acionadas por ar comprimido.",
      "Basicamente, são formadas por uma bomba hidropneumática, um conjunto de preparação de ar para o acionamento, uma estrutura metálica leve, compacta e portátil, instrumentos de monitoramento de pressão (como manômetros e transmissor de pressão) e itens de controle e segurança (como válvulas agulha, esfera e alívio).",
    ],
    optionsTitle: "Composição",
    options: [
      "Bomba hidropneumática",
      "Conjunto de preparação de ar para o acionamento",
      "Estrutura metálica leve, compacta e portátil",
      "Manômetros e transmissor de pressão",
      "Válvulas agulha, esfera e alívio",
    ],
    keyFacts: [{ label: "Acionamento", value: "ar comprimido" }],
    cta: {
      title: "Precisa de uma unidade móvel de potência?",
      text: "Informe a pressão de trabalho, o fluido e o local de uso. A equipe técnica indica a unidade.",
    },
  },

  "teste-mangueira": {
    intro: [
      "Os equipamentos para testes em mangueiras, projetados e fabricados pela MAGRAL, fazem testes hidrostáticos, de expansão volumétrica e de ciclagem em tubos flexíveis de vários diâmetros e materiais.",
      "São montados com bombas hidropneumáticas para pressurizar até 75.000 psi e com bombas alternativas para encher com mais agilidade corpos de prova de grande diâmetro. Trabalham com vários fluidos de teste, como óleo e água.",
      "Atendem aos requisitos de segurança das normas regulamentadoras aplicáveis, como a NR-12.",
    ],
    keyFacts: [
      { label: "Pressurização", value: "até 75.000 psi" },
      { label: "Testes", value: "hidrostático, expansão volumétrica e ciclagem" },
      { label: "Fluidos de teste", value: "óleo e água" },
      { label: "Segurança", value: "conforme a NR-12" },
    ],
    pdfs: [
      {
        name: "Catálogo — unidade de potência hidráulica para testes hidrostáticos de mangueiras (modelo clássico)",
        href: "/downloads/hpu-teste-mangueira.pdf",
        note: "PDF em português, com 2 páginas: vistas frontal e traseira, painel de comando, tanque de prova, cuba em inox, visor antiestilhaço e bomba hidropneumática.",
      },
    ],
    cta: {
      title: "Precisa de um equipamento para teste de mangueiras?",
      text: "Informe os diâmetros, as pressões de teste e o fluido. A equipe técnica indica a unidade.",
    },
  },
};
