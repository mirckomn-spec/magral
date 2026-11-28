import type { ModelDetails } from "./categories";

const dir = "/categorias/fluid/bombas-manuais-eletricas";

function sheet(slug: string, label: string) {
  return [{ src: `${dir}/ficha-${slug}.jpg`, alt: `Ficha técnica da bomba ${label}`, width: 700, height: 934 }];
}

const hose = "Mangueira de alta pressão de 1/4\" x 2 m, com fêmea giratória e niple de 1/4\" NPT em cada ponta";
const gauge = "Manômetro glicerinado em caixa de inox, com escala dupla";
const valves = [
  "Válvula de sucção",
  "Válvula intermediária",
  "Válvula de segurança (regulagem de pressão)",
  "Válvula de retenção (válvula de recalque)",
  "Válvula de alívio de pressão (registro de alívio)",
];
const lever = "Articulação da alavanca extremamente estável e resistente";

const table860 = [
  { label: "Vazão de 1,3 l/min", value: "0 a 2.000 psi (0 a 140 kgf/cm²)" },
  { label: "Vazão de 1,0 l/min", value: "0 a 3.000 psi (0 a 210 kgf/cm²)" },
  { label: "Vazão de 0,6 l/min", value: "0 a 6.000 psi (0 a 420 kgf/cm²)" },
];

const table850 = [
  { label: "Vazão de 1,5 l/min", value: "0 a 1.137,87 psi (0 a 80 kgf/cm²)" },
  { label: "Vazão de 0,7 l/min", value: "0 a 2.000 psi (0 a 140 kgf/cm²)" },
];

