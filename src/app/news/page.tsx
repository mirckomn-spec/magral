import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Newspaper } from "lucide-react";
import { events, eventsPerPage, formatEventPeriod, formatShortDate } from "@/lib/data/events";

export const metadata: Metadata = {
  title: "News | Eventos",
  description:
    "Acompanhe as participações da MAGRAL em feiras e eventos especializados dos setores hidráulico e pneumático.",
};

type Props = { searchParams: Promise<{ pagina?: string }> };

export default async function NewsPage({ searchParams }: Props) {
  const { pagina } = await searchParams;
  const totalPages = Math.max(1, Math.ceil(events.length / eventsPerPage));
  const requested = Number.parseInt(pagina ?? "1", 10);
  const page = Number.isFinite(requested) ? Math.min(Math.max(requested, 1), totalPages) : 1;
  const cards = events.slice((page - 1) * eventsPerPage, page * eventsPerPage);
  const pageHref = (target: number) => (target === 1 ? "/news" : `/news?pagina=${target}`);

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
          {cards.map((event) => (
            <Link key={event.slug} href={`/news/${event.slug}`} className="group block text-center">
              <div className="rounded-sm bg-white p-2 shadow-card ring-1 ring-line transition group-hover:shadow-lg">
                <div className="relative aspect-[576/304] w-full overflow-hidden bg-mist">
                  <Image
                    src={event.cover.src}
                    alt={event.cover.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 640px) 50vw, 100vw"
                  />
                </div>
              </div>
              <p className="mt-4 text-sm font-semibold text-navy group-hover:text-accent">
                {formatShortDate(event.startDate)} - {event.name}
              </p>
              <p className="mt-1 text-xs text-slate">{event.tagline}</p>
            </Link>
          ))}
        </div>

        {totalPages > 1 ? (
          <nav aria-label="Paginação" className="mt-12 flex items-center justify-center gap-2 text-sm">
            {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
              <Link
                key={number}
                href={pageHref(number)}
                aria-current={number === page ? "page" : undefined}
                className={`inline-flex h-9 min-w-9 items-center justify-center rounded px-3 font-semibold transition ${
                  number === page ? "bg-navy text-white" : "text-navy hover:bg-mist"
                }`}
              >
                {number}
              </Link>
            ))}
            {page < totalPages ? (
              <Link href={pageHref(page + 1)} className="ml-2 font-semibold uppercase tracking-wide text-navy hover:text-accent">
                Próxima →
              </Link>
            ) : null}
          </nav>
        ) : null}
      </div>
    </section>
  );
}
