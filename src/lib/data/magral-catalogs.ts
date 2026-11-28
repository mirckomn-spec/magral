export type MagralCatalog = {
  slug: string;
  title: string;
  cover: { src: string; alt: string; width: number; height: number };
  /** Caminho do PDF. Enquanto não houver, o card leva ao contato. */
  pdf?: string;
};

function cover(file: string, alt: string) {
  return { src: `/catalogos/magral/${file}.jpg`, alt: `Capa do catálogo ${alt}`, width: 230, height: 260 };
}

export const magralCatalogs: MagralCatalog[] = [
  {
    slug: "aplicacao-ferroviaria",
    title: "Aplicação Ferroviária",
    cover: {
      src: "/catalogos/magral/aplicacao-ferroviaria-capa.jpg",
      alt: "Capa do catálogo Aplicação Ferroviária — amortecimento e atuação pneumática",
      width: 230,
      height: 260,
    },
    pdf: "/downloads/catalogo-magral-aplicacao-ferroviaria.pdf",
  },
  {
    slug: "unidades-sistemas-hidraulicos",
    title: "Unidades e Sistemas Hidráulicos",
    cover: cover("unidades-sistemas-hidraulicos", "Unidades e Sistemas de Potência Hidráulicas e Pneumáticas"),
    pdf: "/downloads/catalogo-magral-unidades-sistemas.pdf",
  },
  {
    slug: "portfolio-english",
    title: "Portfólio MAGRAL (English)",
    cover: cover("portfolio-english", "Portfólio MAGRAL em inglês"),
    pdf: "/downloads/catalogo-magral-portfolio-english.pdf",
  },
  {
    slug: "instrumentacao-ham-let",
    title: "Instrumentação HAM-LET",
    cover: cover("instrumentacao-ham-let", "Instrumentação HAM-LET — componentes e soluções"),
    pdf: "/downloads/catalogo-magral-instrumentacao.pdf",
  },
  {
    slug: "amortecedores-impacto",
    title: "Amortecedores de Impacto",
    cover: cover("amortecedores-impacto", "Amortecedores Hidráulicos para Impacto"),
    pdf: "/downloads/catalogo-magral-amortecedores-impacto.pdf",
  },
  {
    slug: "equipamentos-fluid-control",
    title: "Equipamentos Div. Fluid Control",
    cover: cover("equipamentos-fluid-control", "Equipamentos da Divisão Fluid Control"),
    pdf: "/downloads/catalogo-magral-equipamentos-fluid.pdf",
  },
  {
    slug: "portfolio-portugues",
    title: "Portfólio MAGRAL (Português)",
    cover: cover("portfolio-portugues", "Portfólio MAGRAL em português"),
    pdf: "/downloads/catalogo-magral-portfolio-portugues.pdf",
  },
  {
    slug: "acumulador-hidraulico",
    title: "Acumulador Hidráulico",
    cover: cover("acumulador-hidraulico", "Acumuladores Hidráulicos — peças, acessórios e serviços"),
    pdf: "/downloads/catalogo-magral-acumuladores.pdf",
  },
  {
    slug: "amortecedores-sistemas-movimentacao",
    title: "Amortecedores para Sistemas de Movimentação",
    cover: cover("amortecedores-sistemas-movimentacao", "Amortecedores de Impacto para Sistemas de Movimentação"),
    pdf: "/downloads/catalogo-magral-amortecedores-movimentacao.pdf",
  },
  {
    slug: "easy-pressure",
    title: "Easy Pressure",
    cover: cover("easy-pressure", "Easy Pressure — unidade móvel para teste hidrostático"),
    pdf: "/downloads/catalogo-magral-easy-pressure.pdf",
  },
  {
    slug: "maleta-vacuo",
    title: "Maleta de Vácuo",
    cover: cover("maleta-vacuo", "Maleta de Vácuo — reforma antes e depois"),
    pdf: "/downloads/catalogo-magral-maleta-vacuo.pdf",
  },
];

export const catalogsPerPage = 8;
