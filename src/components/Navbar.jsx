import { useState } from "react";
import { C } from "../constants.js";

function Navbar() {
  const [open, setOpen] = useState(false);
  const navLinks = [
    "About Us",
    "Areas of work",
    "Products & Solutions",
    "Our Platform",
    "Ecosystem",
    "Resources",
  ];

  return (
    <nav
      style={{
        background: "#fff",
        boxShadow: "0 2px 12px rgba(0,0,0,.06)",
        padding: "14px 0",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <a
          href="#"
          style={{
            textDecoration: "none",
            display: "flex",
            flexDirection: "column",
            lineHeight: 1,
          }}
        >
          <span style={{ fontSize: 28, fontWeight: 800, letterSpacing: -1 }}>
            <span style={{ color: C.orange }}>e</span>
            <span style={{ color: C.blue }}>GOV</span>
          </span>
          <span
            style={{
              fontSize: 10,
              letterSpacing: 3,
              color: C.muted,
              marginTop: -4,
            }}
          >
            FOUNDATION
          </span>
        </a>

        {/* Desktop nav */}
        <div
          className="desktop-nav"
          style={{ display: "flex", alignItems: "center", gap: 4 }}
        >
          {navLinks.map((l) => (
            <a
              key={l}
              href="#"
              style={{
                fontSize: 14.5,
                fontWeight: 500,
                color: C.text,
                padding: "8px 14px",
                borderRadius: 6,
                textDecoration: "none",
                transition: "background .2s, color .2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#f0f6fb";
                e.currentTarget.style.color = C.blue;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.color = C.text;
              }}
            >
              {l} <span style={{ fontSize: 10 }}>▾</span>
            </a>
          ))}
          <button
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: C.muted,
              marginLeft: 8,
              fontSize: 15,
              padding: "8px",
            }}
          >
            🔍
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="mobile-toggle"
          onClick={() => setOpen(!open)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            fontSize: 22,
            color: C.text,
          }}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          style={{
            padding: "12px 24px",
            borderTop: "1px solid #f0f0f0",
            background: "#fff",
          }}
        >
          {navLinks.map((l) => (
            <a
              key={l}
              href="#"
              style={{
                display: "block",
                padding: "10px 0",
                fontSize: 14,
                fontWeight: 500,
                color: C.text,
                textDecoration: "none",
                borderBottom: "1px solid #f5f5f5",
              }}
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
