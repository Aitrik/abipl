import Image from "next/image";
import { Sprout, ShieldCheck, Package, Leaf } from "lucide-react";
import Button from "./Button";

const FEATURES = [
  {
    icon: Sprout,
    title: "Traditional Manufacturing",
    desc: "Time-honoured methods like the Kadrai machine keep the original taste alive.",
  },
  {
    icon: Leaf,
    title: "No Urea, No Ammonia",
    desc: "Pure, farm-fresh grains with absolutely no harmful chemicals.",
  },
  {
    icon: ShieldCheck,
    title: "Premium Raw Materials",
    desc: "Hand-picked paddy and grains sourced from trusted local farms.",
  },
  {
    icon: Package,
    title: "Hygienic Packaging",
    desc: "Modern, food-safe packing that locks in freshness and quality.",
  },
];

const STATS = [
  { value: "2017", label: "Incorporated" },
  { value: "2", label: "Manufacturing Units" },
  { value: "MSME", label: "Registered" },
  { value: "FSSAI", label: "Certified" },
];

const CERTIFICATIONS = ["MSME (Udyam)", "FSSAI", "Trade License", "Fire License"];

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden py-10 md:py-16"
    >
      {/* soft decorative blobs */}
      <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-[#8BC34A]/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#2F6B2F]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-8 lg:grid-cols-2 lg:gap-16">
        {/* Text column */}
        <div>
          <span
            className="inline-block text-sm font-semibold uppercase"
            style={{ color: "#D4AF37", letterSpacing: "0.18em" }}
          >
            About the Company
          </span>

          <h2
            className="mt-4 text-3xl leading-tight text-[#2F6B2F] sm:text-4xl lg:text-[2.75rem]"
            style={{ fontFamily: "var(--font-display)", fontWeight: 600 }}
          >
            Crafting wholesome{" "}
            <span
              style={{
                fontFamily: "var(--font-sans)",
                fontWeight: 800,
                letterSpacing: "0.01em",
              }}
            >
              SUJALA
            </span>{" "}
            foods since 2017.
          </h2>

          <p className="mt-5 text-base leading-relaxed text-[#3a4636]">
            SUJALA is the flagship brand of{" "}
            <span className="font-semibold text-[#2F6B2F]">
              Apphia Barter (India) Pvt. Ltd. (ABIPL)
            </span>{" "}
            — incorporated on 19th June 2017 and approved by the Ministry of
            Corporate Affairs, Government of India. From our home in Harinavi,
            Kolkata, West Bengal, we manufacture, pack and trade wholesome
            agriculture and processed foods.
          </p>
          {/* <p className="mt-4 text-base leading-relaxed text-[#3a4636]">
            Across two dedicated units we craft Puffed Rice (Muri), Parched Rice
            (Khoi) and Poha (Chira), along with Noodles, Pasta and Sevian —
            made the traditional way, with modern hygiene and no urea or
            ammonia.{" "}
            <em className="not-italic font-semibold text-[#2F6B2F]">
              Let&apos;s Go Healthy.
            </em>
          </p> */}

          {/* Feature grid */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {FEATURES.map((f) => (
              <div key={f.title} className="flex gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2F6B2F]/10 text-[#2F6B2F]">
                  <f.icon size={20} strokeWidth={2} />
                </span>
                <div>
                  <h3
                    className="text-base font-semibold text-[#16280f]"
                    style={{ fontFamily: "var(--font-sans)" }}
                  >
                    {f.title}
                  </h3>
                  <p className="mt-1 text-sm leading-snug text-[#5a6650]">
                    {f.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Stats */}
          {/* <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col">
                <span
                  className="text-2xl text-[#2F6B2F]"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}
                >
                  {s.value}
                </span>
                <span className="text-xs uppercase tracking-wider text-[#7a8570]">
                  {s.label}
                </span>
              </div>
            ))}
          </div> */}

     

          <div className="mt-9 flex  gap-4">
            <Button href="/about" variant="primary">
              Read Our Story
            </Button>
            <Button href="/products" variant="outline">
              Explore 
            </Button>
          </div>

         
        </div>

        {/* Image column */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-3xl bg-white p-4">
            <Image
              src="/images/about/about.png"
              alt="SUJALA — from our fields to your table"
              width={600}
              height={400}
              className="h-auto w-full rounded-2xl object-cover"
            />
          </div>

          
        </div>
      </div>
    </section>
  );
}
