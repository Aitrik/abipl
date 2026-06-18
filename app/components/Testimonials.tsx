
import { Quote } from "lucide-react";
import Button from "./Button";

const testimonials = [
  {
    name: "Sourav Das",
    role: "Retail Customer",
    image: "https://plus.unsplash.com/premium_photo-1671656349322-41de944d259b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D",
    review:
      "The quality of Sujala Muri is exceptional. It stays fresh, crispy and tastes just like traditionally prepared puffed rice.",
  },
  {
    name: "Anindita Roy",
    role: "Homemaker",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D",
    review:
      "I have been using Sujala products for my family for years. The taste and hygiene standards make it my first choice.",
  },
  {
    name: "Rakesh Sharma",
    role: "Distributor",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8cG9ydHJhaXR8ZW58MHx8MHx8fDA%3D",
    review:
      "Reliable packaging, consistent quality and excellent customer support. Sujala has become one of our best-selling brands.",
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 ">
        {/* Header */}
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="mb-3 inline-flex rounded-full  border border-[#2f6b2f] px-4 py-1.5 text-sm font-medium text-green-800">
              Testimonials
            </span>

            <h2 className="mt-4 text-3xl text-[#2F6B2F] sm:text-4xl lg:text-[2.75rem]">
              What Our Customers Say
            </h2>

            <p className="mt-4 text-gray-600">
              For years, Sujala has been delivering traditional taste,
              freshness and quality to households across West Bengal and
              beyond.
            </p>
          </div>

      
        </div>

        {/* Cards */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="relative rounded-3xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-5 flex text-[#F59E0B]">
                ★★★★★
              </div>

              <p className="mb-8 leading-8 text-gray-600">
                "{item.review}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-12 w-12 rounded-full object-cover"
                />

                <div>
                  <h4 className="font-semibold text-[#16311F]">
                    {item.name}
                  </h4>
                  <p className="text-sm text-gray-500">
                    {item.role}
                  </p>
                </div>
              </div>

              <div className="absolute -top-3 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-[#2F6B2F] text-white">
                <Quote size={16} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}