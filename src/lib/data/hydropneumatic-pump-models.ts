import type { ModelDetails } from "./categories";

const catalogSerieD10 = {
  name: "Catálogo — bombas a ar séries D e 10",
  href: "/downloads/bombas-hidropneumaticas-serie-d-10.pdf",
  note: "PDF em espanhol, com 24 páginas: modelos, relações de pressão, vazões, consumo de ar e dimensões das séries D e 10.",
};

function productLink(label: string, href: string) {
  return {
    label,
    href,
    note: "Página do produto no site do fabricante (em inglês).",
  };
}

const intensifierText = (series: string) => [
  `Os intensificadores SC Hydraulic Engineering ${series} operam com o mesmo princípio das bombas de líquido operadas a ar, com uma diferença: o motor pneumático é modificado para trabalhar como um cilindro de dupla ação.`,
  "Em vez de alternar sozinhos até atingir a pressão de bloqueio, os intensificadores da série 80 precisam de uma válvula de ar externa de quatro vias para acionar a unidade.",
  "As tampas das extremidades têm conexões de ar de 1/4\" NPT, e a unidade pode levar, se necessário, uma haste indicadora de posição na parte superior. Todas as relações e opções são as mesmas das bombas das séries D5 e D6. A montagem pode ser em qualquer posição, de preferência vertical, e o cilindro de ar não precisa de lubrificação.",
];

