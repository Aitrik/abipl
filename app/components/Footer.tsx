"use client";

import { Locate, Mail, MapPin, Phone, Pin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const links = [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Products", href: "/products" },
    { label: "Contact", href: "/contact" },
];

export default function Footer() {
    return (
        <footer className="bg-[#16311F] text-white">
            <div className="mx-auto max-w-7xl px-4 md:px-8 py-14">
                <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1.2fr]">
                    {/* Company */}
                    <div>
                        <div className="flex items-center gap-3">
                            <Image
                                src="/images/abipl_logo.webp"
                                alt="ABIPL"
                                width={52}
                                height={52}
                            />

                            <div>
                                <h3
                                    className="text-xl font-bold"
                                    style={{ fontFamily: "var(--font-display)" }}
                                >
                                    APPHIA BARTER
                                </h3>

                                <p className="text-sm text-white/70">
                                    Let's Go Healthy
                                </p>
                            </div>
                        </div>

                        <p className="mt-5 max-w-md text-sm leading-7 text-white/70">
                            Delivering authentic Muri, Khoi, Poha and
                            processed food products through traditional
                            manufacturing practices, hygienic processing
                            and trusted quality standards.
                        </p>
                        <div className="flex items-center gap-4 mt-4">
                             <a
                                href="https://wa.me/917890664415"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Image
                                    src="/images/social/WhatsApp.webp"
                                    alt="Instagram"
                                    width={24}
                                    height={24}
                                />
                            </a>
                            <a
                                href="https://www.instagram.com/sujalaofficial/"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Image
                                    src="/images/social/instagram.svg"
                                    alt="Instagram"
                                    width={24}
                                    height={24}
                                />
                            </a>

                            <a
                                href="https://www.facebook.com/Sujala-113573811653449"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <Image
                                    src="/images/social/facebook.svg"
                                    alt="Facebook"
                                    width={24}
                                    height={24}
                                />
                            </a>
                        </div>
                    </div>

                    {/* Links */}
                    <div>
                        <h4 className="mb-5 text-lg font-semibold">
                            Quick Links
                        </h4>

                        <ul className="space-y-3">
                            {links.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="text-white/70 transition hover:text-[#A6CE39]"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="mb-5 text-lg font-semibold">
                            Contact Information
                        </h4>

                        <div className="space-y-4 text-sm text-white/70">
                            <p className="flex gap-3">
                                <MapPin />
                                607 Manickpur Naskarpara,
                                Harinavi, Kolkata - 700148
                            </p>

                            <p className="flex gap-3"><Mail size={20} />helpdesk@abipl.net</p>

                            <p className="flex gap-3">
                                <Phone size={20} />
                                +91 7890664415
                                <br />
                                +91 9831045341
                            </p>
                        </div>
                    </div>
                </div>


                {/* Bottom */}
                <div className="mt-4 flex flex-col items-center justify-between gap-5 border-t border-white/10 pt-6 text-sm text-white/60 md:flex-row">
                    <p>
                        © {new Date().getFullYear()} Apphia Barter India
                        Pvt. Ltd. All Rights Reserved.
                    </p>

                    <div className="flex items-center gap-4">
                        <p>
                         GSTIN – 19AAPCA7148F1ZB 
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}