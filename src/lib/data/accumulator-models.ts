import type { ModelDetails } from "./categories";

/** Conteúdo das páginas de modelo da categoria "Acumuladores hidráulicos". */
export const accumulatorModelDetails: Record<string, ModelDetails> = {
  "acumuladores-alta-pressao": {
    intro: [
      "Os acumuladores hidráulicos de bexiga para altas pressões foram projetados para sistemas hidráulicos de alta pressão e para os ambientes perigosos da indústria de petróleo e gás, além de outros ambientes agressivos.",
      "Atendem a uma ampla gama de aprovações e são feitos sob medida, com revestimentos especiais, classe IP e aprovações ATEX/Ex, por exemplo.",
      "Acessórios como blocos de segurança, discos de ruptura e conjuntos de carga permanente ajudam na instalação e na operação segura dos acumuladores em qualquer sistema hidráulico.",
    ],
    keyFacts: [
      { label: "Pressão de trabalho", value: "até 760 bar" },
      { label: "Material do corpo", value: "aço carbono ou aço inox (até 760 bar)" },
      { label: "Mercados", value: "óleo e gás; industrial" },
    ],
    highlights: [
      {
        title: "Aprovações internacionais e da indústria",
        text: "PED 2014/68/EU, EN 14359, ATEX, ASME VIII div. 1, SELO, CRN, AS1210, NR13, CUTR, DNV, BV Marine, ABS e GL.",
      },
      {
        title: "Testes rigorosos",
        text: "Testes de produto rigorosos e desenvolvimento contínuo.",
      },
      {
        title: "Materiais e conexões para qualquer sistema",
        text: "Grande variedade de materiais e conexões para atender a todos os sistemas hidráulicos.",
      },
    ],
    optionsTitle: "Mercados",
    options: ["Óleo e gás", "Industrial"],
    why: {
      title: "Aplicações típicas",
      items: [
        "Topside: sistemas de controle de intervenção e workover (IWOCS e WOCS)",
        "Topside: painéis de controle de cabeça de poço (WHCP)",
        "Topside: skids de injeção química",
        "Topside: sistemas de guincho e compensação de levantamento",
        "Topside: sistemas de pórticos, guindastes e unidades de potência hidráulica (HPUs)",
        "Submarino: prevenção de explosão (BOP), árvores de natal e manifolds",
        "Submarino: módulos de acumulador submarino (SAMs) e módulos de controle submarino (SCMs)",
        "Industrial: unidades hidráulicas (HPUs), máquinas de moldagem de plástico e prensas hidráulicas",
      ],
    },
    pdfs: [
      {
        name: "Folha técnica — acumuladores de alta pressão",
        href: "/downloads/acumuladores-alta-pressao.pdf",
        note: "Folha técnica em português, com 1 página.",
      },
    ],
    cta: {
      title: "Precisa de um acumulador de alta pressão?",
      text: "Informe a pressão de trabalho, o volume, o fluido e as aprovações exigidas. A equipe técnica indica o modelo.",
    },
  },

  "acumulador-pistao": {
    intro: [
      "Os acumuladores de pistão fornecidos pela MAGRAL, ao contrário dos modelos de bexiga, têm um êmbolo interno que separa o gás do fluido. A pressurização acontece quando o pistão age sobre o fluido e comprime o gás.",
      "O sistema de vedação é definido pelos dados da aplicação: temperatura, pressão de trabalho e tipo de fluido. São usados com frequência em trabalhos extremos, com grandes pressões, variações de temperatura e fluidos agressivos, e são fabricados a partir de tubo com acabamento brunido internamente, em tolerância de precisão.",
      "A grande vantagem desse tipo de acumulador é o volume útil, que pode chegar a 100% da capacidade interna. Normalmente se liga à linha uma bateria de acumuladores de nitrogênio, que recebe o volume de gás e deixa toda a capacidade do acumulador para o fluido.",
    ],
    highlights: [
      { title: "Êmbolo como separador", text: "Separa o gás do fluido sem bexiga." },
      { title: "Até 100% do volume útil", text: "Com uma bateria de nitrogênio ligada à linha, toda a capacidade interna fica disponível para o fluido." },
      { title: "Para serviços severos", text: "Grandes pressões, variações de temperatura e fluidos agressivos." },
    ],
    keyFacts: [
      { label: "Pressão de trabalho", value: "até 20.000 psi (1.300 bar)" },
      { label: "Volumes padrão", value: "até 300 litros" },
      { label: "Materiais padrão", value: "aço carbono ou aço inox" },
      { label: "Tratamentos", value: "pintura epóxi, níquel químico ou conforme o projeto" },
    ],
    pdfs: [
      {
        name: "Folha técnica — acumulador pistão",
        href: "/downloads/acumuladores-pistao.pdf",
        note: "Folha técnica em português, com 2 páginas.",
      },
    ],
    cta: {
      title: "Precisa de um acumulador de pistão?",
      text: "Informe a pressão, o volume, a temperatura e o fluido. A equipe técnica define o modelo e o sistema de vedação.",
    },
  },

  "acumulador-ibv-ebv": {
    intro: [
      "Os acumuladores de bexiga EBV/IBV fornecidos pela MAGRAL são uma solução confiável e eficiente para proteção contra golpe de aríete, expansão térmica, armazenamento de energia e amortecimento de pulsação.",
      "Para armazenamento de energia e expansão térmica, há uma solução de alto volume, de até 4.000 litros, desenvolvida especialmente para esse uso.",
      "O EBV padrão tem porta de fluido com rosca fêmea ou, como opção, porta de fluido com flange, em diferentes padrões de flange.",
    ],
    highlights: [
      { title: "Para sistemas de baixa pressão", text: "Projetados para sistemas de fluidos de baixa pressão." },
      { title: "Mercados", text: "Energia, processo, naval e petróleo e gás." },
      { title: "Golpe de aríete e expansão térmica", text: "Também armazenam energia e amortecem pulsação." },
    ],
    keyFacts: [
      { label: "Volumes", value: "de 0,5 a 575 litros (versão especial de alto volume: até 4.000 litros)" },
      { label: "Aço carbono", value: "20 a 80 bar" },
      { label: "Aço inoxidável", value: "20 a 40 bar" },
      { label: "Porta de fluido", value: "rosca fêmea ou flange (opcional)" },
    ],
    pdfs: [
      {
        name: "Catálogo — acumuladores de bexiga série EBV",
        href: "/downloads/acumuladores-ibv-ebv.pdf",
        note: "PDF em inglês, com 23 páginas: série EBV até 80 bar, linha de acumuladores, acessórios e peças.",
      },
    ],
    cta: {
      title: "Precisa de um acumulador EBV/IBV?",
      text: "Informe o fluido, a pressão de trabalho, o volume e a aplicação. A equipe técnica indica o modelo.",
    },
  },

  "acumulador-aco-inox": {
    intro: [
      "Os acumuladores em aço inoxidável fornecidos pela MAGRAL são indicados para sistemas em que o aço carbono não resiste: fluidos corrosivos, atmosferas agressivas, ambientes marinhos e processos químicos.",
      "O aço inox protege o corpo contra a corrosão externa e interna e ajuda a manter a pureza do fluido. Está disponível nas famílias de bexiga e de pistão, e a escolha do tipo depende da pressão, do volume e do fluido de cada sistema.",
    ],
    highlights: [
      { title: "Resistência à corrosão", text: "Corpo em aço inox para fluidos corrosivos, ambientes agressivos e aplicações marítimas." },
      { title: "Linha de baixa pressão", text: "Acumuladores EBV em aço inoxidável de 20 a 40 bar." },
      { title: "Linha de alta pressão", text: "Acumuladores de alta pressão em aço inox até 760 bar." },
      { title: "Sob medida", text: "Aprovações, conexões e acabamentos conforme o projeto." },
    ],
    keyFacts: [
      { label: "EBV em aço inox", value: "20 a 40 bar" },
      { label: "Alta pressão em aço inox", value: "até 760 bar" },
      { label: "Tipos", value: "bexiga e pistão" },
    ],
    cta: {
      title: "Precisa de um acumulador em aço inox?",
      text: "Informe o fluido, a pressão de trabalho, o volume e o ambiente de instalação. A equipe técnica indica o modelo.",
    },
  },

  "amortecedor-pulsacao": {
    intro: [
      "Os amortecedores de pulsação fornecidos pela MAGRAL minimizam os pulsos de bombas em sistemas com bombas de deslocamento positivo e em outras aplicações em que o sistema hidráulico gera pulsos.",
    ],
    highlights: [
      {
        title: "Menos danos à tubulação e à instrumentação",
        text: "Removem picos de pressão, protegem tubulações e instrumentos, entregam fluxo contínuo e constante, e reduzem ruído e cavitação no sistema.",
      },
      { title: "Dosagem precisa", text: "Dispersão precisa dos produtos bombeados." },
      { title: "Instrumentação mais confiável", text: "Mais confiabilidade e precisão da instrumentação do sistema." },
      { title: "Projetos sob medida", text: "Adaptados às necessidades do cliente." },
    ],
    keyFacts: [
      { label: "Volumes", value: "de 0,1 a 5 litros" },
      { label: "Pressão de trabalho", value: "300 a 690 bar" },
      { label: "Material padrão", value: "aço inox 316" },
    ],
    optionsTitle: "Setores de aplicação",
    options: ["Petróleo e gás", "Industrial", "Processamento industrial e químico"],
    why: {
      title: "Aplicações típicas",
      items: ["Sistemas de bombas dosadoras", "Skids e sistemas de injeção química", "Equipamentos de testes"],
    },
    pdfs: [
      {
        name: "Folha técnica — amortecedor de pulsação",
        href: "/downloads/acumuladores-amortecedor-pulsacao.pdf",
        note: "Folha técnica em português, com 3 páginas.",
      },
    ],
    cta: {
      title: "Precisa de um amortecedor de pulsação?",
      text: "Informe a vazão da bomba, a pressão, o fluido e o volume desejado. A equipe técnica indica o modelo.",
    },
  },

  "bloco-seguranca": {
    intro: [
      "O novo bloco de segurança SB para acumulador foi projetado para aplicações industriais. Ele protege os acumuladores contra picos de pressão, conforme a PED 2014/68/UE, e inclui válvula de alívio de pressão com marcação CE.",
      "A nova linha tem projeto otimizado para compactação e instalação fácil, substitui a antiga série DI e todas as gamas anteriores, ajuda a cumprir as normas de vasos de pressão e facilita a manutenção.",
    ],
    highlights: [
      { title: "Válvula de segurança ajustada e selada", text: "Proteção contra picos de pressão." },
      { title: "Tamanhos compactos", text: "Tamanhos 10, 20 e 32 cobrem todas as demandas de aplicação." },
      { title: "Conexão hidráulica", text: "Com flange ou conector no tamanho 32." },
      { title: "Montagem direta", text: "Montagem direta no acumulador pela porta de fluido SAE, no tamanho 32." },
      { title: "Zincado", text: "Ótima resistência à corrosão, conforme a ISO 9227." },
      { title: "Controle de drenagem", text: "Manual ou, como opção, elétrico." },
      { title: "Com ou sem conector de acumulador", text: "Disponível nas duas versões." },
      { title: "Processo aprovado de ajuste", text: "Ajustes da válvula limitadora de pressão em processo aprovado." },
    ],
    keyFacts: [
      { label: "Pressão de trabalho", value: "até 350 bar" },
      { label: "Tamanhos", value: "10, 20 e 32" },
      { label: "Norma", value: "PED 2014/68/UE, válvula com marcação CE" },
      { label: "Substitui", value: "a antiga série DI" },
    ],
    pdfs: [
      {
        name: "Folha técnica — bloco de segurança para acumulador",
        href: "/downloads/acumuladores-bloco-seguranca-1.pdf",
        note: "Folha com 1 página.",
      },
      {
        name: "Catálogo — bloco de segurança série SB",
        href: "/downloads/acumuladores-bloco-seguranca-2.pdf",
        note: "PDF em inglês, com 34 páginas: série SB para pressões de trabalho de até 350 bar.",
      },
    ],
    cta: {
      title: "Precisa de um bloco de segurança?",
      text: "Informe a pressão de trabalho, o tamanho do acumulador e o tipo de conexão. A equipe técnica indica o modelo.",
    },
  },

  "suportes-abracadeiras": {
    intro: [
      "Os suportes e as abraçadeiras distribuídos pela MAGRAL foram projetados para sustentar os acumuladores com segurança, na posição vertical ou horizontal.",
      "Estão disponíveis para todos os pesos e tamanhos de acumulador, inclusive de bexiga, pistão e diafragma, e podem ser feitos para ambientes hostis, com revestimentos protetores.",
    ],
    highlights: [
      {
        title: "Faixa de amortecimento de borracha",
        text: "As abraçadeiras vêm com uma faixa de borracha que protege o casco e qualquer revestimento protetor.",
      },
      {
        title: "Aço carbono zincado",
        text: "Padrão em aço carbono com proteção zincada. Borracha EPDM e NBR disponíveis; aço inoxidável sob consulta.",
      },
      {
        title: "Só para aplicações estacionárias",
        text: "Para acumuladores em aplicações dinâmicas, como rotação, fale com a MAGRAL para suportes especiais.",
      },
    ],
    pdfs: [
      {
        name: "Folha técnica — suportes e abraçadeiras",
        href: "/downloads/acumuladores-suportes-abracadeiras.pdf",
        note: "Folha técnica em português.",
      },
    ],
    cta: {
      title: "Precisa de suportes ou abraçadeiras?",
      text: "Informe o tipo e o diâmetro do acumulador, a posição de montagem e o ambiente. A equipe técnica indica o modelo.",
    },
  },

  "acessorios-especiais": {
    intro: [
      "Verificador constante de pressão de N2.",
      "De instalação simples e totalmente seguro, ele permite ao operador verificar a pressão de nitrogênio da bexiga do acumulador hidráulico sem nenhuma desmontagem, porque foi projetado para ficar conectado ao equipamento de forma permanente.",
    ],
    highlights: [
      { title: "Corpo em aço inox", text: "Resistente à corrosão." },
      { title: "Conexão sob medida", text: "Fornecida de acordo com o acumulador e com o carregador de nitrogênio." },
      { title: "Manômetro com glicerina", text: "O verificador acompanha manômetro com glicerina." },
    ],
    keyFacts: [{ label: "Pressão de trabalho", value: "até 3.000 psi (pressões maiores sob consulta)" }],
    pdfs: [
      {
        name: "Folha técnica — verificador constante de pressão de N2",
        href: "/downloads/acumuladores-acessorios-especiais.pdf",
        note: "Folha técnica em português, com propriedades e exemplo de instalação.",
      },
    ],
    cta: {
      title: "Precisa de um verificador de pressão de N2?",
      text: "Informe o modelo do acumulador e a pressão de pré-carga. A equipe técnica indica a conexão e o conjunto.",
    },
  },

  "carregador-nitrogenio": {
    intro: [
      "O carregador de nitrogênio Olaer é um instrumento indispensável para verificar, ajustar ou encher com nitrogênio a maioria dos acumuladores hidráulicos do mercado.",
      "Ele facilita a manutenção, o controle e a leitura da pré-carga de N2 nos acumuladores.",
    ],
    why: {
      title: "Notas importantes",
      items: [
        "Em sistemas regulares, embora as perdas sejam mínimas, recomenda-se uma leitura mensal da pré-carga, para garantir a durabilidade e o desempenho do produto e de seus componentes.",
        "Uma pré-carga menor que a prevista em projeto pode danificar a bexiga ou a membrana, reduzindo a durabilidade ou causando o rompimento imediato. Em acumuladores de pistão, contribui diretamente para as batidas do êmbolo contra a tampa.",
        "O excesso de pré-carga de nitrogênio não causa problema nem dano operacional ao acumulador de bexiga ou de pistão, mas faz com que ele não cumpra corretamente a função no circuito, e isso pode danificar o sistema, conforme a aplicação.",
      ],
    },
    pdfs: [
      {
        name: "Tabela de dimensões e conexões por código",
        href: "/downloads/acumuladores-carregador-nitrogenio-1.pdf",
        note: "Tabela com códigos de conexão (U1, U3, U4, U6, AMN, AMP e outros) e dimensões.",
      },
      {
        name: "Folha técnica — carregador de nitrogênio universal",
        href: "/downloads/acumuladores-carregador-nitrogenio-2.pdf",
        note: "Folha técnica em português, com 4 páginas.",
      },
    ],
    cta: {
      title: "Precisa de um carregador de nitrogênio?",
      text: "Informe o modelo do acumulador e a pressão de pré-carga. A equipe técnica indica o kit e as conexões.",
    },
  },

  "balao-reservatorio": {
    intro: [
      "As bexigas para acumuladores hidráulicos fornecidas pela MAGRAL funcionam como elemento de separação entre o fluido e o gás do acumulador.",
      "O produto é fabricado em dois modelos: Padrão e Stub End (tipo Nippon, para acumuladores com reparo pela parte superior). As roscas de conexão de gás podem ser de aço carbono ou aço inox, com válvula embutida ou válvula de alta pressão roscada.",
    ],
    optionsTitle: "Materiais padrão de fabricação",
    options: [
      "Buna N (nitrílica)",
      "EPDM",
      "Borracha natural",
      "Borracha neoprene",
      "Borracha butil",
      "Borracha Viton A/B",
    ],
    keyFacts: [
      { label: "Modelos", value: "Padrão e Stub End (tipo Nippon)" },
      { label: "Rosca de gás", value: "aço carbono ou aço inox" },
      { label: "Válvula", value: "embutida ou de alta pressão roscada" },
    ],
    pdfs: [
      {
        name: "Folha técnica — balão reservatório (bexiga) 1",
        href: "/downloads/acumuladores-balao-reservatorio-1.pdf",
        note: "Folha técnica em português.",
      },
      {
        name: "Tabelas — balão reservatório Padrão e Nippon",
        href: "/downloads/acumuladores-balao-reservatorio-2.pdf",
        note: "Código de pedido, versões, pressões de 1.000 a 6.000 psi e tabela de capacidades (UBN).",
      },
      {
        name: "Folha técnica — balão reservatório (bexiga) 3",
        href: "/downloads/acumuladores-balao-reservatorio-3.pdf",
        note: "Folha de 1 página.",
      },
      {
        name: "Folha técnica — balão reservatório (bexiga) 4",
        href: "/downloads/acumuladores-balao-reservatorio-4.pdf",
        note: "Folha técnica em português.",
      },
      {
        name: "Composição das partes — acumulador hidráulico de bexiga",
        href: "/downloads/acumuladores-balao-reservatorio-5.pdf",
        note: "Ilustração e lista de itens: kit completo, bexiga com válvula, válvula de gás de alta pressão, tampa, válvula hidráulica, anel bipartido, bujão e outros.",
      },
      {
        name: "Folha técnica — balão reservatório (bexiga) 6",
        href: "/downloads/acumuladores-balao-reservatorio-6.pdf",
        note: "Folha técnica em português, com 3 páginas.",
      },
    ],
    cta: {
      title: "Precisa de um balão reservatório (bexiga)?",
      text: "Informe o modelo do acumulador, o volume, o fluido e a temperatura. A equipe técnica indica o material e o tipo.",
    },
  },

  "tipo-membrana": {
    intro: [
      "Os fluidos são praticamente incompressíveis e, por isso, não armazenam energia de pressão. A compressibilidade de um gás é o que os acumuladores hidráulicos usam para armazenar fluido.",
      "Os acumuladores de diafragma fornecidos pela MAGRAL funcionam com base nesse princípio e usam nitrogênio como meio compressível. Eles têm uma seção de fluido e uma seção de gás, com o diafragma como elemento de separação estanque ao gás.",
      "A seção de fluido fica ligada ao circuito hidráulico. Quando a pressão sobe, o acumulador absorve fluido e comprime o gás. Quando a pressão cai, o gás comprimido se expande e devolve o fluido armazenado ao circuito.",
      "Na base do diafragma há uma placa de válvula. Ela fecha a saída hidráulica quando o acumulador está totalmente vazio e evita danos ao diafragma.",
    ],
    highlights: [
      { title: "Nitrogênio como meio compressível", text: "O gás é comprimido quando a pressão do circuito sobe." },
      { title: "Diafragma estanque ao gás", text: "Separa a seção de fluido da seção de gás." },
      { title: "Placa de válvula na base", text: "Fecha a saída hidráulica com o acumulador vazio e protege o diafragma." },
    ],
    pdfs: [
      {
        name: "Folha técnica — acumuladores de membrana",
        href: "/downloads/acumuladores-tipo-membrana-1.pdf",
        note: "Folha técnica em português, com 5 páginas.",
      },
      {
        name: "Folha técnica — acumuladores de membrana (complementar)",
        href: "/downloads/acumuladores-tipo-membrana-2.pdf",
        note: "Folha de 1 página.",
      },
    ],
    cta: {
      title: "Precisa de um acumulador de membrana?",
      text: "Informe o volume, a pressão de trabalho e o fluido. A equipe técnica indica o modelo.",
    },
  },
};
