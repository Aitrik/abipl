"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import Button from "./Button";
import Link from "next/link";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[100] transition-colors duration-300 ${scrolled || menuOpen
        ? "bg-[#16280f]/90 backdrop-blur-md shadow-lg shadow-black/20"
        : "bg-transparent"
        }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:h-20 sm:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white p-1 shadow-sm sm:h-11 sm:w-11">
            <Image
              src="/images/abipl_logo.webp"
              alt="SUJALA — Apphia Barter India Pvt. Ltd."
              width={40}
              height={40}
              className="h-full w-full object-contain"
              priority
            />
          </span>
          <span className="leading-none">
            <span
              className="block text-lg font-bold uppercase tracking-wide text-white sm:text-xl"
              style={{ fontFamily: "var(--font-display)", letterSpacing: "0.08em" }}
            >
              APPHIA BARTER
            </span>
            <span className="block text-[10px] uppercase tracking-[0.25em] text-white/80">
              Let&apos;s Go Healthy
            </span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative text-sm font-medium text-white/85 transition-colors hover:text-white"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-[#8BC34A] transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 lg:flex">
             <a
              href="https://wa.me/917890664415"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 p-2 transition-all hover:bg-[#8BC34A]"
            >
              <Image
                src="/images/social/WhatsApp.webp"
                alt="Instagram"
                width={20}
                height={20}
              />
            </a>
          <a
            href="https://www.instagram.com/sujalaofficial/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 p-2 transition-all hover:bg-[#8BC34A]"
          >
            <Image
              src="/images/social/instagram.svg"
              alt="Instagram"
              width={20}
              height={20}
              className="object-contain"
            />
          </a>

          <a
            href="https://www.facebook.com/Sujala-113573811653449"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 p-2 transition-all hover:bg-[#8BC34A]"
          >
            <Image
              src="/images/social/facebook.svg"
              alt="Facebook"
              width={20}
              height={20}
              className="object-contain"
            />
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
          className="flex h-10 w-10 items-center bg-white/20 justify-center rounded-full border border-white/40 text-white transition-colors hover:bg-white/10 lg:hidden"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile menu panel */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-[#16280f]/95 backdrop-blur-md transition-[max-height,opacity] duration-300 lg:hidden ${menuOpen ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
          }`}
      >
        <nav className="flex flex-col px-4 py-4">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="border-b border-white/10 py-3 text-base font-medium text-white/90 transition-colors hover:text-[#8BC34A]"
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-4 flex items-center justify-center gap-4">
            <a
              href="https://wa.me/917890664415"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 p-2"
            >
              <Image
                src="/images/social/WhatsApp.webp"
                alt="Instagram"
                width={20}
                height={20}
              />
            </a>
            <a
              href="https://www.instagram.com/sujalaofficial/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 p-2"
            >
              <Image
                src="/images/social/instagram.svg"
                alt="Instagram"
                width={20}
                height={20}
              />
            </a>

            <a
              href="https://www.facebook.com/Sujala-113573811653449"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 p-2"
            >
              <Image
                src="/images/social/facebook.svg"
                alt="Facebook"
                width={20}
                height={20}
              />
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
