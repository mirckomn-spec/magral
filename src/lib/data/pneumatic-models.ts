import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Produtos pneumáticos". */
export const pneumaticModelDetails: Record<string, ModelDetails> = {
  controle: {
    intro: [
      "A linha de controle reúne os componentes que comandam e coordenam o movimento pneumático: válvulas e eletroválvulas, sistemas fieldbus e multipolares, e tecnologia proporcional.",
      "A combinação de tecnologia pneumática, proporcional e elétrica permite montar soluções sob medida, do comando simples à automação integrada com comunicação em rede.",
    ],
    highlights: [
      { title: "Válvulas e eletroválvulas", text: "Comando direcional e controle do fluxo de ar." },
      { title: "Fieldbus e multipolares", text: "Comunicação em rede e conexão elétrica simplificada das ilhas de válvulas." },
      { title: "Tecnologia proporcional", text: "Controle contínuo de pressão e de vazão." },
    ],
    links: [
      {
        label: "Válvulas e eletroválvulas",
        href: "https://www.camozzi.com/en/valves-and-solenoid-valves/c/valves-and-solenoid-valves",
      },
      {
        label: "Sistemas fieldbus e multipolares",
        href: "https://www.camozzi.com/it/en/fieldbus-and-multipoles-systems/c/fieldbus-and-multipole-systems",
      },
      {
        label: "Tecnologia proporcional",
        href: "https://www.camozzi.com/it/en/proportional-technology/c/proportional-technology",
      },
    ],
    cta: {
      title: "Precisa de componentes de controle pneumático?",
      text: "Informe a aplicação, a tensão de comando e a vazão necessária. A equipe técnica indica os componentes.",
    },
  },

  movimento: {
    intro: [
      "A linha de movimento reúne os atuadores pneumáticos, responsáveis por transformar a energia do ar comprimido em movimento linear ou rotativo. Conforme o tipo, há atuadores normalizados ISO e não normalizados, todos com design moderno, pensado para economizar espaço e peso.",
      "Dentro de uma mesma família é possível escolher diferentes tipos de construção, para atender aos setores mais críticos.",
    ],
    highlights: [
      { title: "Normalizados e não normalizados", text: "Atuadores ISO e versões especiais." },
      { title: "Compactos e leves", text: "Projetados para economizar espaço e peso." },
      { title: "Várias construções", text: "Diferentes tipos dentro da mesma família." },
    ],
    links: [
      {
        label: "Atuação pneumática",
        href: "https://www.camozzi.com/en/pneumatic-actuation/c/pneumatic-actuation",
      },
    ],
  },

  "cilindros-pneumaticos": {
    intro: [
      "Conforme o tipo, a linha oferece atuadores ISO ou não normalizados. Todos têm design moderno e foram desenvolvidos para economizar espaço e peso.",
      "Dentro de uma mesma família de produtos é possível ter diferentes tipos de construção, para atender aos setores mais críticos. Para completar a gama, há uma série de acessórios que facilitam a instalação do componente ou aumentam o seu desempenho.",
    ],
    highlights: [
      {
        title: "Mini-cilindros — séries 16, 24 e 25",
        text: "Seguem as normas CETOP RP52-P e DIN/ISO 6432. A crimpagem precisa do tubo na cabeça e na tampa alinha perfeitamente as peças. As séries 16 e 24 operam em velocidades muito altas, com amortecedores fixados ao pistão para reduzir ruído e desgaste. As séries 24 e 25 aceitam chaves magnéticas de proximidade, e a 25 tem almofada pneumática ajustável e pistão magnético.",
      },
      {
        title: "Série 40",
        text: "Dupla ação, amortecimento e pistão magnético, segundo a ISO 15552 e as normas anteriores DIN/ISO 6431 e VDMA 24562. O ímã permanente no pistão permite indicar a posição por chaves de proximidade. Traz amortecimento de fim de curso ajustável por parafuso no cabeçote e amortecimento mecânico.",
      },
      {
        title: "Série 41 — perfil de alumínio",
        text: "Dupla ação, amortecimento e pistão magnético, nos diâmetros de 160 e 200 mm, conforme a DIN/ISO 6431. Os suportes de fixação no tubo usam tirantes internos, que ficam invisíveis no cilindro montado. Traz amortecimento ajustável e amortecimento mecânico para reduzir o ruído do impacto.",
      },
      {
        title: "Série 60",
        text: "Simples ou dupla ação, magnético e com amortecimento. Versões de baixo atrito, de baixa temperatura e TANDEM, nas dimensões da ISO 15552. As chaves de proximidade ficam ao longo do tubo, e o amortecimento de fim de curso é ajustável.",
      },
      {
        title: "Série 61 — perfil de alumínio",
        text: "Simples ou dupla ação, magnético e com amortecimento, nas dimensões da ISO 15552. As chaves de proximidade são montadas em ranhuras do perfil, que podem ser cobertas por um perfil de tampa. Versões de baixo atrito, de baixa temperatura e TANDEM.",
      },
      {
        title: "Série 63 — perfil e tubo de alumínio",
        text: "Simples ou dupla ação, magnético e com amortecimento, conforme a ISO 15552. Foi desenvolvida para alto desempenho com redução significativa de peso. O amortecimento pneumático e mecânico ajustável reduz o ruído do impacto. Há ranhuras de um lado do perfil para sensores de proximidade da série CSH, e versões padrão, de baixo atrito e de alta e baixa temperatura.",
      },
    ],
    keyFacts: [
      { label: "Série 16", value: "diâmetros de 8, 10 e 12 mm" },
      { label: "Série 24", value: "diâmetros de 16, 20 e 25 mm — magnético" },
      { label: "Série 25", value: "diâmetros de 16, 20 e 25 mm — magnético, com amortecimento" },
      { label: "Série 40", value: "160, 200, 250 e 320 mm" },
      { label: "Série 41", value: "160 e 200 mm" },
      { label: "Séries 60, 61 e 63", value: "32, 40, 50, 63, 80, 100 e 125 mm" },
      { label: "Normas", value: "CETOP RP52-P, DIN/ISO 6432, ISO 15552, DIN/ISO 6431, VDMA 24562" },
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Cilindros pneumáticos",
        href: "/downloads/produtos-pneumaticos-cilindros-pneumaticos.pdf",
        note: "PDF com a linha de cilindros pneumáticos.",
      },
    ],
    cta: {
      title: "Precisa de um cilindro pneumático?",
      text: "Informe o diâmetro, o curso, a pressão e a forma de fixação. A equipe técnica indica a série ideal.",
    },
  },

  vacuo: {
    intro: [
      "A linha de vácuo reúne os componentes para movimentar e fixar peças por sucção: ejetores, geradores de vácuo, ventosas, filtros e acessórios.",
      "Os dados de produto e as famílias completas estão no catálogo online do fabricante, e o PDF traz um resumo da linha.",
    ],
    highlights: [
      { title: "Geração de vácuo", text: "Ejetores e geradores de vácuo para a aplicação." },
      { title: "Ventosas e acessórios", text: "Opções de formato e de material para diferentes peças." },
    ],
    links: [
      {
        label: "Tecnologia de vácuo",
        href: "https://www.camozzi.com/it/en/vacuum-technology/c/vacuum-technology",
      },
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Vácuo",
        href: "/downloads/produtos-pneumaticos-vacuo.pdf",
        note: "PDF com a linha de produtos de vácuo.",
      },
    ],
  },

  conexoes: {
    intro: [
      "A família de conectores pneumáticos e de fluidos ganhou uma nova linha de conexões e acessórios em aço inoxidável 316L. Ela atende a aplicações industriais que exigem soluções seguras, que resistem a altas temperaturas de operação, e também é muito resistente à corrosão e à contaminação.",
      "O portfólio completo inclui acessórios de fixação, conexões push-on, conexões de função, silenciadores e válvulas de esfera, em várias versões e tamanhos para atender a diferentes necessidades. Todas essas opções garantem conexões seguras e confiáveis em diversas condições de operação.",
      "Feita inteiramente de aço inox, a linha é ideal para as indústrias de alimentos e bebidas, farmacêutica, química, de saúde e de cosméticos, onde higiene, confiabilidade e inércia química são essenciais para evitar quebras ou manutenções de emergência causadas por corrosão.",
    ],
    highlights: [
      { title: "Aço inox 316L", text: "Alta resistência à corrosão e à contaminação." },
      { title: "Alta temperatura", text: "Soluções seguras para temperaturas de operação elevadas." },
      { title: "Linha completa", text: "Fixação, push-on, conexões de função, silenciadores e válvulas de esfera." },
      { title: "Higiene e inércia química", text: "Evita quebras e manutenções emergenciais por corrosão." },
    ],
    keyFacts: [
      { label: "Conexões push-in (série X6000)", value: "super-rápidas, em aço inox 316L" },
      { label: "Conexões push-on (série X1000)", value: "rápidas, em aço inox 316L" },
      { label: "Adaptadores (série X2000)", value: "em aço inox 316L" },
      { label: "Também inclui", value: "conexões de função, silenciadores e válvulas de esfera" },
    ],
    optionsTitle: "Setores indicados",
    options: [
      "Alimentos e bebidas",
      "Farmacêutica",
      "Química",
      "Saúde",
      "Cosméticos",
    ],
    links: [
      {
        label: "Conexões e conectores",
        href: "https://www.camozzi.com/it/en/fittings--connectors-and-tubes/c/fittings-and-connectors",
      },
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Conexões em aço inox, conexões de função e adaptadores",
        href: "/downloads/produtos-pneumaticos-conexoes.pdf",
        note: "PDF em inglês, com 28 páginas, sobre as séries X6000, X1000 e X2000.",
      },
    ],
  },

  "preparacao-de-ar": {
    intro: [
      "A linha de preparação de ar reúne filtros, reguladores de pressão, lubrificadores e unidades combinadas, que entregam o ar comprimido limpo e na pressão certa para os componentes pneumáticos.",
      "Os dados de produto e as famílias completas estão no catálogo online do fabricante, e o PDF traz um resumo da linha.",
    ],
    highlights: [
      { title: "Ar limpo", text: "Filtros que retiram água e partículas do ar comprimido." },
      { title: "Pressão correta", text: "Reguladores para ajustar a pressão da aplicação." },
      { title: "Unidades combinadas", text: "Conjuntos modulares de filtro, regulador e lubrificador." },
    ],
    links: [
      {
        label: "Tratamento de ar",
        href: "https://www.camozzi.com/it/en/air-treatment/c/air-treatment",
      },
    ],
    pdfs: [
      {
        name: "Catálogo técnico — Preparação de ar",
        href: "/downloads/produtos-pneumaticos-preparacao-de-ar.pdf",
        note: "PDF com a linha de produtos de preparação de ar.",
      },
    ],
  },
};
