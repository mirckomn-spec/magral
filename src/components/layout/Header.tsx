"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Facebook, Instagram, Linkedin, Menu, X, Youtube } from "lucide-react";
import { dropdownLinks, megaColumns, navItems, productLinks, socialLinks } from "@/lib/data/site";

const socialIcons = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
} as const;

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string | null>(null);

  const isHome = pathname === "/";
  const solid = scrolled || !isHome || Boolean(activeMenu) || mobileOpen;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setActiveMenu(null);
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${
          solid ? "bg-navy text-white shadow-[0_8px_30px_rgba(0,0,0,0.18)]" : "bg-transparent text-white"
        }`}
        onMouseLeave={() => setActiveMenu(null)}
      >
        <div className="container-wide flex h-[92px] items-center justify-between gap-3 sm:gap-6">
          <Link href="/" className="flex h-full shrink-0 items-center">
            <Image
              src="/logo.png"
              alt="MAGRAL Hidráulica e Pneumática"
              width={280}
              height={80}
              className="h-12 w-auto max-w-[118px] bg-transparent object-contain brightness-0 invert min-[390px]:h-14 min-[390px]:max-w-[168px] sm:h-16 sm:max-w-[260px]"
              priority
            />
          </Link>

          <nav className="hidden items-center gap-1 xl:flex">
            {navItems.map((item) => {
              const isProducts = item.key === "produtos";
              const submenu = dropdownLinks[item.key];
              const hasDropdown = Boolean(submenu);
              const current =
                pathname.startsWith(item.href) ||
                (item.key === "biblioteca" && pathname.startsWith("/news"));
              const label = item.key === "biblioteca" ? "BIBLIOTÉCNICA" : item.label;
              const linkClass = `rounded-md px-3 py-2 text-[12px] font-semibold tracking-[0.12em] transition hover:text-accent ${
                current ? "text-accent" : ""
              }`;
              return (
                <div
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => setActiveMenu(isProducts || hasDropdown ? item.key : null)}
                >
                  <Link
                    href={item.href}
                    aria-expanded={isProducts || hasDropdown ? activeMenu === item.key : undefined}
                    aria-haspopup={isProducts || hasDropdown ? "true" : undefined}
                    className={linkClass}
                  >
                    {label}
                  </Link>
                  {isProducts && activeMenu === "produtos" ? (
                    <div className="absolute left-0 top-full w-60 pt-7">
                      <ul className="animate-fade-up space-y-px overflow-hidden rounded-b-md shadow-menu">
                        {productLinks.map((link) => (
                          <li key={link.href}>
                            <Link
                              href={link.href}
                              onClick={() => setActiveMenu(null)}
                              style={{ backgroundColor: link.color }}
                              className="block px-5 py-3 text-white transition hover:brightness-110"
                            >
                              <span className="block text-[11px] font-medium leading-4 text-white/80">{link.prefix}</span>
                              <span className="block text-base font-semibold leading-5">{link.name}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                  {hasDropdown && activeMenu === item.key ? (
                    <div className="absolute left-0 top-full w-64 pt-7">
                      <ul className="animate-fade-up overflow-hidden rounded-b-xl border-t-2 border-accent bg-navy shadow-menu">
                        {submenu.map((link) => (
                          <li key={link.href} className="border-b border-white/10 last:border-b-0">
                            <Link
                              href={link.href}
                              onClick={() => setActiveMenu(null)}
                              className={`block px-5 py-3 text-sm font-semibold tracking-normal transition hover:bg-white/10 hover:text-accent ${
                                pathname === link.href ? "text-accent" : "text-white"
                              }`}
                            >
                              {link.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <ul className="flex items-center gap-1">
              {socialLinks.map((item) => {
                const Icon = socialIcons[item.label as keyof typeof socialIcons];
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-white/30 text-white transition hover:border-white hover:bg-white/10 sm:h-8 sm:w-8"
                    >
                      <Icon size={15} aria-hidden />
                    </a>
                  </li>
                );
              })}
            </ul>
            <button
              type="button"
              className="rounded-md p-2 xl:hidden"
              aria-label="Abrir menu"
              onClick={() => setMobileOpen((value) => !value)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen ? (
          <div className="max-h-[calc(100vh-92px)] overflow-y-auto border-t border-white/10 bg-navy xl:hidden">
            {navItems.map((item) => {
              const columns = megaColumns[item.key] ?? [];
              const open = openAccordion === item.key;
              const label = item.key === "biblioteca" ? "BIBLIOTÉCNICA" : item.label;
              if (!columns.length) {
                return (
                  <Link
                    key={item.key}
                    href={item.href}
                    className="block border-b border-white/10 px-5 py-4 text-sm font-semibold tracking-[0.12em]"
                  >
                    {label}
                  </Link>
                );
              }
              return (
                <div key={item.key} className="border-b border-white/10">
                  <button
                    type="button"
                    className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-semibold tracking-[0.12em]"
                    onClick={() => setOpenAccordion(open ? null : item.key)}
                  >
                    {label}
                    {columns.length ? <ChevronDown size={16} className={open ? "rotate-180" : ""} /> : null}
                  </button>
                  {open ? (
                    <div className="space-y-2 px-5 pb-4">
                      <Link href={item.href} className="block text-sm text-accent">
                        Ver tudo
                      </Link>
                      {columns.flatMap((column) =>
                        column.items.map((link) => (
                          <Link key={link.href + link.label} href={link.href} className="block text-sm text-white/75">
                            {link.label}
                          </Link>
                        )),
                      )}
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        ) : null}
      </header>
      {isHome ? null : <div className="h-[92px]" aria-hidden />}
    </>
  );
}

