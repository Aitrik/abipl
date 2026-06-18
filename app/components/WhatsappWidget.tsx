"use client";
import { useState } from "react";
import Image from "next/image";

const PHONE = "917890664415";
const WA_URL = `https://wa.me/${PHONE}`;
const WA_ICON = "/images/social/WhatsApp.webp";

export default function WhatsAppWidget() {
    const [open, setOpen] = useState(false);

    return (
        <>
            {/* Chat Popup */}
            {open && (
                <div
                    style={{
                        position: "fixed",
                        bottom: "90px",
                        left: "24px",
                        zIndex: 9999,
                        width: "350px",
                        borderRadius: "16px",
                        overflow: "hidden",
                        boxShadow: "0 8px 32px rgba(0,0,0,0.18)",
                        fontFamily: "Inter, sans-serif",
                        animation: "wa-popup-in 0.25s ease",
                    }}
                >
                    {/* Header */}
                    <div
                        style={{
                            background: "#25D366",
                            padding: "16px 18px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                        }}
                    >
                        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                            <div
                                style={{
                                    width: "42px",
                                    height: "42px",
                                    borderRadius: "50%",
                                    background: "rgba(255,255,255,0.25)",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    flexShrink: 0,
                                    overflow: "hidden",
                                }}
                            >
                                <Image
                                    src={WA_ICON}
                                    alt="WhatsApp"
                                    width={36}
                                    height={36}
                                    style={{ objectFit: "contain" }}
                                />
                            </div>
                            <div>
                                <div
                                    style={{
                                        color: "#fff",
                                        fontWeight: "700",
                                        fontSize: "15px",
                                        lineHeight: "1.2",
                                    }}
                                >
                                    ABIPL
                                </div>
                                <div style={{ color: "rgba(255,255,255,0.85)", fontSize: "12px" }}>
                                    Typically replies instantly
                                </div>
                            </div>
                        </div>
                        <button
                            onClick={() => setOpen(false)}
                            aria-label="Close chat"
                            style={{
                                background: "rgba(255,255,255,0.2)",
                                border: "none",
                                borderRadius: "50%",
                                width: "28px",
                                height: "28px",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                color: "#fff",
                                fontSize: "18px",
                                lineHeight: 1,
                                flexShrink: 0,
                            }}
                        >
                            ×
                        </button>
                    </div>

                    {/* Body */}
                    <div
                        style={{
                            background: "#f0f8f0",
                            padding: "18px 16px",
                            display: "flex",
                            flexDirection: "column",
                            gap: "10px",
                        }}
                    >
                        {/* Message bubbles */}
                        <div
                            style={{
                                background: "#fff",
                                borderRadius: "12px 12px 12px 2px",
                                padding: "10px 14px",
                                fontSize: "14px",
                                color: "#333",
                                boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
                                maxWidth: "90%",
                            }}
                        >
                            Hi 👋, welcome to{" "}
                            <strong>APPHIA BARTER INDIA PVT LTD</strong>
                        </div>
                        <div
                            style={{
                                background: "#fff",
                                borderRadius: "12px 12px 12px 2px",
                                padding: "10px 14px",
                                fontSize: "14px",
                                color: "#333",
                                boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
                                maxWidth: "90%",
                            }}
                        >
                            How Can we help you?
                        </div>

                        {/* Open Chat button */}
                        <a
                            href={WA_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                                marginTop: "6px",
                                background: "#25D366",
                                color: "#fff",
                                fontWeight: "700",
                                fontSize: "15px",
                                padding: "13px 22px",
                                borderRadius: "50px",
                                textDecoration: "none",
                                boxShadow: "0 4px 14px rgba(37,211,102,0.3)",
                                transition: "transform 0.15s, box-shadow 0.15s, background 0.15s",
                            }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.background = "#1ebe5d";
                                e.currentTarget.style.transform = "scale(1.04)";
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.background = "#25D366";
                                e.currentTarget.style.transform = "scale(1)";
                            }}
                        >
                            Open Chat
                            <Image src={WA_ICON} alt="" width={20} height={20} style={{ objectFit: "contain" }} />
                        </a>
                    </div>
                </div>
            )}

            {/* Floating WhatsApp Button */}
            <button
                onClick={() => setOpen((prev) => !prev)}
                aria-label="Chat on WhatsApp"
                style={{
                    position: "fixed",
                    bottom: "24px",
                    left: "24px",
                    zIndex: 9999,
                    width: "60px",
                    height: "60px",
                    borderRadius: "50%",
                    background: "transparent",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    filter: "drop-shadow(0 4px 12px rgba(37,211,102,0.55))",
                    transition: "transform 0.2s, filter 0.2s",
                    animation: "wa-pulse 2.5s infinite",
                }}
                onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.12)";
                    e.currentTarget.style.filter = "drop-shadow(0 6px 18px rgba(37,211,102,0.75))";
                }}
                onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                    e.currentTarget.style.filter = "drop-shadow(0 4px 12px rgba(37,211,102,0.55))";
                }}
            >
                <Image
                    src={WA_ICON}
                    alt="Chat on WhatsApp"
                    width={60}
                    height={60}
                    style={{ objectFit: "contain" }}
                />
            </button>

            {/* Keyframe styles */}
            <style>{`
        @keyframes wa-pulse {
          0%, 100% { filter: drop-shadow(0 4px 12px rgba(37,211,102,0.55)); }
          50% { filter: drop-shadow(0 4px 22px rgba(37,211,102,0.9)); }
        }
        @keyframes wa-popup-in {
          from { opacity: 0; transform: translateY(16px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
        </>
    );
}