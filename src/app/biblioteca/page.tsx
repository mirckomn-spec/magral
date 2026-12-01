import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Library } from "lucide-react";
import { contentCategories, contents } from "@/lib/data/content";

export const metadata: Metadata = {
  title: "Biblioteca",
  description: "Artigos, guias, cases e respostas técnicas da MAGRAL sobre movimento, pressão e fluidos.",
};

export default function LibraryPage() {
  return (
    <section className="bg-white py-14">
      <div className="container-site">
        <div className="flex items-center gap-3">
          <Library size={34} className="text-navy" aria-hidden />
          <h1 className="text-3xl font-semibold tracking-tight text-navy md:text-4xl">Biblioteca</h1>
        </div>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate">
          Materiais técnicos da MAGRAL para especificar, inspecionar e aplicar componentes de movimento, pressão e fluidos.
        </p>
        <ul className="mt-6 flex flex-wrap gap-2">
          {contentCategories.map((category) => (
            <li key={category.slug} className="rounded-full border border-line px-3 py-1 text-xs font-semibold text-navy">
              {category.label}
            </li>
          ))}
        </ul>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {contents.map((item) => {
            const category = contentCategories.find((entry) => entry.slug === item.category);
            return (
              <Link
                key={item.slug}
                href={`/biblioteca/${item.slug}`}
                className="group overflow-hidden rounded-xl border border-line bg-white shadow-card transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative h-44 bg-mist">
                  <Image src={item.image} alt="" fill className="object-cover" sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </div>
                <div className="p-5">
                  <p className="text-xs font-semibold text-accent">
                    {category?.label} · {item.date}
                  </p>
                  <h2 className="mt-2 text-lg font-semibold text-navy group-hover:text-accent">{item.title}</h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate">{item.excerpt}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
