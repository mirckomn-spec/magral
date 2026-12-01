import type { MetadataRoute } from "next";
import { categoryPages } from "@/lib/data/categories";
import { contents } from "@/lib/data/content";
import { events } from "@/lib/data/events";
import { solutions } from "@/lib/data/solutions";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/solucoes",
    "/produtos",
    "/engenharia",
    "/empresa",
    "/empresa/sustentabilidade",
    "/empresa/associacoes-e-entidades",
    "/empresa/governanca-e-integridade",
    "/empresa/politica-de-privacidade",
    "/empresa/oportunidade-de-emprego",
    "/news",
    "/biblioteca",
    "/catalogos/magral",
    "/catalogos/fabricantes",
    "/contato",
  ].map((path) => ({
    url: `${siteUrl}${path || "/"}`,
    lastModified: new Date(),
  }));

  const dynamicRoutes = [
    ...solutions.map((item) => `/solucoes/${item.slug}`),
    ...categoryPages.map((item) => `/produtos/categoria/${item.slug}`),
    ...categoryPages.flatMap((page) =>
      page.models
        .filter((model) => model.slug && model.details)
        .map((model) => `/produtos/categoria/${page.slug}/${model.slug}`),
    ),
    ...events.map((item) => `/news/${item.slug}`),
    ...contents.map((item) => `/biblioteca/${item.slug}`),
  ].map((path) => ({
    url: `${siteUrl}${path}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
