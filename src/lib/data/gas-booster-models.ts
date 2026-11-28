import type { ModelDetails } from "./categories";

const catalogGb = {
  name: "Catálogo — reforçadores de pressão de gás séries GB e GBD",
  href: "/downloads/booster-gas-gb-gbd.pdf",
  note: "PDF em espanhol, com 28 páginas: modelos, relações, curvas de desempenho, dimensões e sistemas.",
};

/** Conteúdo das páginas de modelo da categoria "Booster para gás". */
export const gasBoosterModelDetails: Record<string, ModelDetails> = {
  gbt: {
    intro: [
      "A série GBT reúne amplificadores de gás de dupla ação e dois estágios, disponíveis em três combinações de relação: 15/30, 15/75 e 30/75.",
      "Essas unidades são indicadas quando a pressão de suprimento e as pressões de operação desejadas passam da capacidade dos amplificadores de ação simples. O usuário pode especificar uma única unidade de dupla ação, em vez de usar dois amplificadores de ação simples.",
    ],
    keyFacts: [
      { label: "Ação", value: "dupla, em dois estágios" },
      { label: "Combinações de relação", value: "15/30, 15/75 e 30/75" },
    ],
    optionsTitle: "Aplicações típicas",
    options: [
      "Corte a laser",
      "Detecção de vazamento",
      "Teste de pressão de reservatórios",
      "Recuperação de gás de baixa pressão",
      "Carga de frascos de nitrogênio",
      "Moldagem por injeção assistida a gás",
      "Armazenamento de gás para rampas infláveis de evacuação de aeronaves",
      "Carga de acumuladores de nitrogênio",
      "Transferência de SF6 para supressão de arco",
      "Transferência de SF6 para isolamento de disjuntores",
      "Aumento da pressão de geradores de nitrogênio",
    ],
    pdfs: [
      {
        name: "Catálogo — boosters de gás e sistemas operados a ar",
        href: "/downloads/booster-gas-gbt.pdf",
        note: "PDF em inglês, com 28 páginas: linha completa de boosters, curvas de desempenho e planilha de dados para dimensionamento.",
      },
    ],
    cta: {
      title: "Precisa de um booster de gás GBT?",
      text: "Informe o gás, a pressão de suprimento, a pressão de saída desejada e a vazão. A equipe técnica indica a combinação de relação.",
    },
  },

  gbd: {
    intro: [
      "A série GBD, de dupla ação, está disponível em três relações: 15:1, 30:1 e 75:1. Alcança pressões de até 17.500 psi (1.200 bar) e mantém vazões maiores que as da série GB.",
      "Foi desenvolvida primeiro para aproveitar gases engarrafados, aspirando o gás do cilindro depois que a pressão cai abaixo da exigida pela operação.",
    ],
    keyFacts: [
      { label: "Ação", value: "dupla" },
      { label: "Relações", value: "15:1, 30:1 e 75:1" },
      { label: "Pressão máxima", value: "até 17.500 psi (1.200 bar)" },
      { label: "Vazão", value: "maior que a da série GB" },
    ],
    pdfs: [catalogGb],
    cta: {
      title: "Precisa de um booster de gás GBD?",
      text: "Informe o gás, a pressão de suprimento, a pressão de saída desejada e a vazão. A equipe técnica indica a relação.",
    },
  },

  gb: {
    intro: [
      "A série GB, de ação simples, está disponível em três relações: 15:1, 30:1 e 75:1. Amplifica de forma econômica gases acima de 10.000 psi (690 bar).",
      "Foi projetada para aplicações em que a vazão e o tempo de bombeamento não são críticos.",
    ],
    keyFacts: [
      { label: "Ação", value: "simples" },
      { label: "Relações", value: "15:1, 30:1 e 75:1" },
      { label: "Pressão", value: "gases acima de 10.000 psi (690 bar)" },
      { label: "Uso típico", value: "vazão e tempo de bombeamento não críticos" },
    ],
    pdfs: [catalogGb],
    cta: {
      title: "Precisa de um booster de gás GB?",
      text: "Informe o gás, a pressão de suprimento, a pressão de saída desejada e a vazão. A equipe técnica indica a relação.",
    },
  },
};
