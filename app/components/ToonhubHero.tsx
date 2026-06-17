"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";

type ImageItem = { src: string; title: string; desc: string };

const IMAGES: ImageItem[] = [
  {
    src: "/images/hero/muri.png",
    title: "PUFFED RICE",
    desc: "Premium grains puffed the traditional way for a light, crispy bite. No urea, no ammonia — pure, farm-fresh quality. Net 225g.",
  },
  {
    src: "/images/hero/puffed.png",
    title: "PUFFED RICE",
    desc: "Made on a traditional Kadrai machine to keep the original taste alive. Light, airy and wholesome. Available in 250g & 400g.",
  },
  {
    src: "/images/hero/khoi.png",
    title: "PARCHED RICE",
    desc: "Khoi made from select South 24 Parganas paddy, parched the traditional way. A naturally crunchy, wholesome snack. Net 180g.",
  },
  {
    src: "/images/hero/chivra.png",
    title: "INDORI POHA",
    desc: "Authentic Indori-style poha with natural colour and no chemicals. Soft, flavourful and ready for your favourite recipes. Net 500g.",
  },
];

const HERO_BG = "/images/hero/hero-bg.webp";

const EASE = "cubic-bezier(0.4,0,0.2,1)";
const DURATION = 650;

const GRAIN_SVG =
  "data:image/svg+xml," +
  encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(#n)' opacity='0.08'/></svg>`,
  );

type Role = "center" | "left" | "right" | "back";

