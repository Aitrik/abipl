"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, ArrowLeft } from "lucide-react";
import ProductPopup, { type ProductDetail } from "./ProductPopup";

const PRODUCTS: ProductDetail[] = [
  {
    name: "SENHKANA PUFFED RICE",
    sub: "Senhkana Muri",
    img: "/images/hero/muri.png",
    weight: "225g",
    color: "#E8772E",
    tagline: "Grains with Love",
    desc: "Natural, clean, premium-quality light-weight puffed rice with large, finest grains direct from nature. Carefully crafted for great flavour and texture — crispy, with no hard, burnt or unpuffed grains.",
    highlights: ["Large finest grains", "Crispy texture", "No Urea", "No Ammonia"],
    pricing: [{ size: "225g", wb: "40", others: "50" }],
  },
  {
    name: "SAMPORNAA PUFFED RICE",
    sub: "Sampornaa Muri",
    img: "/images/hero/puffed.png",
    weight: "400g",
    color: "#2F6B2F",
    desc: "Special puffed rice made from quality Lolate puff rice and manufactured on a Manual Kadrai machine to retain the original taste.",
    highlights: ["Manual Kadrai Machine", "Original taste", "No Urea", "No Ammonia"],
    pricing: [
      { size: "250g", wb: "40", others: "50" },
      { size: "400g", wb: "60", others: "80" },
    ],
  },
  {
    name: "SAMPORNAA PARCHED RICE",
    sub: "Sampornaa Khoi",
    img: "/images/hero/khoi.png",
    weight: "180g",
    color: "#E05B5B",
    desc: "Special parched rice (Khoi) made from the finest paddy cultivated only in South 24 Parganas, WB — famous for Joynagar Moa. Manufactured on a traditional machine to retain the original milky-white colour.",
    highlights: ["South 24 Parganas paddy", "Traditional machine", "Natural milky-white colour", "No preservatives"],
    pricing: [{ size: "180g", wb: "50", others: "60" }],
  },
  {
    name: "SENHKANA INDORI POHA",
    sub: "Senhkana Chivda",
    img: "/images/hero/chivra.png",
    weight: "500g",
    color: "#6BA539",
    tagline: "Grains with Love",
    desc: "Natural, clean, premium organic light-weight rice flakes with the finest rice paddy, direct from nature.",
    highlights: ["Perfect oval-shaped grains", "Authentic Indori taste", "Natural colour, no chemicals"],
    pricing: [{ size: "500g", wb: "60", others: "80" }],
  },
  {
    name: "WIGGIE HAKKA NOODLES",
    sub: "With Masala",
    img: "/images/hero/wiggie.png",
    weight: "400g",
    color: "#4F86E0",
    desc: "Hakka noodles made from finest-quality wheat (bakery maida), rava and other ingredients, dried by a fully automated heating system.",
    highlights: ["Premium wheat (maida)", "Fully automated drying", "FREE masala pack inside"],
    pricing: [{ size: "400g", wb: "60", others: "70" }],
  },
  {
    name: "SUJALA SPECIAL CHOW",
    sub: "Sujala Chow",
    img: "/images/hero/chow.png",
    weight: "400g",
    color: "#9B5DE5",
    desc: "Made from quality wheat (bakery maida) and dried by a fully automated heating system for a consistent, perfect bite.",
    highlights: ["Premium wheat (maida)", "Fully automated drying", "Great taste"],
    pricing: [
      { size: "200g", wb: "30", others: "40" },
      { size: "400g", wb: "50", others: "60" },
    ],
  },
];

