import type { ModelDetails } from "./categories";

const dl = "/downloads/instrumentacao-";

/** Conteúdo das páginas de modelo da categoria "Produtos para instrumentação e processos". */
export const instrumentationModelDetails: Record<string, ModelDetails> = {
  "conexoes-para-solda": {
    intro: [
      "A linha de conexões para solda da Ham-Let oferece vários tipos de solda e cobre as formas mais usadas em tubulação de instrumentação.",
    ],
    options: ["Cotovelos", "Uniões", "Cruzetas", "Tees", "Conexões"],
    optionsTitle: "Itens da linha",
    keyFacts: [
      { label: "Medidas", value: "de 1/4\" até 1\"" },
      { label: "Pressão de trabalho", value: "de 4.600 psi até 10.300 psi, conforme o dimensional da rosca" },
      { label: "Material padrão", value: "aço inoxidável 316L, conforme ASTM A479 e ASTM A276" },
      { label: "Peças moldadas", value: "aço inoxidável 316/316L, conforme ASTM A182" },
      { label: "Limpeza", value: "conforme HAM-LET STD Cleaning SOP 8184" },
    ],
    pdfs: [
      {
        name: "Conexões para solda Weldline — catálogo",
        href: `${dl}conexoes-solda-weldline.pdf`,
        note: "PDF em inglês, com 8 páginas.",
      },
    ],
    cta: {
      title: "Precisa de conexões para solda?",
      text: "Informe a medida, o tipo de solda e a pressão de trabalho. A equipe técnica indica os itens.",
    },
  },

  "instrucoes-de-instalacao": {
    intro: [
      "Seguir as instruções de instalação é essencial para garantir o funcionamento correto, a segurança e a durabilidade dos produtos. As instruções detalhadas ajudam a evitar erros que podem comprometer a integridade do produto ou até colocar em risco a segurança de quem o utiliza.",
      "Seguir as orientações também garante que o produto cumpra sua função com eficiência e evita problemas futuros que poderiam gerar custos extras de manutenção ou de troca.",
      "A instalação incorreta pode invalidar a garantia. Por isso, dedique um tempo para ler e seguir cada etapa do processo, conforme descrito no manual.",
    ],
    pdfs: [
      {
        name: "Instruções de instalação — manual",
        href: `${dl}instrucoes-instalacao.pdf`,
        note: "PDF em inglês, com 33 páginas.",
      },
    ],
    cta: {
      title: "Dúvidas sobre a instalação?",
      text: "Fale com a equipe técnica antes de montar. Ela ajuda a confirmar o procedimento correto para o seu produto.",
    },
  },

  "valvulas-ultra-limpas": {
    intro: [
      "As válvulas ultra limpas (UCVs) são válvulas operadas por diafragma, com corpo em aço inoxidável SST 316L, SST 316L VAR ou VIM/VAR, conforme ASTM A276 e SEMI F20.",
      "O diafragma é feito de uma liga Co-Cr-Ni de alta resistência. O projeto do diafragma reduz a área molhada, o volume morto e a geração de partículas.",
      "As UCVs estão disponíveis nos graus de alta pureza (HP) e de ultra-alta pureza (UHP), com três estruturas principais de válvula.",
    ],
    keyFacts: [
      { label: "Tipo", value: "válvulas de diafragma, operadas manual ou pneumaticamente" },
      { label: "Material do corpo", value: "SST 316L, SST 316L VAR ou VIM/VAR (ASTM A276, SEMI F20)" },
      { label: "Diafragma", value: "liga Co-Cr-Ni" },
      { label: "Graus de pureza", value: "alta pureza (HP) e ultra-alta pureza (UHP)" },
    ],
    pdfs: [
      {
        name: "Válvulas de diafragma ultra limpas — índice e linha",
        href: `${dl}valvulas-ultra-limpas.pdf`,
        note: "PDF em inglês, com 12 páginas.",
      },
    ],
    cta: {
      title: "Precisa de válvulas ultra limpas?",
      text: "Informe o grau de pureza, o gás ou líquido e a conexão. A equipe técnica indica o modelo.",
    },
  },

  "valvulas-de-processo": {
    intro: [
      "A válvula de processo é um item de instrumentação de alto desempenho: uma válvula de esfera para serviço geral e para painéis de instrumentação.",
      "Oferece vedação firme, vida útil longa e baixo torque de operação.",
    ],
    highlights: [
      { title: "Vedação firme", text: "Fechamento apertado, indicado para serviço geral e painéis de instrumentação." },
      { title: "Vida útil longa", text: "Serviço duradouro, com baixo torque de operação." },
    ],
    pdfs: [
      {
        name: "Válvulas de esfera de alto desempenho H-6800 e H-6800 CNG",
        href: `${dl}valvulas-esfera-h6800.pdf`,
        note: "PDF em inglês, com 10 páginas.",
      },
    ],
    cta: {
      title: "Precisa de válvulas de processo?",
      text: "Informe a pressão, o fluido e a conexão. A equipe técnica indica o modelo.",
    },
  },

  "valvulas-diafragma": {
    intro: ["Válvulas de diafragma para baixa e alta pressão."],
    pdfs: [
      {
        name: "Válvulas de diafragma monobloco multivias HMB e 2BE",
        href: `${dl}valvulas-diafragma-monobloco-hmb.pdf`,
        note: "PDF em inglês, com 6 páginas.",
      },
      {
        name: "Válvulas de retenção compactas soldadas CMW",
        href: `${dl}valvulas-retencao-soldadas-cmw.pdf`,
        note: "PDF em inglês, com 2 páginas.",
      },
      {
        name: "Válvulas de diafragma ultra limpas",
        href: `${dl}valvulas-diafragma-ultra-limpas.pdf`,
        note: "PDF em inglês, com 22 páginas.",
      },
      {
        name: "Série HM — válvulas de diafragma metálico de ultra-alta pureza para sistemas de gás",
        href: `${dl}valvulas-diafragma-serie-hm.pdf`,
        note: "PDF em inglês, com 18 páginas.",
      },
      {
        name: "Válvula de diafragma ultra rápida para ALD e comutação rápida",
        href: `${dl}valvulas-diafragma-ultra-rapida.pdf`,
        note: "PDF em inglês, com 6 páginas.",
      },
    ],
    cta: {
      title: "Precisa de válvulas de diafragma?",
      text: "Informe a pressão, o fluido e a conexão. A equipe técnica indica a série.",
    },
  },

  manifolds: {
    intro: [
      "Linha completa de manifolds para instrumentação de 1, 2, 3, 4 e 5 vias, totalmente compatível com as exigências das indústrias de petróleo e gás e petroquímica.",
      "Atende à maioria das aplicações, nos níveis de pressão e de vazão usuais.",
    ],
    keyFacts: [{ label: "Configurações", value: "1, 2, 3, 4 e 5 vias" }],
    pdfs: [
      {
        name: "Manifolds HAM-LET ASTAVA — catálogo",
        href: `${dl}manifolds.pdf`,
        note: "PDF em inglês, com 26 páginas.",
      },
    ],
    cta: {
      title: "Precisa de manifolds?",
      text: "Informe o número de vias, a pressão e o material. A equipe técnica indica o modelo.",
    },
  },

  manometros: {
    intro: [
      "Os manômetros mecânicos industriais são instrumentos de medição fabricados apenas com materiais de alta qualidade, seguindo os mais altos padrões e métodos de qualidade.",
      "O manômetro IMP garante vida longa e durabilidade em indústrias, em áreas internas e externas e em aplicações de processo e instrumentação.",
      "O catálogo IMP cobre modelos padrão e conta com muitas opções.",
    ],
    optionsTitle: "Características",
    options: [
      "Tamanhos nominais da caixa: 40, 50, 63, 100, 115 e 160 mm (1½\", 2\", 2½\", 4\", 4½\" e 6\")",
      "Faixas de medição de pressão, vácuo e compostas",
      "Faixas de pressão de 0–1 pol H₂O até 0–250 pol H₂O (0–2,5 mbar até 0–600 mbar), de 0–10 até 0–15.000 psi (0–0,6 até 0–1.000 bar) e acima",
      "Precisão de ±0,5/1/1,6/2,5% da amplitude (classe EN 837-1 1/1,6/2,5; ASME B40.1 grau 1A/2A/B/C)",
      "Fabricado conforme as normas EN 837 e ASME B40.1",
      "Todas as peças molhadas em aço inoxidável 316L (liga 400 como opção)",
      "Conexões: rosca, adaptador de tubo e vedação facial",
    ],
    pdfs: [
      {
        name: "Manômetros mecânicos industriais HAM-LET — catálogo",
        href: `${dl}manometros-imp.pdf`,
        note: "PDF em inglês, com 32 páginas.",
      },
    ],
    cta: {
      title: "Precisa de manômetros?",
      text: "Informe a faixa de pressão, o tamanho da caixa e a conexão. A equipe técnica indica o modelo.",
    },
  },

  mangueiras: {
    intro: [
      "As mangueiras metálicas são de qualidade superior: todas são montagens soldadas em fábrica, em aço inoxidável, fabricadas e testadas para atender às exigências e às normas da indústria química, de processo, de petróleo e gás, de geração de energia, de bombas e vácuo, de instrumentação, de gases, de fabricação de semicondutores e de máquinas.",
      "As mangueiras metálicas são a melhor solução para dar flexibilidade e conectar linhas de gás e de líquido onde há vibração, peças em movimento e instalações com altas temperaturas, produtos químicos e meios agressivos, altas pressões e vácuo.",
    ],
    pdfs: [
      {
        name: "Mangueiras metálicas e de PTFE — catálogo",
        href: `${dl}mangueiras-metalicas.pdf`,
        note: "PDF em inglês, com 24 páginas.",
      },
    ],
    cta: {
      title: "Precisa de mangueiras metálicas?",
      text: "Informe o diâmetro, a pressão, a temperatura e as conexões. A equipe técnica indica o modelo.",
    },
  },

  "flanges-adaptadoras": {
    intro: [
      "Flanges adaptadoras que ligam flanges a conexões LET-LOK® e NPT macho e fêmea, até 2\". Peça única, sem solda.",
      "Os flanges seguem as normas ASME, DIN, EN e JIS.",
    ],
    keyFacts: [
      { label: "ASME B16.5", value: "NPS 1/2\" a 2\", classes de pressão 150 a 2500" },
      { label: "DIN EN 1092", value: "DN 15 a 50, classes PN 40 a 100" },
      { label: "JIS B2220", value: "DN 15 a 50, classes 10K a 63K" },
      { label: "Conexões", value: "LET-LOK® 1/16\" a 2\" (2 a 50 mm); NPT macho/fêmea 1/16\" a 2\"" },
      { label: "Faces de vedação", value: "plana, com ressalto, RTJ, macho ou fêmea" },
      { label: "Material", value: "aço inoxidável em todos os tamanhos; liga 400 em 1/4\", 3/8\" e 1/2\"" },
    ],
    pdfs: [
      {
        name: "Flanges adaptadoras HAM-LET — catálogo",
        href: `${dl}flanges-adaptadoras.pdf`,
        note: "PDF em inglês, com 4 páginas.",
      },
    ],
    cta: {
      title: "Precisa de flanges adaptadoras?",
      text: "Informe a norma do flange, a classe de pressão e a conexão. A equipe técnica indica o modelo.",
    },
  },

  "cilindro-de-amostragem": {
    intro: [
      "O cilindro de amostragem permite retirar uma amostra do processo em local remoto. Ele oferece contenção segura para armazenar e transportar a amostra até o laboratório de análise.",
      "A válvula agulha HAM-LET H-285, com disco de ruptura, foi projetada para ser montada nesses cilindros e protege contra sobrepressão, aliviando o fluido para a atmosfera.",
    ],
    highlights: [
      { title: "Amostra segura", text: "Coleta no ponto do processo e transporte até o laboratório com contenção segura." },
      { title: "Proteção contra sobrepressão", text: "A válvula agulha H-285 com disco de ruptura alivia o fluido para a atmosfera." },
    ],
    pdfs: [
      {
        name: "Cilindros de amostragem e válvula agulha com disco de ruptura",
        href: `${dl}cilindros-amostragem.pdf`,
        note: "PDF em inglês, com 4 páginas.",
      },
    ],
    cta: {
      title: "Precisa de cilindros de amostragem?",
      text: "Informe o volume, a pressão e o fluido. A equipe técnica indica o cilindro e a válvula.",
    },
  },

  "conexao-dupla-anilha": {
    intro: [
      "A conexão dupla anilha vem em materiais padrão como inox 316, latão e alloy 20, entre outros, e trabalha com pressões de até 6.000 psi.",
      "Oferece vedação ativa e é fácil de instalar.",
      "As duas anilhas têm funções individuais, de vedação e de cravamento, e a função de cada uma é otimizada.",
    ],
    highlights: [
      {
        title: "Anilha dianteira",
        text: "Cria a vedação contra o corpo da conexão e contra o diâmetro externo (DE) do tubo.",
      },
      {
        title: "Anilha traseira",
        text: "Ao girar a porca, faz a anilha dianteira avançar axialmente e aplica um cravamento radial eficiente no tubo.",
      },
    ],
    keyFacts: [
      { label: "Materiais padrão", value: "inox 316, latão, alloy 20, entre outros" },
      { label: "Pressão", value: "até 6.000 psi" },
      { label: "Vedação", value: "ativa, com instalação fácil" },
    ],
    pdfs: [
      {
        name: "Conexões de tubo LET-LOK® (dupla anilha), de 1/16\" a 2\"",
        href: `${dl}conexoes-let-lok-dupla-anilha.pdf`,
        note: "PDF em inglês, com 94 páginas.",
      },
    ],
    cta: {
      title: "Precisa de conexões dupla anilha?",
      text: "Informe o material, o diâmetro do tubo e a pressão. A equipe técnica indica a conexão.",
    },
  },
};
