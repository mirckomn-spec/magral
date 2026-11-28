import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Acessórios para alta pressão". */
export const highPressureModelDetails: Record<string, ModelDetails> = {
  "componentes-hidrogenio": {
    intro: [
      "Componentes de alta pressão para sistemas de hidrogênio, com pressões de até 22.500 psi (1.550 bar).",
      "A MAXIMATOR, distribuída no Brasil pela MAGRAL, tem muitos anos de experiência em componentes e sistemas de teste voltados a aplicações de hidrogênio. Ela desenvolve soluções especiais, feitas sob medida para as exigências de cada cliente.",
    ],
    highlights: [
      {
        title: "Gás incolor, inodoro e insípido",
        text: "O hidrogênio não pode ser percebido pelos sentidos humanos. Ele queima com chama invisível e irradia pouco calor.",
      },
      {
        title: "Mistura explosiva com o ar",
        text: "Em proporções de 4 a 76% de hidrogênio em volume, a mistura com o ar é detonante e pode explodir com uma faísca de baixa energia.",
      },
      {
        title: "Mais pesada que o ar em baixa fração",
        text: "Misturas com menos de 10,5% de hidrogênio em volume são mais pesadas que o ar e tendem a descer para o chão.",
      },
      {
        title: "Hidrogênio e redução de CO²",
        text: "A tecnologia do hidrogênio reduz a emissão de CO². Mas é segura? Muitos componentes dessa tecnologia trabalham sob tensões extremas.",
      },
      {
        title: "Tecnologia de teste de alta pressão",
        text: "A MAXIMATOR responde a esse desafio com tecnologia de teste de alta pressão para componentes de hidrogênio, como válvulas, tubos e vasos de gás hidrogênio comprimido (CGH).",
      },
      {
        title: "Ensaios exigidos por norma",
        text: "Todos os testes prescritos em lei para componentes sob pressão, da aceitação individual aos ensaios de homologação de tipo. A MAXIMATOR também oferece tecnologia de controle de gás para hidrogênio, aprovada para montadoras, fabricantes e fornecedores do setor automotivo.",
      },
    ],
    keyFacts: [
      { label: "Pressão máxima da linha", value: "até 22.500 psi (1.550 bar)" },
      { label: "Válvulas de hidrogênio", value: "até 15.000 psi (1.050 bar)" },
      { label: "Temperatura de operação", value: "−40 °C a +85 °C (ISO 19880-3 e ANSI/SAE HGV 4.7)" },
      { label: "Tamanhos de válvula", value: "de 1/4\" até 1\"" },
      { label: "Tamanhos de unidade", value: "3\" (75 mm), 5\" (130 mm) e 8\" (200 mm)" },
    ],
    optionsTitle: "Válvulas de hidrogênio",
    options: [
      "Todas as válvulas para reabastecimento de hidrogênio são otimizadas para longa vida útil.",
      "Operação de −40 °C a +85 °C, conforme ISO 19880-3 e ANSI/SAE HGV 4.7.",
      "Três tamanhos de unidade: 3\" (75 mm), 5\" (130 mm) e 8\" (200 mm).",
      "Tamanhos de válvula de 1/4\" até 1\".",
      "Pressões de até 15.000 psi (1.050 bar).",
      "Limpeza especial para uso em sistemas de hidrogênio, que evita contaminação.",
      "Teste de vazamento na sede e na gaxeta com hélio, na pressão máxima de operação.",
      "Metais selecionados para evitar a fragilização por hidrogênio.",
      "Elementos de vedação dinâmicos especiais, para baixo vazamento e longa vida útil.",
    ],
    pdfs: [
      {
        name: "Catálogo MAXIMATOR — produtos para aplicações com hidrogênio",
        href: "/downloads/maximator-componentes-hidrogenio.pdf",
        note: "PDF em inglês, com 36 páginas: válvulas de média pressão, válvulas de agulha com bloqueio duplo e sangria, válvulas pneumáticas até 15.200 psi, conexões, filtros, cabeças de segurança, discos de ruptura, tubos, ferramentas e boosters de gás.",
      },
    ],
    cta: {
      title: "Precisa de componentes para hidrogênio?",
      text: "Informe a pressão, o tamanho, a temperatura e o tipo de aplicação. A equipe técnica indica os componentes ou desenvolve uma solução sob medida.",
    },
  },

  manometros: {
    intro: [
      "Os manômetros mecânicos industriais são instrumentos de medição fabricados apenas com materiais de alta qualidade, seguindo os mais altos padrões e métodos de qualidade.",
      "Os medidores IMP garantem vida longa e durabilidade em ambientes internos e externos, em processos e em instrumentação. O catálogo cobre medidores padrão e traz muitas opções extras.",
    ],
    highlights: [
      { title: "Pressão, vácuo e faixas compostas", text: "Faixas de medição para pressão, vácuo e pressão combinada com vácuo." },
      { title: "Peças molhadas em inox 316L", text: "Liga 400 como opção." },
      { title: "Normas EN 837 e ASME B40.1", text: "Fabricados conforme os padrões internacionais." },
      { title: "Várias conexões", text: "Rosca, adaptador de tubo e vedação facial." },
    ],
    keyFacts: [
      { label: "Tamanhos nominais da caixa", value: "40, 50, 63, 100, 115 e 160 mm (1½\", 2\", 2½\", 4\", 4½\" e 6\")" },
      { label: "Faixas de baixa pressão", value: "de 0–1 polH2O (0–2,5 mbar) até 0–250 polH2O (0–600 mbar)" },
      { label: "Faixas de pressão", value: "de 0–10 psi até 0–15.000 psi (0–0,6 bar até 0–1.000 bar) e acima" },
      { label: "Precisão", value: "±0,5%, 1%, 1,6% ou 2,5% da amplitude (EN 837-1 classes 1/1,6/2,5; ASME B40.1 graus 1A/2A/B/C)" },
      { label: "Partes molhadas", value: "aço inoxidável 316L (liga 400 como opção)" },
    ],
    pdfs: [
      {
        name: "Catálogo de manômetros mecânicos industriais",
        href: "/downloads/alta-pressao-manometros.pdf",
        note: "PDF em inglês, com 32 páginas: séries IMP P, G, S, L e H, guia de seleção, conexões, códigos de pedido, opções e acessórios.",
      },
    ],
    cta: {
      title: "Precisa de um manômetro?",
      text: "Informe a faixa de medição, o tamanho da caixa, a conexão e o fluido. A equipe técnica indica o modelo.",
    },
  },

  "conexoes-nipples": {
    intro: [
      "Distribuída no Brasil pela MAGRAL, a empresa alemã MAXIMATOR oferece o que há de mais moderno e seguro em conexões, válvulas e acessórios para altas pressões.",
      "A linha é organizada por faixas de pressão, da pressão baixa à ultra alta, com válvulas, conexões, tubos, válvulas de retenção e filtros.",
    ],
    highlights: [
      {
        title: "Válvulas de tubulação e conexões — até 15.200 psi (1.050 bar)",
        text: "Linha completa de acessórios para tubos, niples hexagonais, válvulas de retenção e filtros para tubulações. As válvulas usam conexão NPT e BSP, e as conexões usam NPT. Tamanhos de 1/4, 3/8, 1/2, 3/4 e 1 polegada.",
      },
      {
        title: "Pressão média — até 22.500 psi (1.550 bar)",
        text: "Válvulas, conexões, tubos, válvulas de retenção, filtros de linha e angulares, conexões antivibração e conjuntos de cabeça de segurança. Tamanhos de 1/4, 3/8, 9/16, 3/4, 1 e 1-1/2 polegada, com conexão de média pressão.",
      },
      {
        title: "Alta pressão — até 65.000 psi (4.500 bar)",
        text: "Linha completa de válvulas de alta pressão, conexões, tubos, válvulas de retenção, filtros de linha e angulares, conexões antivibração e conjuntos de cabeça de segurança. Tamanhos de 1/4, 3/8 e 9/16 polegada com conexão de alta pressão, e 1\" com conexão de média pressão (até 43.000 psi).",
      },
      {
        title: "Pressão ultra alta — até 152.000 psi (10.500 bar)",
        text: "Linha completa de válvulas, conexões e tubos de ultra alta pressão. Tamanhos de 1/4, 3/8 e 9/16 com conexão de alta pressão (até 101.000 psi) e de 5/16 de polegada com conexão de ultra alta pressão.",
      },
    ],
    keyFacts: [
      { label: "Pressão baixa", value: "até 15.200 psi (1.050 bar)" },
      { label: "Pressão média", value: "até 22.500 psi (1.550 bar)" },
      { label: "Alta pressão", value: "até 65.000 psi (4.500 bar)" },
      { label: "Pressão ultra alta", value: "até 152.000 psi (10.500 bar)" },
    ],
    pdfs: [
      {
        name: "Adaptadores, acoplamentos e acessórios — até 152.000 psi",
        href: "/downloads/alta-pressao-adaptadores-acoplamentos.pdf",
        note: "PDF em inglês: adaptadores (macho/fêmea), acoplamentos e acessórios em aço inox 316, para média, alta e ultra alta pressão.",
      },
      {
        name: "Válvulas, conexões e niples de tubulação — até 15.200 psi",
        href: "/downloads/alta-pressao-tubulacao-15200.pdf",
        note: "PDF em inglês: válvulas de tubulação, conexões, niples hexagonais, válvulas de retenção e filtros de linha.",
      },
      {
        name: "Linha de média pressão — até 22.500 psi",
        href: "/downloads/alta-pressao-media-pressao.pdf",
        note: "PDF em inglês: válvulas, conexões, conjuntos antivibração, tubos, niples, válvulas de retenção, filtros, cabeças de segurança e discos de ruptura.",
      },
      {
        name: "Linha de ultra alta pressão — até 152.000 psi",
        href: "/downloads/alta-pressao-ultra-alta.pdf",
        note: "PDF em inglês: válvulas até 101.000 psi, conexões até 152.000 psi, tubos e niples cônicos e roscados.",
      },
      {
        name: "Linha de alta pressão — até 65.000 psi",
        href: "/downloads/alta-pressao-alta-pressao.pdf",
        note: "PDF em inglês: válvulas, conexões, tubos, válvulas de retenção, filtros e cabeças de segurança de alta pressão.",
      },
    ],
    cta: {
      title: "Precisa de conexões para alta pressão?",
      text: "Informe a pressão de trabalho, o tamanho, o tipo de conexão e o fluido. A equipe técnica indica a linha e o modelo.",
    },
  },

  "tubos-alta-pressao": {
    intro: [
      "Os tubos fornecidos pela MAGRAL atendem a pressões de 21.000 psi (1.500 bar) até 152.000 psi (10.500 bar), em aço inox 316.",
      "São fabricados segundo requisitos e especificações próprios da tecnologia de alta pressão: aço inoxidável estirado sem costura e submetido a inspeções contínuas. Tubos de outros materiais podem ser fornecidos sob consulta.",
    ],
    highlights: [
      {
        title: "Autofretagem",
        text: "Serviço especial da MAXIMATOR, que aumenta a resistência de tubos e de conjuntos de tubos de alta pressão em máquinas próprias de autofretagem. Há sistemas em várias configurações, para tubos, tubulações, bicos, porta-bicos, injetores e trilhos.",
      },
      {
        title: "Tubos roscados (tipo nipple)",
        text: "Niples duplos de tubo pré-fabricados, em estoque, nos comprimentos de 3\" (76,2 mm), 4\" (101,6 mm), 6\" (152,4 mm), 8\" (203,2 mm), 10\" (254 mm) e 12\" (304,8 mm). No pedido, basta somar o comprimento em polegadas ou mm ao número do pedido.",
      },
    ],
    keyFacts: [
      { label: "Pressões", value: "de 21.000 psi (1.500 bar) até 152.000 psi (10.500 bar)" },
      { label: "Material", value: "aço inox 316, estirado sem costura" },
      { label: "Exemplo de pedido", value: "65N6H-4-316: niple duplo com conexão 6H e comprimento de 101,6 mm" },
    ],
    pdfs: [
      {
        name: "Tubos de média pressão — até 21.000 psi",
        href: "/downloads/alta-pressao-tubos-media.pdf",
        note: "PDF em inglês: códigos de pedido, diâmetros e pressões de trabalho por temperatura (aço inox 316).",
      },
      {
        name: "Tubos de alta pressão — até 65.000 psi",
        href: "/downloads/alta-pressao-tubos-alta.pdf",
        note: "PDF em inglês: códigos de pedido, diâmetros externo e interno e pressões de trabalho por temperatura.",
      },
      {
        name: "Niples de ultra alta pressão — até 152.000 psi",
        href: "/downloads/alta-pressao-tubos-niples-ultra.pdf",
        note: "PDF em inglês: niples duplos pré-fabricados nos comprimentos de 4\" a 12\", com códigos de pedido.",
      },
    ],
    cta: {
      title: "Precisa de tubos para alta pressão?",
      text: "Informe a pressão, o diâmetro, o comprimento e a conexão. A equipe técnica indica o tubo e o serviço de autofretagem, se for o caso.",
    },
  },

  "valvulas-esfera": {
    intro: [
      "As válvulas de esfera MAXIMATOR, distribuídas pela MAGRAL, oferecem qualidade e desempenho superiores, com vários estilos de válvula e conexões de processo. Todas as conexões de média e alta pressão vêm com gaxetas e colares.",
      "A MAXIMATOR tem uma linha completa de componentes de alta pressão para complementar as válvulas de esfera de 2 e de 3 vias.",
    ],
    highlights: [
      { title: "Haste trunnion de peça única", text: "Elimina a falha por cisalhamento dos projetos de haste em duas peças." },
      { title: "Menor perda de carga", text: "Orifícios de esfera de 3/16\", 1/4\", 3/8\" e 1/2\"." },
      { title: "Sedes re-torqueáveis", text: "Assentos das glândulas que podem ser reapertados, com mais vida útil e confiabilidade." },
      { title: "Sede de esfera em Torlon", text: "Excelente capacidade de vedação." },
      { title: "Corpo em inox 316 e haste 17-4 PH", text: "Corpo trabalhado a frio, com excelente resistência à corrosão." },
      { title: "Abertura de 90° ou 180°", text: "Fechamento com parada positiva." },
      { title: "Atuação pneumática ou elétrica", text: "Disponível com atuadores pneumáticos ou elétricos." },
      { title: "Várias conexões", text: "Pressão média, alta, BSP e NPT." },
      { title: "Rastreabilidade total", text: "Rastreabilidade completa dos materiais." },
      { title: "Orifícios de segurança", text: "Em todas as conexões de pressão e na área de gaxeta." },
    ],
    keyFacts: [
      { label: "Orifícios da esfera", value: "3/16\", 1/4\", 3/8\" e 1/2\"" },
      { label: "Corpo e haste", value: "aço inoxidável 316 e haste 17-4 PH" },
      { label: "Sede da esfera", value: "Torlon" },
      { label: "Abertura", value: "90° ou 180°" },
      { label: "Classificação de pressão", value: "ao combinar vários itens, vale a do componente de menor classificação" },
    ],
    why: {
      title: "Atenção",
      items: [
        "As válvulas de esfera não são recomendadas para gases de moléculas pequenas, como hidrogênio e hélio.",
        "Ao selecionar vários itens, a classificação de pressão do conjunto é a do componente de menor classificação.",
      ],
    },
    pdfs: [
      {
        name: "Válvulas esfera — até 21.000 psi",
        href: "/downloads/alta-pressao-valvulas-esfera.pdf",
        note: "PDF em inglês: válvulas de 2 e 3 vias, atuadores pneumáticos e elétricos, e opções de conexão.",
      },
    ],
    cta: {
      title: "Precisa de uma válvula de esfera para alta pressão?",
      text: "Informe a pressão, o fluido, a conexão e o tipo de atuação. A equipe técnica indica o modelo.",
    },
  },
};
