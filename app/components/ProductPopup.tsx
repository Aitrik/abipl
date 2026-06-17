"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Check, X } from "lucide-react";
import Button from "./Button";

export type ProductDetail = {
  name: string;
  sub: string;
  img: string;
  weight: string;
  color: string;
  tagline?: string;
  desc: string;
  highlights: string[];
  pricing: { size: string; wb: string; others: string }[];
};

type Props = {
  product: ProductDetail | null;
  onClose?: () => void;
  /** When false (hover-preview mode) the overlay ignores pointer events so it
   *  never steals hover from the card underneath. */
  interactive?: boolean;
};

export default function ProductPopup({
  product,
  onClose,
  interactive = true,
}: Props) {
  const [mounted, setMounted] = useState(false);
  // Keep last product while the close animation plays.
  const [data, setData] = useState<ProductDetail | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (product) {
      setData(product);
      const id = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(id);
    }
    setShown(false);
    const t = setTimeout(() => setData(null), 240);
    return () => clearTimeout(t);
  }, [product]);

  // Lock body scroll + close on Escape while open.
  useEffect(() => {
    if (!product) return;
    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;
    // Compensate for the removed scrollbar so content doesn't shift.
    const scrollbarW = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (scrollbarW > 0) document.body.style.paddingRight = `${scrollbarW}px`;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
      window.removeEventListener("keydown", onKey);
    };
  }, [product, onClose]);

  if (!mounted || !data) return null;
  const p = data;

  return createPortal(
    <div
      className={`fixed inset-0 z-[120] flex items-center justify-center p-4 ${
        interactive ? "" : "pointer-events-none"
      }`}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-[#16280f]/45 backdrop-blur-[3px] transition-opacity duration-300"
        style={{ opacity: shown ? 1 : 0 }}
      />

      {/* Modal */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${p.name} details`}
        className="relative w-[min(440px,100%)] max-h-[90vh] overflow-y-auto overflow-x-hidden rounded-[1.75rem] bg-white shadow-2xl ring-1 ring-black/5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{
          opacity: shown ? 1 : 0,
          transform: shown ? "scale(1) translateY(0)" : "scale(0.94) translateY(12px)",
          transition:
            "opacity 260ms cubic-bezier(0.22,1,0.36,1), transform 260ms cubic-bezier(0.22,1,0.36,1)",
        }}
      >
        {/* Header */}
        <div
          className="relative overflow-hidden px-7 pb-6 pt-8 text-white"
          style={{
            backgroundImage: `linear-gradient(135deg, ${p.color} 0%, ${p.color}d9 100%)`,
          }}
        >
          {/* decorative glow */}
          <div className="pointer-events-none absolute -right-10 -top-12 h-40 w-40 rounded-full bg-white/15 blur-2xl" />

          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/35"
          >
            <X size={17} strokeWidth={2.5} />
          </button>

          <div className="relative flex items-end gap-5">
            <div className="h-36 w-28 shrink-0">
              <Image
                src={p.img}
                alt={p.name}
                width={130}
                height={170}
                className="h-full w-full object-contain object-bottom drop-shadow-[0_14px_20px_rgba(0,0,0,0.32)]"
              />
            </div>
            <div className="pb-1">
              {p.tagline && (
                <p
                  className="text-sm italic text-white/90"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {p.tagline}
                </p>
              )}
              <h3
                className="mt-1 text-2xl font-extrabold leading-tight"
                style={{ fontFamily: "var(--font-sans)" }}
              >
                {p.name}
              </h3>
              <p className="mt-1 text-xs font-medium uppercase tracking-wider text-white/75">
                {p.sub}
              </p>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-4 py-6">
          <p className="text-sm leading-relaxed text-[#5a6650]">{p.desc}</p>

          {/* Highlights */}
          <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {p.highlights.map((h) => (
              <div key={h} className="flex items-center gap-2.5">
                <span
                  className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full"
                  style={{ backgroundColor: `${p.color}1f`, color: p.color }}
                >
                  <Check size={13} strokeWidth={3} />
                </span>
                <span className="text-sm font-medium text-[#16280f]">{h}</span>
              </div>
            ))}
          </div>

          {/* Pricing */}
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.15em] text-[#7a8570]">
              Packs &amp; MRP
            </p>
            <div className="mt-2.5 overflow-hidden rounded-2xl border border-[#ece5d3]">
              {p.pricing.map((row, i) => (
                <div
                  key={row.size}
                  className={`flex items-center justify-between px-4 py-2.5 ${
                    i > 0 ? "border-t border-[#ece5d3]" : ""
                  }`}
                >
                  <span
                    className="text-sm font-bold"
                    style={{ color: p.color }}
                  >
                    {row.size}
                  </span>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-[#3a4636]">
                      <span className="font-semibold">₹{row.wb}</span>
                      <span className="ml-1 text-xs text-[#7a8570]">WB</span>
                    </span>
                    <span className="h-3 w-px bg-[#e0d8c4]" />
                    <span className="text-[#3a4636]">
                      <span className="font-semibold">₹{row.others}</span>
                      <span className="ml-1 text-xs text-[#7a8570]">Others</span>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        
        </div>
      </div>
    </div>,
    document.body,
  );
}