export default function ToonhubHero() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const isAnimatingRef = useRef(false);

  // Preload all images + track mobile breakpoint.
  useEffect(() => {
    IMAGES.forEach((item) => {
      const img = new window.Image();
      img.src = item.src;
    });

    const onResize = () => setIsMobile(window.innerWidth < 640);
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const navigate = useCallback((direction: "next" | "prev") => {
    if (isAnimatingRef.current) return;
    isAnimatingRef.current = true;
    setActiveIndex((prev) =>
      direction === "next" ? (prev + 1) % 4 : (prev + 3) % 4,
    );
    window.setTimeout(() => {
      isAnimatingRef.current = false;
    }, DURATION);
  }, []);

  // Drag / swipe support.
  const dragStartXRef = useRef<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);

  const endDrag = useCallback(
    (clientX: number | null) => {
      const start = dragStartXRef.current;
      dragStartXRef.current = null;
      setIsPaused(false);
      if (start === null || clientX === null) return;
      const dx = clientX - start;
      if (dx <= -50) navigate("next");
      else if (dx >= 50) navigate("prev");
    },
    [navigate],
  );

  const onPointerDown = (e: React.PointerEvent) => {
    dragStartXRef.current = e.clientX;
    setIsPaused(true);
  };
  const onPointerUp = (e: React.PointerEvent) => endDrag(e.clientX);
  const onPointerLeave = () => endDrag(null);

  // Autoplay (infinite): advances every 3.5s, restarts after each settle,
  // and pauses while the user is dragging.
  useEffect(() => {
    if (isPaused) return;
    const id = window.setTimeout(() => navigate("next"), 3500);
    return () => window.clearTimeout(id);
  }, [activeIndex, isPaused, navigate]);

  // Role assignment derived from activeIndex.
  const center = activeIndex;
  const left = (activeIndex + 3) % 4;
  const right = (activeIndex + 1) % 4;
  const back = (activeIndex + 2) % 4;

  const roleOf = (index: number): Role => {
    if (index === center) return "center";
    if (index === left) return "left";
    if (index === right) return "right";
    return "back";
  };

  const roleStyle = (role: Role): React.CSSProperties => {
    switch (role) {
      case "center":
        return {
          transform: `translateX(-50%) scale(${isMobile ? 0.95 : 1})`,
          transformOrigin: "bottom center",
          filter: "blur(0px)",
          opacity: 1,
          zIndex: 20,
          left: "50%",
          height: isMobile ? "68%" : "88%",
          bottom: isMobile ? "6%" : "4%",
        };
      case "left":
        return {
          transform: "translateX(-50%) scale(1)",
          filter: "blur(2px)",
          opacity: 0.85,
          zIndex: 10,
          left: isMobile ? "20%" : "30%",
          height: isMobile ? "16%" : "28%",
          bottom: isMobile ? "32%" : "12%",
        };
      case "right":
        return {
          transform: "translateX(-50%) scale(1)",
          filter: "blur(2px)",
          opacity: 0.85,
          zIndex: 10,
          left: isMobile ? "80%" : "70%",
          height: isMobile ? "16%" : "28%",
          bottom: isMobile ? "32%" : "12%",
        };
      case "back":
        return {
          transform: "translateX(-50%) scale(1)",
          filter: "blur(4px)",
          opacity: 1,
          zIndex: 5,
          left: "50%",
          height: isMobile ? "13%" : "22%",
          bottom: isMobile ? "32%" : "12%",
        };
    }
  };

  return (
    <div
      className="relative w-full overflow-hidden"
      style={{
        backgroundImage: `url("${HERO_BG}")`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        fontFamily: "var(--font-sans)",
      }}
    >
      <div
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerLeave}
        style={{
          position: "relative",
          width: "100%",
          height: "100vh",
          overflow: "hidden",
          touchAction: "pan-y",
          cursor: "grab",
        }}
      >
        {/* 0. Legibility overlay over the farm background */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 1,
            background:
              "linear-gradient(to bottom, rgba(20,38,16,0.45) 0%, rgba(20,38,16,0.15) 35%, rgba(20,38,16,0.35) 75%, rgba(20,38,16,0.6) 100%)",
          }}
        />

        {/* 1. Grain overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            zIndex: 50,
            backgroundImage: `url("${GRAIN_SVG}")`,
            backgroundSize: "200px 200px",
            backgroundRepeat: "repeat",
            opacity: 0.4,
          }}
        />

  

        {/* 3b. Mobile-only title + description (centered in the upper space) */}
        <div
          className="absolute top-[26%] left-4 right-4 sm:hidden"
          style={{ zIndex: 60 }}
        >
          <p
            className="font-bold uppercase tracking-widest mb-2 text-2xl"
            style={{
              color: "#ffffff",
              opacity: 0.95,
              fontFamily: "var(--font-display)",
              letterSpacing: "0.06em",
              transition: `opacity ${DURATION}ms ${EASE}`,
            }}
          >
            {IMAGES[activeIndex].title}
          </p>
          <p
            className="text-sm"
            style={{
              color: "#ffffff",
              opacity: 0.85,
              lineHeight: 1.6,
              maxWidth: 340,
              transition: `opacity ${DURATION}ms ${EASE}`,
            }}
          >
            {IMAGES[activeIndex].desc}
          </p>
        </div>

        {/* 4. Carousel */}
        <div className="absolute inset-0" style={{ zIndex: 3 }}>
          {IMAGES.map((item, index) => (
            <div
              key={item.src}
              style={{
                position: "absolute",
                aspectRatio: "0.6 / 1",
                transition: `transform ${DURATION}ms ${EASE}, filter ${DURATION}ms ${EASE}, opacity ${DURATION}ms ${EASE}, left ${DURATION}ms ${EASE}`,
                willChange: "transform, filter, opacity",
                ...roleStyle(roleOf(index)),
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt=""
                draggable={false}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  objectPosition: "bottom center",
                }}
              />
            </div>
          ))}
        </div>

        {/* 5. Bottom-left text + nav buttons */}
        <div
          className="absolute bottom-6 left-4 sm:bottom-20 sm:left-24"
          style={{ zIndex: 60, maxWidth: 320 }}
        >
          <p
            className="hidden sm:block font-bold uppercase tracking-widest mb-2 sm:mb-3 text-base sm:text-[35px]"
            style={{
              color: "#ffffff",
              opacity: 0.95,
              fontFamily: "var(--font-display)",
              letterSpacing: "0.06em",
              transition: `opacity ${DURATION}ms ${EASE}`,
            }}
          >
            {IMAGES[activeIndex].title}
          </p>
          <p
            className="hidden sm:block text-xs sm:text-sm mb-4 sm:mb-5"
            style={{
              color: "#ffffff",
              opacity: 0.85,
              lineHeight: 1.6,
              transition: `opacity ${DURATION}ms ${EASE}`,
            }}
          >
            {IMAGES[activeIndex].desc}
          </p>
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              type="button"
              aria-label="Previous figurine"
              onClick={() => navigate("prev")}
              className="flex items-center justify-center rounded-full w-12 h-12 sm:w-16 sm:h-16"
              style={{
                backgroundColor: "transparent",
                border: "2px solid #ffffff",
                color: "#ffffff",
                transition: "transform 150ms, background-color 150ms",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.08)";
                e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              <ArrowLeft size={26} strokeWidth={2.25} />
            </button>
            <button
              type="button"
              aria-label="Next figurine"
              onClick={() => navigate("next")}
              className="flex items-center justify-center rounded-full w-12 h-12 sm:w-16 sm:h-16"
              style={{
                backgroundColor: "transparent",
                border: "2px solid #ffffff",
                color: "#ffffff",
                transition: "transform 150ms, background-color 150ms",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.08)";
                e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.12)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.backgroundColor = "transparent";
              }}
            >
              <ArrowRight size={26} strokeWidth={2.25} />
            </button>
          </div>
        </div>

        {/* 6. Bottom-right link */}
        <Link
          href="/products"
          className="absolute bottom-6 right-4 sm:bottom-20 sm:right-10 flex items-center"
          style={{
            zIndex: 60,
            fontFamily: "var(--font-display)",
            fontSize: "clamp(20px, 4vw, 30px)",
            fontWeight: 600,
            color: "#ffffff",
            opacity: 0.95,
            letterSpacing: "0.04em",
            lineHeight: 1,
            textTransform: "uppercase",
            textDecoration: "none",
            transition: "opacity 200ms",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.opacity = "1")}
          onMouseLeave={(e) => (e.currentTarget.style.opacity = "0.95")}
        >
          EXPLORE ALL
          <ArrowRight
            className="w-5 h-5 sm:w-8 sm:h-8 ml-2"
            strokeWidth={2.25}
          />
        </Link>
      </div>
    </div>
  );
}
