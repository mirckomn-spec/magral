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
].sort((a, b) => b.startDate.localeCompare(a.startDate));

export function getEvent(slug: string) {
  return events.find((item) => item.slug === slug);
}
