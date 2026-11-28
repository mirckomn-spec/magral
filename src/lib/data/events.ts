export type EventPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type EventItem = {
  slug: string;
  /** Nome curto exibido na tabela e no título da página. */
  name: string;
  /** Datas no formato AAAA-MM-DD. */
  startDate: string;
  endDate: string;
  location: string;
  /** Estande da MAGRAL no evento, quando houver. */
  stand?: string;
  /** Frase curta exibida abaixo do card na listagem. */
  tagline: string;
  /** Imagem de capa (banner do evento). */
  cover: EventPhoto;
  /** Fotos do evento. */
  photos: EventPhoto[];
  /** Vídeo do evento, quando houver. */
  video?: { src: string; title: string };
  /** Links externos, como credenciamento. */
  links?: { label: string; href: string }[];
  body: string[];
};

const months = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

function parts(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month, day };
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/** Ex.: 06/05/2025 */
export function formatShortDate(iso: string) {
  const { year, month, day } = parts(iso);
  return `${pad(day)}/${pad(month)}/${year}`;
}

/** Ex.: "06 a 10 de Maio de 2025" ou "28 de Maio a 02 de Junho de 2025". */
export function formatEventPeriod(startIso: string, endIso: string) {
  const start = parts(startIso);
  const end = parts(endIso);
  if (startIso === endIso) return `${pad(start.day)} de ${months[start.month - 1]} de ${start.year}`;
  if (start.year === end.year && start.month === end.month) {
    return `${pad(start.day)} a ${pad(end.day)} de ${months[end.month - 1]} de ${end.year}`;
  }
  return `${pad(start.day)} de ${months[start.month - 1]} a ${pad(end.day)} de ${months[end.month - 1]} de ${end.year}`;
}

