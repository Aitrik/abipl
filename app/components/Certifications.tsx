import Image from "next/image";

interface Certification {
  image: string;
  title: string;
}

interface CertificationsSectionProps {
  title: string;
  certifications: Certification[];
}




export default function CertificationsSection({
  title,
  certifications,
}: CertificationsSectionProps) {
  return (
    <section className="relative overflow-hidden bg-[#FBF0DB]">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute bottom-0 left-0 h-40 w-full bg-[url('/images/field-pattern.png')] bg-cover bg-bottom" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 md:px-8">
        <div className="grid gap-4 lg:grid-cols-[260px_1fr] lg:items-center">
          
          {/* Title */}
          <div>
            <h2 className="text-3xl font-bold leading-tight text-[#16311F]">
              {title}
            </h2>

          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {certifications.map((item, index) => (
              <div
                key={index}
                className="flex min-h-[130px] flex-col items-center justify-center rounded-3xl bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative mb-3 h-14 w-24">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-contain"
                  />
                </div>

                <p className="text-sm font-medium text-[#16311F]">
                  {item.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}