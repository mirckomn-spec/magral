import type { Metadata } from "next";
import Image from "next/image";
import { Facebook, Instagram, Linkedin, Mail, MapPin, MessageCircle, Phone, Youtube } from "lucide-react";
import { LocationMap } from "@/components/contact/LocationMap";
import { ContactForm } from "@/components/forms/ContactForm";
import { locations, site, socialLinks } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Fale com a MAGRAL",
  description: "Fale com a equipe técnica da MAGRAL por telefone, e-mail ou mensagem. Matriz em São Paulo e filial em Macaé.",
};

const socialIcons = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
} as const;

const channels = [
  {
    label: "Telefone",
    value: site.phone,
    href: `tel:${site.phone.replace(/[^\d+]/g, "")}`,
    icon: Phone,
  },
  {
    label: "E-mail",
    value: site.email,
    href: `mailto:${site.email}`,
    icon: Mail,
  },
  {
    label: "WhatsApp",
    value: "Enviar mensagem",
    href: site.whatsappUrl,
    icon: MessageCircle,
    external: true,
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy text-white">
        <div className="container-site py-14 md:py-16">
          <h1 className="max-w-3xl text-4xl font-semibold tracking-tight md:text-5xl">Fale com nossa equipe técnica</h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-white/70">
            Conte a aplicação, a pressão ou o equipamento. A equipe responde com especificação e caminho para cotação.
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-3">
            {channels.map((channel) => {
              const Icon = channel.icon;
              return (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    {...(channel.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="flex h-full items-center gap-4 border border-white/15 px-4 py-4 transition hover:border-white/40 hover:bg-white/5"
                  >
                    <Icon size={18} className="shrink-0 text-accent" aria-hidden />
                    <span>
                      <span className="block text-xs text-white/50">{channel.label}</span>
                      <span className="mt-0.5 block text-sm font-medium">{channel.value}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
          <ul className="mt-6 flex flex-wrap gap-2">
            {socialLinks.map((item) => {
              const Icon = socialIcons[item.label as keyof typeof socialIcons];
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-white/15 px-3 py-2 text-sm text-white/80 transition hover:border-white/40 hover:text-white"
                  >
                    <Icon size={16} aria-hidden />
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section className="bg-[#f6f8fb] py-14">
        <div className="container-site grid items-start gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <aside className="order-2 lg:order-1">
            <div className="relative h-56 overflow-hidden sm:h-72">
              <Image
                src="/bannerContato.jpg"
                alt="Equipe técnica da MAGRAL"
                fill
                className="object-cover object-center"
                sizes="(min-width: 1024px) 36vw, 100vw"
                priority
              />
            </div>
            <div className="border border-t-0 border-line bg-white p-6">
              <h2 className="text-lg font-semibold text-navy">O que ajuda no atendimento</h2>
              <ul className="mt-4 space-y-3 text-sm leading-6 text-slate">
                <li>Modelo, foto ou desenho do equipamento.</li>
                <li>Pressão, fluido e condição de trabalho.</li>
                <li>Onde a peça será aplicada.</li>
              </ul>
            </div>
          </aside>

          <div className="order-1 border border-line bg-white p-6 shadow-card sm:p-8 lg:order-2">
            <h2 className="text-2xl font-semibold tracking-tight text-navy">Envie sua mensagem</h2>
            <p className="mt-2 text-sm leading-6 text-slate">
              Ao enviar, a mensagem abre no seu e-mail, pronta para mandar à equipe.
            </p>
            <div className="mt-6">
              <ContactForm extraFields submitLabel="Enviar mensagem" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-14">
        <div className="container-site">
          <h2 className="text-3xl font-semibold tracking-tight text-navy">Onde estamos</h2>
          <p className="mt-3 max-w-xl text-base leading-7 text-slate">Matriz em São Paulo e filial em Macaé.</p>
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {locations.map((location) => (
              <article key={location.title} className="overflow-hidden border border-line bg-white">
                <div className="relative h-64 bg-[#e8eef5]">
                  <LocationMap title={location.title} query={location.mapQuery} />
                </div>
                <div className="p-6">
                  <h3 className="flex items-center gap-2 text-lg font-semibold text-navy">
                    <MapPin size={18} className="text-accent" aria-hidden />
                    {location.title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate">{location.address}</p>
                  <p className="mt-1 text-sm font-medium text-navy">{location.phones}</p>
                  <a
                    href={location.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex text-sm font-semibold text-accent hover:text-accent-dark"
                  >
                    Abrir no Google Maps
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
