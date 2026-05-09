"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [loginHovered, setLoginHovered] = useState(false);
  const [ctaHovered, setCtaHovered] = useState(false);
  const router = useRouter();


  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#FAF8F5",
        display: "flex",
        flexDirection: "column",
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        color: "#1A1714",
        overflowX: "hidden",
      }}
    >
      {/* Google Fonts */}
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,900;1,400&family=Cormorant+Garamond:wght@300;400&family=DM+Mono:wght@300;400&display=swap"
        rel="stylesheet"
      />

      {/* ── NAVBAR ── */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          borderBottom: "1px solid #E8E4DE",
          backgroundColor: "rgba(250,248,245,0.92)",
          backdropFilter: "blur(12px)",
          WebkitBackdropFilter: "blur(12px)",
        }}
      >
        <nav
          style={{
            maxWidth: "1280px",
            margin: "0 auto",
            padding: "0 2rem",
            height: "64px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          {/* Logo */}
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="1" y="1" width="8" height="8" stroke="#C9A96E" strokeWidth="1" />
              <rect x="11" y="11" width="8" height="8" fill="rgba(201,169,110,0.18)" stroke="#C9A96E" strokeWidth="1" />
            </svg>
            <span
              style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontWeight: 700,
                fontSize: "1.2rem",
                letterSpacing: "0.04em",
                color: "#1A1714",
              }}
            >
              MyStore
            </span>
          </div>

          {/* Nav Links */}
          <div style={{ display: "flex", alignItems: "center", gap: "2.5rem" }}>
            {[
              { name: "Home", path: "/" },
              { name: "Products", path: "/admin/product" },
              { name: "About", path: "#" }
            ].map((item) => (
              <a
                key={item.name}
                href={item.path}
                onClick={(e) => {
                  if (item.path !== "#") {
                    e.preventDefault();
                    router.push(item.path);
                  }
                }}
                onMouseEnter={() => setHoveredLink(item.name)}
                onMouseLeave={() => setHoveredLink(null)}
                style={{
                  fontFamily: "'DM Mono', monospace",
                  fontSize: "0.65rem",
                  fontWeight: 300,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  color: hoveredLink === item.name ? "#1A1714" : "#8C8680",
                  transition: "color 0.2s ease",
                  paddingBottom: "2px",
                  borderBottom: hoveredLink === item.name ? "1px solid #C9A96E" : "1px solid transparent",
                  cursor: "pointer",
                }}
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Login Button */}
          <a
            onClick={() => router.push("/login")}
            onMouseEnter={() => setLoginHovered(true)}
            onMouseLeave={() => setLoginHovered(false)}
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.62rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              textDecoration: "none",
              border: "1px solid #C9A96E",
              padding: "0.5rem 1.3rem",
              transition: "all 0.2s ease",
              backgroundColor: loginHovered ? "#C9A96E" : "transparent",
              color: loginHovered ? "#FAF8F5" : "#1A1714",
            }}
          >
            Login
          </a>
        </nav>
      </header>

      {/* ── HERO ── */}
      <main
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "4rem 2rem",
        }}
      >
        {/* Eyebrow */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            marginBottom: "2rem",
          }}
        >
          <div style={{ width: "28px", height: "1px", background: "#C9A96E" }} />
          <span
            style={{
              fontFamily: "'DM Mono', monospace",
              fontSize: "0.6rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              color: "#C9A96E",
            }}
          >
            Est. 2024
          </span>
          <div style={{ width: "28px", height: "1px", background: "#C9A96E" }} />
        </div>

        {/* Headline */}
        <h1
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(3.5rem, 10vw, 8rem)",
            fontWeight: 900,
            lineHeight: 1.0,
            letterSpacing: "-0.02em",
            marginBottom: "0.5rem",
            color: "#1A1714",
          }}
        >
          Welcome
        </h1>
        <h1
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(2.8rem, 8vw, 6.5rem)",
            fontWeight: 400,
            fontStyle: "italic",
            lineHeight: 1.1,
            letterSpacing: "-0.01em",
            marginBottom: "2rem",
            color: "#3D3530",
          }}
        >
          to my shop
        </h1>

        {/* Divider */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem", marginBottom: "2rem" }}>
          <div style={{ width: "80px", height: "1px", background: "#E8E4DE" }} />
          <div
            style={{
              width: "5px",
              height: "5px",
              backgroundColor: "#C9A96E",
              transform: "rotate(45deg)",
            }}
          />
          <div style={{ width: "80px", height: "1px", background: "#E8E4DE" }} />
        </div>

        {/* Subtitle */}
        <p
          style={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontSize: "clamp(1rem, 2.5vw, 1.25rem)",
            fontWeight: 300,
            color: "#8C8680",
            letterSpacing: "0.04em",
            maxWidth: "420px",
            lineHeight: 1.8,
            marginBottom: "2.5rem",
          }}
        >
          Curated collections, crafted with care.
          <br />
          Discover something exceptional today.
        </p>

        {/* CTA */}
        <a
          href="/admin/product"
          onClick={(e) => {
            e.preventDefault();
            router.push("/admin/product");
          }}
          onMouseEnter={() => setCtaHovered(true)}
          onMouseLeave={() => setCtaHovered(false)}
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.65rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            textDecoration: "none",
            color: ctaHovered ? "#1A1714" : "#FAF8F5",
            backgroundColor: ctaHovered ? "#FAF8F5" : "#1A1714",
            border: "1px solid #1A1714",
            padding: "0.9rem 2.2rem",
            transition: "all 0.2s ease",
            cursor: "pointer",
          }}
        >
          Browse Products
        </a>
      </main>

      {/* ── FOOTER ── */}
      <footer
        style={{
          borderTop: "1px solid #E8E4DE",
          padding: "1.25rem 2rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.55rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#C4BFB9",
          }}
        >
          © 2024 MyStore
        </span>
        <span
          style={{
            fontFamily: "'DM Mono', monospace",
            fontSize: "0.55rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "#C4BFB9",
          }}
        >
          All rights reserved
        </span>
      </footer>
    </div>
  );
}