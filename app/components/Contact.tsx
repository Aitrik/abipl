"use client";

import {
  Mail,
  MapPin,
  Phone,

} from "lucide-react";
import Image from "next/image";

export default function ContactSection() {
  return (
    <section className="bg-[#FBF0DB] py-6">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="overflow-hidden rounded-[32px] border border-gray-300 bg-white shadow-xl">
          <div className="grid lg:grid-cols-[35%_65%]">
            {/* LEFT SIDE */}
            <div className="flex flex-col justify-between p-8">
              <div>
                <div className="mb-10">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white p-1 sm:h-20 sm:w-20">
                    <Image
                      src="/images/abipl_logo.webp"
                      alt="SUJALA — Apphia Barter India Pvt. Ltd."
                      width={60}
                      height={60}
                      className="h-full w-full object-contain"
                      priority
                    />
                  </span>
                </div>

                <div className="space-y-8">
                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border">
                      <Mail size={20} />
                    </div>

                    <div>
                      <h4 className="font-semibold">Email Us</h4>
                      <p className="text-sm text-gray-500">
                        We're here to help.
                      </p>

                      <p className="mt-2 font-medium">
                        abiplcare@gmail.com <br />helpdesk@abipl.net
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border">
                      <MapPin size={20} />
                    </div>

                    <div>
                      <h4 className="font-semibold">
                        Visit Us
                      </h4>

                      <p className="mt-2 text-sm leading-7 text-gray-600">
                        607 MANICKPUR NASKARPARA HARINAVI<br /> KOLKATA – 700148
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border">
                      <Phone size={20} />
                    </div>

                    <div>
                      <h4 className="font-semibold">
                        Call Us
                      </h4>

                      <p className="text-sm text-gray-500">
                        Mon-Sat • 9am to 6pm
                      </p>

                      <p className="mt-2 font-medium">
                        +91-7890664415 (WHATSAPP) <br /> +91-9831045341
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* SOCIALS */}
              {/* <div className="mt-10 flex gap-3">
                {[
                  Facebook,
                  Instagram,
                  Linkedin,
                ].map((Icon, i) => (
                  <button
                    key={i}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border transition hover:bg-[#16311F] hover:text-white"
                  >
                    <Icon size={18} />
                  </button>
                ))}
              </div> */}
            </div>

            {/* RIGHT SIDE */}
            <div className="bg-[#B7F15D] p-8">
              <div className="max-w-3xl">
                <h2 className="text-4xl font-bold leading-tight text-[#111827] ">
                  Let's Build Something Healthy Together.
                </h2>

                <p className="mt-5 text-lg text-gray-700">
                  Tell us about your inquiry and our team
                  will get back to you shortly.
                </p>

                <form className="mt-6 space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full border-b border-black/40 bg-transparent pb-2 outline-none placeholder:text-black/60"
                    />
                  </div>

                  <div>
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="w-full border-b border-black/40 bg-transparent pb-2 outline-none placeholder:text-black/60"
                    />
                  </div>

                  <div>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your requirement..."
                      className="w-full resize-none border-b border-black/40 bg-transparent pb-2 outline-none placeholder:text-black/60"
                    />
                  </div>

                  <div>
                    <h4 className="mb-5 font-medium">
                      What are you interested in?
                    </h4>

                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {[
                        "Retail Partnership",
                        "Distributor Inquiry",
                        "Bulk Orders",
                        "Product Information",
                        "Export Inquiry",
                        "Other",
                      ].map((item) => (
                        <label
                          key={item}
                          className="flex cursor-pointer items-center gap-3"
                        >
                          <input
                            type="checkbox"
                            className="h-4 w-4"
                          />
                          <span>{item}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full rounded-full cursor-pointer bg-[#2f6b2f] px-6 py-2.5 font-semibold text-white transition hover:bg-[#16280f]"
                  >
                    Send Inquiry
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}