/** Conteúdo das páginas de modelo da categoria "Bombas manuais e elétricas". */
export const manualPumpModelDetails: Record<string, ModelDetails> = {
  "860n-carrinho": {
    intro: [
      "Bomba manual para testes hidrostáticos, modelo 860 N, com carrinho. O reservatório de 15 litros, em aço carbono com tampa protetora e pintura epóxi, vai montado sobre um carrinho de aço carbono com rodas de borracha maciça.",
      "O êmbolo (pistão de acionamento) é de latão ou aço, e a bomba atende às pressões de 140, 210 e 420 bar.",
    ],
    keyFacts: [{ label: "Reservatório", value: "15 litros, com tampa protetora" }, ...table860],
    optionsTitle: "Componentes",
    options: [
      "Reservatório em aço carbono com tampa e pintura epóxi, sobre carrinho de aço carbono com rodas de borracha maciça",
      "Êmbolo (pistão de acionamento) em latão ou aço",
      hose,
      lever,
      gauge,
      ...valves,
    ],
    specImages: sheet("860n-carrinho", "860 N com carrinho"),
    cta: {
      title: "Precisa de uma bomba de teste hidrostático 860 N?",
      text: "Informe a pressão de teste, o volume a pressurizar e o fluido. A equipe técnica indica o modelo.",
    },
  },

  "850n-carrinho": {
    intro: [
      "Bomba manual para testes hidrostáticos, modelo 850 N, com carrinho. O reservatório de 7 litros, em aço carbono com tampa protetora e pintura epóxi, vai montado sobre um carrinho de aço carbono com rodas de borracha maciça.",
      "O êmbolo (pistão de acionamento) é de latão, e a bomba atende às pressões de 80 e 140 bar.",
    ],
    keyFacts: [{ label: "Reservatório", value: "7 litros, com tampa protetora" }, ...table850],
    optionsTitle: "Componentes",
    options: [
      "Reservatório em aço carbono com tampa e pintura epóxi, sobre carrinho de aço carbono com rodas de borracha maciça",
      "Êmbolo (pistão de acionamento) em latão",
      hose,
      gauge,
      ...valves,
    ],
    specImages: sheet("850n-carrinho", "850 N com carrinho"),
    cta: {
      title: "Precisa de uma bomba de teste hidrostático 850 N?",
      text: "Informe a pressão de teste, o volume a pressurizar e o fluido. A equipe técnica indica o modelo.",
    },
  },

  "870n": {
    intro: [
      "Bomba manual estacionária para testes hidrostáticos, modelo 870 N, para as maiores pressões da linha: de 500 a 1.000 bar. O reservatório de 45 litros, em aço carbono com tampa protetora e pintura epóxi, fica sobre pés fixos.",
      "O êmbolo (pistão de acionamento) é de latão ou aço, e o manômetro é petroquímico, glicerinado e totalmente em inox, com escala dupla.",
    ],
    keyFacts: [
      { label: "Reservatório", value: "45 litros, com tampa protetora" },
      { label: "Faixa 1 (0,6 l/min)", value: "0 a 7.500 psi (0 a 525 kgf/cm²)" },
      { label: "Faixa 2 (0,6 l/min)", value: "0 a 10.000 psi (0 a 700 kgf/cm²)" },
      { label: "Faixa 3 (0,6 l/min)", value: "0 a 15.000 psi (0 a 1.000 kgf/cm²)" },
      { label: "Versão", value: "estacionária" },
    ],
    optionsTitle: "Componentes",
    options: [
      "Reservatório em aço carbono com pintura epóxi",
      "Êmbolo (pistão de acionamento) em latão ou aço",
      lever,
      "Manômetro petroquímico glicerinado, totalmente em inox, com escala dupla",
      ...valves,
    ],
    specImages: sheet("870n", "870 N"),
    cta: {
      title: "Precisa de uma bomba de teste hidrostático 870 N?",
      text: "Informe a pressão de teste, o volume a pressurizar e o fluido. A equipe técnica indica o modelo.",
    },
  },

  "860n": {
    intro: [
      "Bomba manual para testes hidrostáticos, modelo 860 N, para as pressões de 140, 210 e 420 bar. O reservatório é de aço carbono com pintura epóxi, e o êmbolo (pistão de acionamento) é de latão ou aço.",
    ],
    keyFacts: [...table860],
    optionsTitle: "Componentes",
    options: [
      "Reservatório em aço carbono com pintura epóxi",
      "Êmbolo (pistão de acionamento) em latão ou aço",
      hose,
      lever,
      gauge,
      ...valves,
    ],
    specImages: sheet("860n", "860 N"),
    cta: {
      title: "Precisa de uma bomba de teste hidrostático 860 N?",
      text: "Informe a pressão de teste, o volume a pressurizar e o fluido. A equipe técnica indica o modelo.",
    },
  },

  "860": {
    intro: [
      "Bomba manual para testes hidrostáticos, modelo 860, para as pressões de 140, 210 e 420 bar. É montada sobre cavalete de aço carbono, com mangueira de entrada.",
      "O reservatório é de aço carbono com pintura epóxi, e o êmbolo (pistão de acionamento) é de latão.",
    ],
    keyFacts: [{ label: "Montagem", value: "cavalete em aço carbono" }, ...table860],
    optionsTitle: "Componentes",
    options: [
      "Cavalete em aço carbono",
      "Reservatório em aço carbono com pintura epóxi",
      "Êmbolo (pistão de acionamento) em latão",
      "Mangueira de entrada",
      hose,
      lever,
      gauge,
      ...valves,
    ],
    specImages: sheet("860", "860"),
    cta: {
      title: "Precisa de uma bomba de teste hidrostático 860?",
      text: "Informe a pressão de teste, o volume a pressurizar e o fluido. A equipe técnica indica o modelo.",
    },
  },

  "850n": {
    intro: [
      "Bomba manual para testes hidrostáticos, modelo 850 N, para as pressões de 80 e 140 bar. O reservatório de 7 litros é de aço carbono com tampa protetora e pintura epóxi, e o êmbolo (pistão de acionamento) é de latão.",
    ],
    keyFacts: [{ label: "Reservatório", value: "7 litros, com tampa protetora" }, ...table850],
    optionsTitle: "Componentes",
    options: [
      "Reservatório em aço carbono com pintura epóxi",
      "Êmbolo (pistão de acionamento) em latão",
      hose,
      lever,
      gauge,
      ...valves,
    ],
    specImages: sheet("850n", "850 N"),
    cta: {
      title: "Precisa de uma bomba de teste hidrostático 850 N?",
      text: "Informe a pressão de teste, o volume a pressurizar e o fluido. A equipe técnica indica o modelo.",
    },
  },

  "850": {
    intro: [
      "Bomba manual para testes hidrostáticos, modelo 850, para as pressões de 80 e 140 bar. É montada sobre cavalete de aço carbono com pintura epóxi, e o êmbolo (pistão de acionamento) é de latão.",
      "A válvula de sucção tem bico adaptador e mangueira transparente na entrada.",
    ],
    keyFacts: [{ label: "Montagem", value: "cavalete em aço carbono" }, ...table850],
    optionsTitle: "Componentes",
    options: [
      "Montagem sobre cavalete em aço carbono com pintura epóxi",
      "Êmbolo (pistão de acionamento) em latão",
      hose,
      lever,
      gauge,
      "Válvula de sucção com bico adaptador e mangueira transparente na entrada",
      "Válvula de segurança (regulagem de pressão)",
      "Válvula de retenção (válvula de recalque)",
      "Válvula de alívio de pressão (registro de alívio)",
    ],
    specImages: sheet("850", "850"),
    cta: {
      title: "Precisa de uma bomba de teste hidrostático 850?",
      text: "Informe a pressão de teste, o volume a pressurizar e o fluido. A equipe técnica indica o modelo.",
    },
  },
};
