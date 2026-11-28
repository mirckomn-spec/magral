export type SupportedEntity = {
  slug: string;
  name: string;
  /** Texto curto sobre o reconhecimento recebido ou a entidade. */
  text: string;
  image: { src: string; alt: string; width: number; height: number };
};

export const sustainabilityHero = {
  src: "/sustentabilidade/sustentabilidade.jpg",
  alt: "Crianças segurando uma muda de planta, representando o compromisso com o futuro",
  width: 770,
  height: 440,
};

export const sustainabilityIntro = [
  "Bem-vindo à nossa página de Responsabilidade Social e Sustentabilidade.",
  "Aqui na MAGRAL, estamos comprometidos em fazer a diferença não só na comunidade, mas também no meio ambiente.",
  "Acreditamos que é nossa responsabilidade promover um mundo melhor para as gerações futuras. Ao longo dos anos, dedicamos recursos e esforços a iniciativas sociais, ambientais e de sustentabilidade, com o objetivo de gerar um impacto positivo na sociedade e no planeta.",
  "Abaixo, você encontra uma visão geral de nossas ações, parcerias e projetos, representados pelos selos e certificados das entidades que apoiamos.",
  "Convidamos você a conhecer nossas iniciativas. Juntos, vamos construir um futuro mais sustentável e inclusivo para todos.",
];

export const supportedEntities: SupportedEntity[] = [
  {
    slug: "aacd",
    name: "AACD",
    text: "Certificado de Empresa Mantenedora da AACD (Associação de Assistência à Criança Deficiente), instituição que atende pessoas com deficiência física de todo o Brasil e trabalha pela reabilitação e pela inclusão social.",
    image: {
      src: "/sustentabilidade/aacd.jpg",
      alt: "Certificado de Empresa Mantenedora da AACD entregue à MAGRAL",
      width: 770,
      height: 578,
    },
  },
  {
    slug: "graacc",
    name: "GRAACC",
    text: "Certificado dos 30 anos do GRAACC, que reconhece a MAGRAL como apoiadora do tratamento de excelência a crianças e adolescentes com câncer.",
    image: {
      src: "/sustentabilidade/graacc.jpg",
      alt: "Certificado dos 30 anos do GRAACC entregue à MAGRAL",
      width: 770,
      height: 578,
    },
  },
  {
    slug: "abrinq",
    name: "Fundação Abrinq",
    text: "Reconhecimento de 2023 da Fundação Abrinq pelo compromisso da MAGRAL com a defesa dos direitos das crianças e dos adolescentes no Brasil.",
    image: {
      src: "/sustentabilidade/abrinq.jpg",
      alt: "Reconhecimento de 2023 da Fundação Abrinq entregue à MAGRAL",
      width: 770,
      height: 578,
    },
  },
  {
    slug: "legiao-mirim",
    name: "Legião Mirim",
    text: "Placa do selo \"Empresa Parceira\", de novembro de 2019, que reconhece a MAGRAL como socialmente responsável pela inserção do jovem aprendiz no mercado de trabalho.",
    image: {
      src: "/sustentabilidade/legiao-mirim.jpg",
      alt: "Placa do selo Empresa Parceira da Legião Mirim de Vila Prudente",
      width: 770,
      height: 578,
    },
  },
  {
    slug: "nacac",
    name: "NACAC",
    text: "O NACAC (Núcleo de Amparo a Crianças e Adultos com Câncer), de Santos, mantém um bazar solidário e conta com o apoio da MAGRAL.",
    image: {
      src: "/sustentabilidade/nacac.jpg",
      alt: "Fachada da sede do NACAC, com o Bazar Solidário",
      width: 770,
      height: 578,
    },
  },
];
