import type { NavColumn } from "../types";

export const locations = [
  {
    title: "Matriz São Paulo/SP",
    address: "R. Ibitinga, 670 - Vila Bertioga - São Paulo - SP - CEP: 03186-020",
    phones: "Contato: +55 11 98585-2796 / Pabx: +55 11 2021-7202 / Fax: +55 11 2021-7203",
    mapQuery: "R. Ibitinga, 670, Vila Bertioga, São Paulo, SP, 03186-020",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=R.+Ibitinga,+670,+Vila+Bertioga,+S%C3%A3o+Paulo",
  },
  {
    title: "Filial Macaé/RJ",
    address: "Avenida Atlântica, 386, sala 606 – Praia Campista - RJ - CEP: 27920-325",
    phones: "Tels: +55 21 2770-6811",
    mapQuery: "Avenida Atlântica, 386, Praia Campista, Macaé, RJ, 27920-325",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Avenida+Atl%C3%A2ntica,+386,+Praia+Campista,+Maca%C3%A9,+RJ",
  },
];

export const site = {
  name: "MAGRAL",
  phone: "+55 11 98585-2796",
  email: "magral@magral.com.br",
  address: locations[0].address,
  whatsapp: "5511985852796",
  whatsappUrl: "https://wa.me/5511985852796",
};

export const socialLinks = [
  { label: "Facebook", href: "https://www.facebook.com/magralhp/" },
  {
    label: "Instagram",
    href: "https://www.instagram.com/explore/locations/476489874/magral-equipamentos-hidraulicos-e-pneumaticos-ltda",
  },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/magral/?originalSubdomain=pt" },
  { label: "YouTube", href: "https://www.youtube.com/channel/UC88faBG76aQWOf7pUuYeeEg" },
];

export const navItems = [
  { label: "EMPRESA", href: "/empresa", key: "empresa" as const },
  { label: "PRODUTOS", href: "/produtos", key: "produtos" as const },
  { label: "BIBLIOTECA", href: "/biblioteca", key: "biblioteca" as const },
  { label: "CATÁLOGOS", href: "/catalogos", key: "catalogos" as const },
  { label: "FALE CONOSCO", href: "/contato", key: "contato" as const },
];

/** Páginas do submenu "Empresa". Novas páginas entram aqui. */
export const companyLinks = [
  { label: "Quem Somos", href: "/empresa" },
  { label: "Sustentabilidade", href: "/empresa/sustentabilidade" },
  { label: "Associações e Entidades", href: "/empresa/associacoes-e-entidades" },
  { label: "Governança & Integridade", href: "/empresa/governanca-e-integridade" },
  { label: "Política de Privacidade", href: "/empresa/politica-de-privacidade" },
  { label: "Oportunidade de Emprego", href: "/empresa/oportunidade-de-emprego" },
];

/** Páginas do submenu "Catálogos". */
export const catalogLinks = [
  { label: "Fabricantes", href: "/catalogos/fabricantes" },
  { label: "Magral", href: "/catalogos/magral" },
];

/** Divisões exibidas ao clicar em "Produtos" no menu. */
export const productLinks = [
  { label: "Divisão Motion Control", prefix: "Divisão", name: "Motion Control", href: "/produtos?divisao=motion", color: "#A3161F" },
  { label: "Divisão Fluid Control", prefix: "Divisão", name: "Fluid Control", href: "/produtos?divisao=fluid", color: "#0B6B3A" },
];
/** Páginas do submenu "Biblioteca". */
export const libraryLinks = [
  { label: "Eventos", href: "/news" },
  { label: "Biblioteca", href: "/biblioteca" },
];

/** Itens do menu principal que abrem um submenu simples (sem mega menu). */
export const dropdownLinks: Record<string, { label: string; href: string }[]> = {
  empresa: companyLinks,
  catalogos: catalogLinks,
  biblioteca: libraryLinks,
};

export const megaColumns: Record<string, NavColumn[]> = {
  empresa: [{ title: "Empresa", href: "/empresa", items: companyLinks }],
  catalogos: [{ title: "Catálogos", href: "/catalogos/magral", items: catalogLinks }],
  biblioteca: [{ title: "Biblioteca", href: "/biblioteca", items: libraryLinks }],
  produtos: [{ title: "Produtos", href: "/produtos", items: productLinks.map(({ label, href }) => ({ label, href })) }],
};



export const trustItems = [
  { title: "+25 anos", text: "de experiência" },
  { title: "Equipe técnica", text: "especializada" },
  { title: "Soluções", text: "personalizadas" },
  { title: "ISO 9001:2015", text: "e CRC Petrobras" },
  { title: "Atendimento", text: "OEM e Aftermarket" },
];

export const differentiators = [
  {
    title: "Mais de 25 anos de experiência",
    text: "Histórico em aplicações industriais críticas, com aprendizado acumulado em campo.",
  },
  {
    title: "Engenharia técnica especializada",
    text: "Dimensionamento e especificação a partir do problema real, não apenas do catálogo.",
  },
  {
    title: "Soluções personalizadas",
    text: "Cada aplicação tem ciclo, ambiente e restrição próprios. O projeto acompanha isso.",
  },
  {
    title: "Certificações e qualidade",
    text: "Processos alinhados a ISO 9001:2015 e atendimento a requisitos de clientes como CRC Petrobras.",
  },
  {
    title: "Atendimento especializado",
    text: "Canal direto com equipe técnica para cotação, manutenção, peças e suporte.",
  },
];


