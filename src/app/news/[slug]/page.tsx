import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, MapPin, Store } from "lucide-react";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { CTASection } from "@/components/ui/CTASection";
import { events, formatEventPeriod, getEvent } from "@/lib/data/events";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) return { title: "News | Eventos" };
  return { title: `${event.name} | News`, description: event.body[0] };
}

export default async function NewsEventPage({ params }: Props) {
  const { slug } = await params;
  const event = getEvent(slug);
  if (!event) notFound();

  const facts = [
    { icon: Calendar, label: "Data", value: formatEventPeriod(event.startDate, event.endDate) },
    { icon: MapPin, label: "Local do evento", value: event.location },
    ...(event.stand ? [{ icon: Store, label: "Estande", value: event.stand }] : []),
  ];

  return (
    <>
      <article className="bg-white py-12">
        <div className="container-site">
          <Breadcrumb
            items={[
              { label: "Início", href: "/" },
              { label: "News", href: "/news" },
              { label: event.name },
            ]}
          />
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">News | Eventos</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy md:text-5xl">{event.name}</h1>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
            <div className="space-y-5 text-base leading-7 text-slate">
              {event.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <aside className="space-y-5">
              <div className="rounded-sm bg-white p-2 shadow-card ring-1 ring-line">
                <Image
                  src={event.cover.src}
                  alt={event.cover.alt}
                  width={event.cover.width}
                  height={event.cover.height}
                  className="h-auto w-full"
                  sizes="(min-width: 1024px) 380px, 100vw"
                  priority
                />
              </div>
              <dl className="space-y-4 rounded-xl border border-line p-5">
                {facts.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <Icon size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-slate">{label}</dt>
                      <dd className="mt-1 text-sm font-medium text-navy">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
            </aside>
          </div>

          {event.links?.length ? (
            <ul className="mt-8 space-y-2">
              {event.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-accent hover:text-accent-dark"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}

          {event.video ? (
            <section className="mt-14" aria-labelledby="video">
              <h2 id="video" className="text-2xl font-semibold text-navy">
                Vídeo
              </h2>
              <div className="mt-5 flex max-w-3xl justify-center overflow-hidden rounded-xl bg-navy">
                <video
                  className="max-h-[420px] w-auto max-w-full"
                  controls
                  preload="metadata"
                  playsInline
                  src={event.video.src}
                  aria-label={event.video.title}
                />
              </div>
            </section>
          ) : null}

          {event.photos.length ? (
            <section className="mt-14" aria-labelledby="fotos">
              <h2 id="fotos" className="text-2xl font-semibold text-navy">
                Fotos
              </h2>
              <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {event.photos.map((photo) => (
                  <a
                    key={photo.src}
                    href={photo.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block rounded-sm bg-white p-2 shadow-card ring-1 ring-line transition hover:shadow-lg"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      width={photo.width}
                      height={photo.height}
                      className="h-auto w-full"
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    />
                  </a>
                ))}
              </div>
            </section>
          ) : null}

          <div className="mt-12">
            <Link href="/news" className="inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-accent">
              <ArrowLeft size={16} aria-hidden />
              Voltar para News | Eventos
            </Link>
          </div>
        </div>
      </article>
      <CTASection
        title="Quer conversar com a equipe da MAGRAL?"
        text="Fale com nossos especialistas sobre soluções hidráulicas e pneumáticas para a sua operação."
        href="/contato"
        label="Fale com a MAGRAL"
      />
    </>
  );
}
