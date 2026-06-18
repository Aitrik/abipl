import Image from "next/image";

interface PageHeroProps {
  badge?: string;
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  className?: string;
}

export default function PageHero({
  badge,
  title,
  description,
  image,
  imageAlt = "Banner Image",
  className = "",
}: PageHeroProps) {
  return (
    <section
      className={`relative overflow-hidden bg-[#16311F] ${className}`}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid min-h-[320px] items-center gap-10 pt-18 pb-6 lg:grid-cols-2 lg:pt-24">
          {/* Content */}
          <div>
            {badge && (
              <span className="inline-flex rounded-full bg-[#A6CE39]/20 px-4 py-2 text-sm font-medium text-[#C8EE74]">
                {badge}
              </span>
            )}

            <h1 className="mt-5 text-4xl font-bold leading-tight text-white md:text-5xl">
              {title}
            </h1>

            {description && (
              <p className="mt-5 max-w-xl text-sm leading-8 text-gray-300">
                {description}
              </p>
            )}
          </div>

        </div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute -top-20 right-0 h-72 w-72 rounded-full bg-[#A6CE39]/10 blur-3xl" />
    </section>
  );
}