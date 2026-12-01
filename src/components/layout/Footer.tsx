import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { companyLinks, site, socialLinks } from "@/lib/data/site";
import { NewsletterForm } from "./NewsletterForm";

const linkClass = "transition hover:text-white";

const socialIcons = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
} as const;

export function Footer() {
  return (
    <footer id="site-footer" className="relative z-20 mt-auto w-full shrink-0 bg-navy text-white">
      <div className="container-wide grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="lg:col-span-1">
          <Link href="/" className="inline-flex">
            <Image
              src="/logo.png"
              alt="MAGRAL Hidráulica e Pneumática"
              width={240}
              height={68}
              className="h-14 w-auto bg-transparent object-contain brightness-0 invert"
            />
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/65">
            Engenharia e tecnologia para controlar movimento, pressão e fluidos na indústria.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Empresa</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            {companyLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Catálogos e biblioteca</p>
          <ul className="mt-4 space-y-2.5 text-sm text-white/75">
            <li>
              <Link href="/produtos" className={linkClass}>
                Produtos
              </Link>
            </li>
            <li>
              <Link href="/catalogos/magral" className={linkClass}>
                Catálogos MAGRAL
              </Link>
            </li>
            <li>
              <Link href="/catalogos/fabricantes" className={linkClass}>
                Fabricantes
              </Link>
            </li>
            <li>
              <Link href="/biblioteca" className={linkClass}>
                Biblioteca
              </Link>
            </li>
            <li>
              <Link href="/news" className={linkClass}>
                Eventos
              </Link>
            </li>
            <li>
              <Link href="/contato" className={linkClass}>
                Fale conosco
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Contato</p>
          <ul className="mt-4 space-y-3 text-sm text-white/75">
            <li className="flex items-start gap-2">
              <Phone size={16} className="mt-0.5 shrink-0 text-accent" />
              <a href={`tel:${site.phone.replace(/[^\d+]/g, "")}`} className={linkClass}>
                {site.phone}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="mt-0.5 shrink-0 text-accent" />
              <a href={`mailto:${site.email}`} className={linkClass}>
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-accent" />
              <span>{site.address}</span>
            </li>
          </ul>
          <ul className="mt-5 flex gap-2">
            {socialLinks.map((item) => {
              const Icon = socialIcons[item.label as keyof typeof socialIcons];
              return (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white/80 transition hover:border-white hover:text-white"
                  >
                    <Icon size={16} aria-hidden />
                  </a>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.16em] text-white/45">Newsletter</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-wide flex flex-col gap-4 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <div className="flex gap-3">
            <span className="rounded-full border border-white/20 px-3 py-1">ISO 9001:2015</span>
            <span className="rounded-full border border-white/20 px-3 py-1">CRC Petrobras</span>
          </div>
          <p>
            © {new Date().getFullYear()} MAGRAL. Todos os direitos reservados.{" "}
            <Link href="/empresa/politica-de-privacidade" className="underline-offset-4 hover:text-white hover:underline">
              Política de Privacidade
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
