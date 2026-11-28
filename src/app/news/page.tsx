import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Newspaper } from "lucide-react";
import { events, formatEventPeriod, formatShortDate } from "@/lib/data/events";

export const metadata: Metadata = {
  title: "News | Eventos",
  description:
    "Acompanhe as participações da MAGRAL em feiras e eventos especializados dos setores hidráulico e pneumático.",
};

export default function NewsPage() {
  return (
    <section className="bg-white py-14">
      <div className="container-site">
        <div className="flex items-center gap-3">
          <Newspaper size={34} className="text-navy" aria-hidden />
          <h1 className="text-3xl font-semibold tracking-tight text-navy md:text-4xl">
            NEWS <span className="font-normal text-line">|</span> Eventos
          </h1>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-slate">
          Fique por dentro! Acompanhe as participações mais recentes da MAGRAL em feiras e eventos especializados dos
          setores hidráulico e pneumático:
        </p>

        <div className="mt-6 overflow-x-auto rounded-md">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Data do evento</th>
                <th className="px-4 py-3 font-semibold">Nome do evento</th>
                <th className="px-4 py-3 font-semibold">Local</th>
                <th className="px-4 py-3 font-semibold">Link</th>
                <th className="px-4 py-3 font-semibold">Estande</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event, index) => (
                <tr key={event.slug} className={`transition hover:bg-white ${index % 2 === 0 ? "bg-mist" : "bg-white"}`}>
                  <td className="px-4 py-4 text-slate">{formatEventPeriod(event.startDate, event.endDate)}</td>
                  <td className="px-4 py-4 font-semibold text-navy">{event.name}</td>
                  <td className="px-4 py-4 text-slate">{event.location}</td>
                  <td className="px-4 py-4">
                    <Link href={`/news/${event.slug}`} className="font-medium text-navy underline-offset-4 hover:text-accent hover:underline">
                      Clique aqui
                    </Link>
                  </td>
                  <td className="px-4 py-4 text-slate">{event.stand ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-14 grid gap-10 sm:grid-cols-2">
          {events.map((event) => (
            <Link key={event.slug} href={`/news/${event.slug}`} className="group block text-center">
              <div className="rounded-sm bg-white p-2 shadow-card ring-1 ring-line transition group-hover:shadow-lg">
                <Image
                  src={event.cover.src}
                  alt={event.cover.alt}
                  width={event.cover.width}
                  height={event.cover.height}
                  className="h-auto w-full"
                  sizes="(min-width: 640px) 50vw, 100vw"
                />
              </div>
              <p className="mt-4 text-sm font-semibold text-navy group-hover:text-accent">
                {formatShortDate(event.startDate)} - {event.name}
              </p>
              <p className="mt-1 text-xs text-slate">{event.tagline}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