function ProductCard({
  product,
  onOpen,
  onLeave,
}: {
  product: ProductDetail;
  onOpen: () => void;
  onLeave: () => void;
}) {
  return (
    <div
      onMouseEnter={onOpen}
      onMouseLeave={onLeave}
      onClick={onOpen}
      className="group relative shrink-0 basis-full cursor-pointer snap-start rounded-[1.5rem] px-5 pb-5 pt-16 text-center text-white shadow-lg transition-transform duration-300 hover:-translate-y-1.5 sm:basis-[calc(50%-10px)] lg:basis-[calc(33.333%-14px)]"
      style={{ backgroundColor: product.color }}
    >
      {/* Product image (no background) */}
      <div className="absolute -top-14 left-1/2 h-28 w-24 -translate-x-1/2 transition-transform duration-300 group-hover:scale-105">
        <Image
          src={product.img}
          alt={`SUJALA ${product.name}`}
          width={120}
          height={140}
          className="h-full w-full object-contain object-bottom drop-shadow-[0_12px_18px_rgba(0,0,0,0.28)]"
        />
      </div>

      <h3 className="text-base font-bold" style={{ fontFamily: "var(--font-sans)" }}>
        {product.name}
      </h3>
      <p className="mt-0.5 text-xs font-medium text-white/75">{product.sub}</p>

      <div
        className="mt-3 text-2xl font-extrabold leading-none"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {product.weight}
      </div>

      <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-white/20 px-4 py-1.5 text-xs font-semibold backdrop-blur-sm transition-all group-hover:gap-1.5 group-hover:bg-white/30">
        View details
        <ArrowRight size={14} strokeWidth={2.5} />
      </span>
    </div>
  );
}

export default function Products() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const canHover = useRef(false);
  const [active, setActive] = useState<ProductDetail | null>(null);

  useEffect(() => {
    canHover.current = window.matchMedia("(hover: hover)").matches;
  }, []);

  const scroll = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  return (
    <section id="products" className="relative py-10 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Header */}
        <div className="flex items-center justify-between gap-6">
          <div className="max-w-2xl">
            <span
              className="inline-block text-sm font-semibold uppercase"
              style={{ color: "#D4AF37", letterSpacing: "0.18em" }}
            >
              Our Products
            </span>
            <h2
              className="mt-4 text-3xl text-[#2F6B2F] sm:text-4xl lg:text-[2.75rem]"
              style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
            >
              Explore our wide variety
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5a6650]">
              From traditional Puffed Rice and Poha to Hakka Noodles and Special
              Chow — crafted with care, naturally good.
            </p>
          </div>

          {/* Arrows (desktop) */}
          <div className="hidden shrink-0 gap-3 sm:flex">
            <button
              type="button"
              aria-label="Previous products"
              onClick={() => scroll(-1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#2F6B2F]/30 text-[#2F6B2F] transition-colors hover:border-[#2F6B2F] hover:bg-[#2F6B2F] hover:text-white"
            >
              <ArrowLeft size={22} strokeWidth={2.25} />
            </button>
            <button
              type="button"
              aria-label="Next products"
              onClick={() => scroll(1)}
              className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#2F6B2F]/30 text-[#2F6B2F] transition-colors hover:border-[#2F6B2F] hover:bg-[#2F6B2F] hover:text-white"
            >
              <ArrowRight size={22} strokeWidth={2.25} />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div
          ref={scrollerRef}
          className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-1 pt-16 pb-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {PRODUCTS.map((p) => (
            <ProductCard
              key={p.sub}
              product={p}
              onOpen={() => setActive(p)}
              onLeave={() => {
                if (canHover.current) setActive(null);
              }}
            />
          ))}
        </div>

        {/* Arrows (mobile, under the cards) */}
        <div className="mt-6 flex justify-center gap-4 sm:hidden">
          <button
            type="button"
            aria-label="Previous products"
            onClick={() => scroll(-1)}
            className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#2F6B2F]/30 text-[#2F6B2F] transition-colors hover:border-[#2F6B2F] hover:bg-[#2F6B2F] hover:text-white"
          >
            <ArrowLeft size={22} strokeWidth={2.25} />
          </button>
          <button
            type="button"
            aria-label="Next products"
            onClick={() => scroll(1)}
            className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-[#2F6B2F]/30 text-[#2F6B2F] transition-colors hover:border-[#2F6B2F] hover:bg-[#2F6B2F] hover:text-white"
          >
            <ArrowRight size={22} strokeWidth={2.25} />
          </button>
        </div>
      </div>

      {/* Centered detail modal (reusable) */}
      <ProductPopup
        product={active}
        onClose={() => setActive(null)}
        interactive={!canHover.current}
      />
    </section>
  );
}