/** Conteúdo das páginas de modelo da categoria "Bombas hidropneumáticas". */
export const hydropneumaticPumpModelDetails: Record<string, ModelDetails> = {
  "serie-80-6": {
    intro: intensifierText("80-6"),
    keyFacts: [
      { label: "Acionamento", value: "válvula de ar externa de 4 vias" },
      { label: "Conexão de ar", value: "1/4\" NPT nas tampas" },
      { label: "Montagem", value: "qualquer posição (preferência vertical)" },
      { label: "Lubrificação do cilindro de ar", value: "não necessária" },
    ],
    links: [productLink("Ver o intensificador 80-6 no site do fabricante", "https://schydraulic.com/80-6-Series-Intensifiers.php")],
    cta: {
      title: "Precisa de um intensificador da série 80-6?",
      text: "Informe a pressão de ar, a pressão de saída desejada, o volume e o fluido. A equipe técnica indica a relação.",
    },
  },

  "serie-80-5": {
    intro: intensifierText("80-5"),
    keyFacts: [
      { label: "Acionamento", value: "válvula de ar externa de 4 vias" },
      { label: "Conexão de ar", value: "1/4\" NPT nas tampas" },
      { label: "Montagem", value: "qualquer posição (preferência vertical)" },
      { label: "Lubrificação do cilindro de ar", value: "não necessária" },
    ],
    links: [productLink("Ver o intensificador 80-5 no site do fabricante", "https://schydraulic.com/80-5-Series-Intensifiers.php")],
    cta: {
      title: "Precisa de um intensificador da série 80-5?",
      text: "Informe a pressão de ar, a pressão de saída desejada, o volume e o fluido. A equipe técnica indica a relação.",
    },
  },

  "serie-l7": {
    intro: [
      "A bomba SC da série L7 tem seção de acionamento pneumático de 7\" de diâmetro e peças molhadas em aço inoxidável na seção hidráulica.",
      "É uma bomba de dupla ação, com seção de acionamento pneumático duplo, que praticamente dobra a pressão de saída do líquido em comparação com um motor pneumático simples equivalente. Suporta pressões hidráulicas de até 21.500 psi com 100 psi de ar de acionamento.",
      "É ideal para aplicações de alto fluxo em pressões relativamente altas. Foi projetada para operar com pressões de ar de 15 a 100 psi em condições normais.",
    ],
    keyFacts: [
      { label: "Pressão hidráulica máxima", value: "até 21.500 psi (com ar de acionamento a 100 psi)" },
      { label: "Fluxo nominal de saída", value: "0,5 a 2 gpm, conforme a pressão de saída" },
      { label: "Consumo máximo de ar", value: "cerca de 225 SCFM em fluxo livre (pressão de saída zero)" },
      { label: "Pressão de ar de acionamento", value: "15 a 100 psi" },
      { label: "Cilindro de ar", value: "7\", dupla ação" },
      { label: "Peças molhadas", value: "aço inoxidável" },
    ],
    optionsTitle: "Aplicações típicas",
    options: ["Operação de controle de estrangulamento (choke)", "Testes de pressão hidrostática", "Aplicações de prensas"],
    links: [productLink("Ver a bomba L7 no site do fabricante", "https://schydraulic.com/L7-High-Flow-Liquid-Pump.php")],
    cta: {
      title: "Precisa de uma bomba L7 de alto fluxo?",
      text: "Informe a pressão de saída, a vazão, a pressão de ar disponível e o fluido. A equipe técnica indica o modelo.",
    },
  },

  "serie-l6": {
    intro: [
      "A bomba SC da série L6 tem cilindro de ar de 6\" de diâmetro e peças molhadas em aço inoxidável. É uma bomba de dupla ação, capaz de pressões hidráulicas de até 11.200 psi, disponível em três relações de pressão: 40:1, 60:1 e 100:1.",
      "É ideal para aplicações de alto fluxo em pressões relativamente altas. Foi projetada para operar com pressões de ar de 15 a 100 psi em condições normais e tem dimensões intercambiáveis com modelos de bombas de outros fabricantes.",
    ],
    keyFacts: [
      { label: "Pressão hidráulica máxima", value: "até 11.200 psi" },
      { label: "Relações de pressão", value: "40:1, 60:1 e 100:1" },
      { label: "Fluxo nominal de saída", value: "1 a 2 gpm, conforme a pressão e o modelo" },
      { label: "Consumo máximo de ar", value: "cerca de 200 SCFM em fluxo livre (pressão de saída zero)" },
      { label: "Pressão de ar de acionamento", value: "15 a 100 psi" },
      { label: "Cilindro de ar", value: "6\", dupla ação" },
      { label: "Peças molhadas", value: "aço inoxidável" },
    ],
    optionsTitle: "Aplicações típicas",
    options: ["Operação de controle de estrangulamento (choke)", "Testes hidrostáticos", "Aplicações de prensas"],
    links: [productLink("Ver a bomba L6 no site do fabricante", "https://schydraulic.com/L6-High-Volume-Liquid-Pump.php")],
    cta: {
      title: "Precisa de uma bomba L6 de alto volume?",
      text: "Informe a pressão de saída, a vazão, a pressão de ar disponível e o fluido. A equipe técnica indica a relação.",
    },
  },

  "serie-l10": {
    intro: [
      "A maior bomba fabricada atualmente pela SC Hydraulic, com cilindro de ar de 10\" de diâmetro. É uma bomba de dupla ação com quatro relações de multiplicação, e a maior delas atinge pressões hidráulicas de até 20.000 psi (1.340 bar).",
      "Foi criada primeiro para o mercado de aluguel de ferramentas portuárias. As bombas da série L-10 são muito usadas para acionar válvulas subaquáticas e para controle de prevenção de explosão (BOP), e servem a qualquer situação que exija altas pressões hidráulicas com altas vazões.",
    ],
    keyFacts: [
      { label: "Cilindro de ar", value: "10\", dupla ação" },
      { label: "Relações de multiplicação", value: "4" },
      { label: "Pressão hidráulica máxima", value: "até 20.000 psi (1.340 bar)" },
    ],
    optionsTitle: "Aplicações típicas",
    options: ["Acionamento de válvulas subaquáticas", "Controle de prevenção de explosão (BOP)", "Mercado de aluguel de ferramentas portuárias"],
    pdfs: [
      {
        name: "Catálogo — bombas a ar de dupla ação série L10",
        href: "/downloads/bombas-hidropneumaticas-l10.pdf",
        note: "PDF em inglês, com 8 páginas.",
      },
    ],
    links: [productLink("Ver a bomba L10 no site do fabricante", "https://schydraulic.com/L10-Double-Acting-Liquid-Pump.php")],
    cta: {
      title: "Precisa de uma bomba L-10?",
      text: "Informe a pressão de saída, a vazão, a pressão de ar disponível e o fluido. A equipe técnica indica a relação.",
    },
  },

  "serie-10-6": {
    intro: [
      "As bombas das séries 10-6 e D6 têm pistão pneumático de 7\" de diâmetro e curso de 2 1/2\". Há treze modelos, com pressões de até 65.000 psig.",
      "Operando de 0 até a pressão hidráulica nominal, o consumo de ar é de cerca de 56 scfm de ar livre, com saída de 100 psi. Com pressões de ar menores e pressões hidráulicas maiores, o consumo de ar cai de forma proporcional às vazões indicadas.",
      "A montagem pode ser em qualquer posição, de preferência vertical. Na posição invertida, é preciso prever uma torneira de drenagem para escoar o líquido que se acumular na câmara de ar da válvula piloto.",
      "A bomba \"Dry Lube\" da série D6 é idêntica à 10-6, mas vem pré-lubrificada e dispensa lubrificador na linha de ar. O número da peça se distingue pelo prefixo D6 e pelo uso da relação real, no lugar de um código numérico no sufixo do modelo.",
    ],
    keyFacts: [
      { label: "Pistão pneumático", value: "7\" de diâmetro, curso de 2 1/2\"" },
      { label: "Modelos", value: "13" },
      { label: "Pressão máxima", value: "até 65.000 psig" },
      { label: "Consumo de ar", value: "cerca de 56 scfm (ar livre, saída de 100 psi)" },
      { label: "Versão D6 (Dry Lube)", value: "pré-lubrificada, sem lubrificador na linha de ar" },
    ],
    pdfs: [catalogSerieD10],
    links: [productLink("Ver as bombas 10-6 e D6 no site do fabricante", "https://schydraulic.com/10-6-And-D6-Liquid-Pump.php")],
    cta: {
      title: "Precisa de uma bomba da série 10-6 ou D6?",
      text: "Informe a pressão de saída, a vazão, a pressão de ar disponível e o fluido. A equipe técnica indica o modelo.",
    },
  },

  "serie-10-5": {
    intro: [
      "As bombas das séries 10-5 e D5 têm pistão pneumático de 5 1/2\" de diâmetro e curso de 1 1/4\". Há dezesseis modelos, com pressões de até 55.000 psi.",
      "Operando de 0 até a pressão hidráulica nominal, o consumo de ar é de cerca de 28 scfm de ar livre, com saída de 100 psi. Com pressões de ar menores e pressões hidráulicas maiores, o consumo de ar cai de forma proporcional às vazões indicadas.",
      "A montagem pode ser em qualquer posição, de preferência vertical. Na posição invertida, é preciso prever uma válvula de drenagem para escoar o líquido que se acumular na câmara de ar da válvula piloto.",
      "A bomba \"Dry Lube\" da série D5 é idêntica à 10-5, mas vem pré-lubrificada e dispensa lubrificador na linha de ar. O número da peça se distingue pelo prefixo D5 e pelo uso da relação real, no lugar de um código numérico no sufixo do modelo.",
    ],
    keyFacts: [
      { label: "Pistão pneumático", value: "5 1/2\" de diâmetro, curso de 1 1/4\"" },
      { label: "Modelos", value: "16" },
      { label: "Pressão máxima", value: "até 55.000 psi" },
      { label: "Consumo de ar", value: "cerca de 28 scfm (ar livre, saída de 100 psi)" },
      { label: "Versão D5 (Dry Lube)", value: "pré-lubrificada, sem lubrificador na linha de ar" },
    ],
    pdfs: [catalogSerieD10],
    links: [
      productLink(
        "Ver as bombas 10-5 e D5 no site do fabricante",
        "https://schydraulic.com/10-5-Liquid-Pump-And-D5-Series-Non-Lubricated-Liquid-Pumps.php",
      ),
    ],
    cta: {
      title: "Precisa de uma bomba da série 10-5 ou D5?",
      text: "Informe a pressão de saída, a vazão, a pressão de ar disponível e o fluido. A equipe técnica indica o modelo.",
    },
  },

  "serie-10-4": {
    intro: [
      "A menor bomba \"padrão\" da SC, com cilindro de ar de 4\" de diâmetro e curso de 1 1/4\". Há nove relações de multiplicação, e a de maior razão atinge pressões de até 22.000 psi (1.518 bar).",
      "É muito usada em qualquer aplicação que exija pressões muito altas com baixas vazões.",
    ],
    keyFacts: [
      { label: "Cilindro de ar", value: "4\" de diâmetro, curso de 1 1/4\"" },
      { label: "Relações de multiplicação", value: "9" },
      { label: "Pressão máxima", value: "até 22.000 psi (1.518 bar)" },
      { label: "Uso típico", value: "pressões muito altas com baixas vazões" },
    ],
    pdfs: [catalogSerieD10],
    links: [productLink("Ver a bomba 10-4 no site do fabricante", "https://schydraulic.com/10-4-Liquid-Pump.php")],
    cta: {
      title: "Precisa de uma bomba da série 10-4?",
      text: "Informe a pressão de saída, a vazão, a pressão de ar disponível e o fluido. A equipe técnica indica a relação.",
    },
  },

  "serie-l3": {
    intro: [
      "As bombas hidráulicas compactas SC Hydraulic, operadas a ar comprimido, têm seções hidráulicas em aço inoxidável 316 (L3) e em aço carbono (L3C). Há sete relações de multiplicação em cada material, capazes de atingir pressões de até 18.000 psi (1.240 bar).",
      "As bombas são adequadas para água deionizada, NOS e CO2. Há várias modificações disponíveis, como conexão de alavanca manual e opções de piloto remoto.",
    ],
    keyFacts: [
      { label: "Seção hidráulica L3", value: "aço inoxidável 316" },
      { label: "Seção hidráulica L3C", value: "aço carbono" },
      { label: "Relações de multiplicação", value: "7 em cada material" },
      { label: "Pressão máxima", value: "até 18.000 psi (1.240 bar)" },
      { label: "Fluidos", value: "água deionizada, NOS e CO2" },
    ],
    optionsTitle: "Modificações disponíveis",
    options: ["Conexão de alavanca manual", "Opções de piloto remoto", "Outras modificações sob consulta"],
    pdfs: [
      {
        name: "Catálogo — bombas compactas a ar série L3",
        href: "/downloads/bombas-hidropneumaticas-l3-catalogo.pdf",
        note: "PDF em espanhol, com 12 páginas.",
      },
      {
        name: "Esquema de montagem — bomba série L3",
        href: "/downloads/bombas-hidropneumaticas-l3-esquema.pdf",
        note: "Esquema com legenda: válvula de bloqueio de ar, filtro regulador, bomba L3, silenciador, manômetro, válvula de sangria e filtro hidráulico.",
      },
    ],
    links: [productLink("Ver as bombas L3 e L3C no site do fabricante", "https://schydraulic.com/L3_Compact_Liquid_Pumps.php")],
    cta: {
      title: "Precisa de uma bomba L3 ou L3C?",
      text: "Informe a pressão de saída, a vazão, o fluido e o material desejado. A equipe técnica indica a relação.",
    },
  },
};
