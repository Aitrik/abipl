
import Image from "next/image";
import Button from "./Button";

export default function FarmSupportSection() {
  return (
<section className="py-10">
  <div className="max-w-7xl mx-auto px-4 sm:px-8 ">
    <div className="overflow-hidden rounded-[28px] bg-[#16280f]/90">
      <div className="grid md:grid-cols-[42%_58%]">
        {/* Image */}
        <div className="relative">
          <img
            src="/images/about/about1.webp"
            alt="Sujala Packaging Unit"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex items-center px-8 py-8 lg:px-12">
          <div>
            <span className="inline-flex rounded-full bg-[#A6CE39]/20 px-4 py-2 text-sm text-[#A6CE39]">
              Since 2017
            </span>

            <h2 className="mt-4 max-w-2xl text-3xl lg:text-4xl font-semibold leading-tight text-[#C8EE74]">
              Preserving Traditional Taste With Modern Quality Standards
            </h2>

            <p className="mt-4 max-w-2xl text-[15px] leading-7 text-gray-300">
              SUJALA is committed to producing authentic Muri, Khoi and Poha
              using traditional manufacturing methods while maintaining strict
              hygiene and quality control. Every product is carefully processed,
              safely packaged and delivered fresh to consumers.
            </p>

           <Button className="py-2.5 mt-5" href="/contact">
            Learn More
           </Button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
  );
}