export const events: EventItem[] = [
  {
    slug: "expomafe-2025",
    name: "EXPOMAFE 2025",
    startDate: "2025-05-06",
    endDate: "2025-05-10",
    location: "São Paulo Expo — São Paulo/SP",
    tagline: "O futuro da indústria",
    cover: {
      src: "/news/expomafe-2025.jpg",
      alt: "EXPOMAFE 2025 — Feira Internacional de Máquinas-Ferramenta e Automação Industrial",
      width: 576,
      height: 304,
    },
    photos: [
      {
        src: "/news/expomafe-2025-palestra.jpg",
        alt: "Abertura de palestra na EXPOMAFE 2025",
        width: 430,
        height: 200,
      },
    ],
    body: [
      "A EXPOMAFE – Feira Internacional de Máquinas-Ferramenta e Automação Industrial é considerada a maior e mais completa feira da indústria metalmecânica da América Latina. A edição de 2025 aconteceu de 6 a 10 de maio, no São Paulo Expo, e reuniu empresas, especialistas e profissionais do setor para apresentar as principais inovações tecnológicas da indústria.",
      "A feira foi promovida pela ABIMAQ (Associação Brasileira da Indústria de Máquinas e Equipamentos) e organizada pela Informa Markets. Teve mais de 1.100 marcas expositoras e um público de mais de 65 mil visitantes, o que a consolidou como um dos principais encontros industriais do continente.",
      "Durante os cinco dias de evento, os visitantes conheceram lançamentos em máquinas-ferramenta, automação industrial, robótica, manufatura avançada, digitalização de processos e tecnologias da Indústria 4.0. Além da exposição de equipamentos e soluções, a feira ofereceu palestras, demonstrações tecnológicas e espaços de networking, que estimularam a geração de negócios e a troca de conhecimento entre empresas, fornecedores e profissionais da indústria.",
      "A EXPOMAFE tem papel estratégico no desenvolvimento industrial do Brasil: apresenta tendências globais, estimula a modernização das fábricas e fortalece a competitividade do setor de máquinas e equipamentos.",
    ],
  },
  {
    slug: "nt-expo-2025",
    name: "NT EXPO 2025",
    startDate: "2025-04-22",
    endDate: "2025-04-24",
    location: "Distrito Anhembi — São Paulo/SP",
    stand: "C092",
    tagline: "Como o evento mais visitado da América do Sul…",
    cover: {
      src: "/news/nt-expo-2025.jpg",
      alt: "NT EXPO 2025 — Trilhando o futuro da cadeia de transporte ferroviário",
      width: 576,
      height: 304,
    },
    photos: [
      {
        src: "/news/nt-expo-2025-equipe.jpg",
        alt: "Equipe MAGRAL no estande da NT EXPO 2025",
        width: 430,
        height: 200,
      },
    ],
    body: [
      "A NT Expo é o evento mais visitado da América do Sul e a principal referência na apresentação de inovações, tecnologias, produtos e serviços para o setor ferroviário. Ela reuniu em um único ambiente os principais tomadores de decisão, líderes empresariais, formadores de tendências, gestores de políticas públicas, engenheiros e compradores.",
      "Com um pavilhão de exposições moderno e totalmente renovado, excelente localização e várias opções de acesso, o evento recebeu mais de 150 marcas expositoras e 5.000 visitantes ao longo de três dias intensos de atividades.",
    ],
  },
  {
    slug: "rog-e-2024",
    name: "ROG.e 2024",
    startDate: "2024-09-23",
    endDate: "2024-09-26",
    location: "Rio de Janeiro/RJ",
    stand: "J37",
    tagline: "Conectando energias",
    cover: {
      src: "/news/rog-e-2024.jpg",
      alt: "ROG.e — Conectando energias",
      width: 576,
      height: 304,
    },
    photos: [],
    body: [
      "A Rio Oil & Gas, um dos maiores eventos de energia do mundo, se transformou e passou a se chamar ROG.e.",
      "A nova edição trouxe novos conteúdos, eixos temáticos, participantes e conversas, e muita energia para transformar o setor e avançar em conjunto. A proposta do evento foi conectar o hoje com o amanhã.",
      "O ROG.e aconteceu de 23 a 26 de setembro de 2024, no Rio de Janeiro.",
    ],
  },
  {
    slug: "offshore-2024",
    name: "SP OFFSHORE 2024",
    startDate: "2024-06-11",
    endDate: "2024-06-12",
    location: "Blue Med Centro de Convenções — Santos/SP",
    tagline: "1º Congresso sobre oportunidades na indústria offshore do litoral paulista",
    cover: {
      src: "/news/offshore-2024.jpg",
      alt: "SP Offshore 2024 — MAGRAL Hidráulica e Pneumática",
      width: 576,
      height: 304,
    },
    photos: [],
    body: [
      "O SP Offshore é um evento inovador e inédito, criado para promover um mercado novo e promissor: o offshore do litoral paulista, voltado a atender às demandas da Bacia de Santos. A conferência foi realizada nos dias 11 e 12 de junho, em Santos, e foi um marco para a indústria.",
      "A região, decisiva para atender à Bacia de Santos, tem enorme potencial de desenvolvimento econômico e tecnológico para o Estado. Com investimentos contínuos, o litoral paulista está bem posicionado para se consolidar como uma área promissora para novos negócios, com oportunidades importantes para reduzir custos, riscos, emissões e prazos nas operações de logística offshore.",
      "As oportunidades desse mercado foram apresentadas em palestras, painéis de discussão, arena de inovação e rodadas de negócios, em um ambiente ideal para networking, que atraiu os principais protagonistas e investidores do setor. O SP Offshore tratou de temas centrais como segurança, desafios logísticos, inovação, tecnologia e sustentabilidade.",
    ],
  },
  {
    slug: "feimec-2024",
    name: "FEIMEC 2024",
    startDate: "2024-05-07",
    endDate: "2024-05-11",
    location: "São Paulo Expo — São Paulo/SP",
    stand: "H-80",
    tagline: "Feira Internacional de Máquinas e Equipamentos",
    cover: {
      src: "/news/feimec-2024.png",
      alt: "FEIMEC 2024 — Feira Internacional de Máquinas e Equipamentos, de 7 a 11 de maio",
      width: 576,
      height: 304,
    },
    photos: [
      {
        src: "/news/feimec-2024-painel.png",
        alt: "Painel de abertura da FEIMEC 2024, de 7 a 11 de maio",
        width: 430,
        height: 200,
      },
    ],
    video: {
      src: "/news/feimec-2024.mp4",
      title: "Vídeo da FEIMEC 2024",
    },
    links: [
      {
        label: "Credenciamento FEIMEC",
        href: "https://www.feimec.com.br/pt/credenciamento.html",
      },
    ],
    body: [
      "A Feira Internacional de Máquinas e Equipamentos é o principal evento do setor. A edição de 2024 aconteceu de 7 a 11 de maio, no São Paulo Expo. Com tendências e tecnologia para a indústria, a FEIMEC reuniu a cadeia industrial em um só lugar.",
      "Além do showroom com equipamentos de última geração, a feira promoveu o Circuito Experience, uma oportunidade de testar e operar as máquinas de transporte interno de cargas.",
      "O credenciamento pode ser feito no site da feira.",
    ],
  },
  {
    slug: "expomafe-2023",
    name: "EXPOMAFE 2023",
    startDate: "2023-05-09",
    endDate: "2023-05-13",
    location: "São Paulo Expo — Rod. dos Imigrantes, km 1,5",
    stand: "L014",
    tagline: "A maior e mais completa feira do setor na América Latina",
    cover: {
      src: "/news/expomafe-2023.png",
      alt: "EXPOMAFE — Feira Internacional de Máquinas-Ferramenta e Automação Industrial",
      width: 576,
      height: 304,
    },
    photos: [],
    body: [
      "A maior e mais completa feira do setor na América Latina foi um sucesso. Ela reúne tecnologias inovadoras e os principais lançamentos para os profissionais da indústria.",
      "A EXPOMAFE é uma iniciativa da Associação Brasileira da Indústria de Máquinas e Equipamentos (ABIMAQ). Apresentou os avanços tecnológicos mais recentes e as principais tendências globais dos segmentos da cadeia produtiva do metal.",
      "A terceira edição foi realizada de 9 a 13 de maio de 2023, no São Paulo Expo, na Rodovia dos Imigrantes, km 1,5, descrito como o pavilhão de exposições mais moderno da América Latina. Foi palco de tecnologia apresentada em primeira mão por mais de 900 marcas nacionais e internacionais de toda a cadeia produtiva da indústria.",
    ],
  },
  {
    slug: "rio-oil-gas-2018",
    name: "RIO OIL & GÁS",
    startDate: "2018-10-24",
    endDate: "2018-10-28",
    location: "Riocentro — Rio de Janeiro/RJ",
    stand: "I42",
    tagline: "19ª edição, a Rio Oil & Gas",
    cover: {
      src: "/news/rio-oil-gas-2018.png",
      alt: "Rio Oil & Gas 2018 — Expo and Conference, no Rio de Janeiro",
      width: 698,
      height: 383,
    },
    photos: [
      {
        src: "/news/rio-oil-gas-2018-estande.png",
        alt: "Estande da MAGRAL na Rio Oil & Gas",
        width: 430,
        height: 200,
      },
    ],
    links: [{ label: "Site da Rio Oil & Gas", href: "https://www.riooilgas.com.br/" }],
    body: [
      "Na 19ª edição, a Rio Oil & Gas recebeu mais de 42 mil visitantes. Eles acompanharam cerca de 1.000 apresentações em sessões, fóruns e arenas, e visitaram os estandes de 480 marcas expositoras, que geraram negócios e investimentos futuros.",
      "As novidades desta edição, como eventos paralelos que trouxeram novos públicos e a expansão do congresso para assuntos transversais, foram bem recebidas.",
      "O clima no evento foi de crescimento, evolução e dinamismo. A retomada do setor apareceu em cada detalhe.",
      "Para o futuro, a estimativa apresentada foi uma produção de óleo e gás de 6,4 milhões de barris de petróleo por dia em 2030, mais que o dobro do patamar da época. Também se estimou a criação de mais 400 mil empregos e uma arrecadação, em todas as esferas da federação, de mais de 160 bilhões de reais ao ano, destinada a ações de bem-estar da população.",
      "A organização agradeceu a quem fez desta uma edição memorável e convidou o público para a 20ª edição, em 2020.",
    ],
  },
  {
    slug: "feira-mecanica-2016",
    name: "31ª Feira Internacional da Mecânica – 2016",
    startDate: "2016-05-17",
    endDate: "2016-05-21",
    location: "Centro de Exposições do Anhembi — São Paulo/SP",
    tagline: "A MAGRAL marcou presença em mais uma feira…",
    cover: {
      src: "/news/feira-mecanica-2016.png",
      alt: "Estande da MAGRAL na 31ª Feira Internacional da Mecânica, em 2016",
      width: 770,
      height: 578,
    },
    photos: [
      {
        src: "/news/feira-mecanica-2016-estande.png",
        alt: "Estande da MAGRAL na 31ª Feira Internacional da Mecânica, com as divisões Motion Control e Fluid Control",
        width: 430,
        height: 200,
      },
    ],
    body: [
      "De 17 a 21 de maio de 2016, o Centro de Exposições do Anhembi, em São Paulo, recebeu a 31ª Feira Internacional da Mecânica. A MAGRAL marcou presença com estande das divisões Motion Control e Fluid Control.",
      "A feira apresentou máquinas industriais, equipamentos e matéria-prima, reunindo as principais empresas do setor e compradores em busca de lançamentos, tecnologia e negócios. Cerca de 2.100 marcas participaram, com foco na inovação e na produtividade que a Indústria 4.0 pode proporcionar.",
      "Nos cinco dias, cerca de 76.500 pessoas circularam pelo pavilhão, entre elas mais de 1.100 compradores internacionais de 71 países. Mais de 40 mil compradores visitaram a feira e, pela primeira vez, receberam recomendações personalizadas de produtos e empresas pelo aplicativo e pelo site da Mecânica.",
    ],
  },
].sort((a, b) => b.startDate.localeCompare(a.startDate));

export const eventsPerPage = 4;

export function getEvent(slug: string) {
  return events.find((item) => item.slug === slug);
}
