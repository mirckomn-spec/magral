import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Separador de ar e tanque de expansão térmica". */
export const expansionTankModelDetails: Record<string, ModelDetails> = {
  "tanque-expansao-termica": {
    intro: [
      "Os tanques de expansão térmica compensam a variação de volume do sistema por meio do fluido acumulado na membrana interna, que fica sob pressão.",
      "São fabricados conforme a ASME VIII (U Stamped) e a marcação CE, com membrana intercambiável em EPDM.",
    ],
    keyFacts: [
      { label: "Membrana", value: "intercambiável, em EPDM" },
      { label: "Material do corpo", value: "aço carbono ou aço inox" },
      { label: "Normas", value: "ASME VIII, Div. I (U Stamped) e CE" },
    ],
    pdfs: [
      {
        name: "Catálogo — tanques de expansão térmica ASME",
        href: "/downloads/separador-tanque-expansao-termica.pdf",
        note: "Catálogo em português, com 5 páginas.",
      },
    ],
    cta: {
      title: "Precisa de um tanque de expansão térmica?",
      text: "Informe o volume do sistema, a pressão de trabalho e a temperatura. A equipe técnica indica o modelo.",
    },
  },

  "separadores-de-ar": {
    intro: [
      "Os separadores de ar retiram da água do sistema o ar que ela contém, por meio do fluxo interno.",
      "São fabricados conforme a ASME VIII (U Stamped) e a marcação CE.",
    ],
    keyFacts: [
      { label: "Linha ASW", value: "sem filtro" },
      { label: "Linha ASL", value: "com filtro em aço inox" },
      { label: "Normas", value: "ASME VIII, Div. I (U Stamped) e CE" },
    ],
    pdfs: [
      {
        name: "Catálogo — separadores de ar (linhas ASW e ASL)",
        href: "/downloads/separador-separadores-de-ar.pdf",
        note: "Catálogo em português, com 1 página.",
      },
    ],
    cta: {
      title: "Precisa de um separador de ar?",
      text: "Informe a vazão, a pressão de trabalho e se deseja a versão com filtro. A equipe técnica indica o modelo.",
    },
  },
};
