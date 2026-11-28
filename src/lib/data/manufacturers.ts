export type Manufacturer = {
  slug: string;
  name: string;
  /** Título exibido no card do catálogo. */
  catalogTitle: string;
  cover: { src: string; alt: string; width: number; height: number };
  /** Caminho do PDF do catálogo. Enquanto não houver, o card leva ao contato. */
  pdf?: string;
  text: string;
  lines?: string[];
  categories: { label: string; href: string }[];
};

export const manufacturers: Manufacturer[] = [
  {
    slug: "stabilus",
    name: "Stabilus",
    catalogTitle: "Gas Springs and Dampers for Industrial Applications",
    cover: { src: "/catalogos/stabilus.jpg", alt: "Capa do catálogo Stabilus — Gas Springs and Dampers", width: 230, height: 260 },
    pdf: "/downloads/catalogo-stabilus.pdf",
    text: "Molas a gás e amortecedores para aplicações industriais, com soluções para sustentar, travar, posicionar e amortecer movimentos de forma controlada.",
    lines: ["Lift-O-Mat", "Bloc-O-Lift", "Stab-O-Bloc", "Stab-O-Mat", "Stab-O-Shoc"],
    categories: [
      { label: "Amortecedor a gás", href: "/produtos/categoria/amortecedor-a-gas" },
      { label: "Stab-O-Shoc", href: "/produtos/categoria/stab-o-shock" },
    ],
  },
  {
    slug: "amc-mecanocaucho",
    name: "AMC Mecanocaucho",
    catalogTitle: "Suportes antivibração e isolamento acústico",
    cover: { src: "/catalogos/amc-mecanocaucho.jpg", alt: "Capa do catálogo AMC Mecanocaucho", width: 230, height: 260 },
    pdf: "/downloads/catalogo-amc-mecanocaucho.pdf",
    text: "Projeta e fabrica suportes antivibração e compostos de isolamento acústico para os setores industrial e da construção. Está no mercado desde 1969 e é distribuída com exclusividade no Brasil pela MAGRAL.",
    categories: [
      { label: "Isoladores de vibração", href: "/produtos/categoria/isoladores-de-vibracao" },
      { label: "Componentes técnicos de borracha", href: "/produtos/categoria/componentes-tecnicos-de-borracha" },
    ],
  },
  {
    slug: "ham-let",
    name: "HAM-LET",
    catalogTitle: "Valves & Fittings",
    cover: { src: "/catalogos/ham-let.jpg", alt: "Capa do catálogo HAM-LET Valves & Fittings", width: 230, height: 260 },
    pdf: "/downloads/catalogo-ham-let.pdf",
    text: "Válvulas, conexões, mangueiras e manômetros para controle de processo e alta pureza, hoje sob a marca UCT Fluid Solutions (antiga HAM-LET).",
    categories: [{ label: "Instrumentação e processos", href: "/produtos/categoria/instrumentacao-e-processos" }],
  },
  {
    slug: "maximator",
    name: "Maximator",
    catalogTitle: "Maximum Pressure",
    cover: { src: "/catalogos/maximator.jpg", alt: "Capa do catálogo Maximator — Maximum Pressure", width: 230, height: 260 },
    pdf: "/downloads/catalogo-maximator.pdf",
    text: "Tecnologia de alta pressão, equipamentos de teste, hidráulica e pneumática.",
    categories: [{ label: "Acessórios para alta pressão", href: "/produtos/categoria/acessorios-para-alta-pressao" }],
  },
  {
    slug: "itt",
    name: "ITT",
    catalogTitle: "Engineered for Life",
    cover: { src: "/catalogos/itt.jpg", alt: "Capa do catálogo ITT — Engineered for Life", width: 230, height: 260 },
    pdf: "/downloads/catalogo-itt.pdf",
    text: "Linha ITT de componentes para controle de movimento, com amortecedores de impacto e outros dispositivos industriais.",
    categories: [{ label: "Amortecedor de impacto", href: "/produtos/categoria/amortecedor-de-impacto" }],
  },
];
