import { C } from "../constants.js";

function Footer() {
  return (
    <footer style={{ background: "#ddeef8", paddingTop: 60 }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr 1fr 1fr 1.8fr",
            gap: 40,
          }}
        >
          {/* Brand */}
          <div>
            <div style={{ marginBottom: 16 }}>
              <span
                style={{ fontSize: 26, fontWeight: 800, letterSpacing: -1 }}
              >
                <span style={{ color: C.orange }}>e</span>
                <span style={{ color: C.blue }}>GOV</span>
              </span>
              <span
                style={{
                  display: "block",
                  fontSize: 10,
                  letterSpacing: 3,
                  color: C.muted,
                }}
              >
                FOUNDATION
              </span>
            </div>
            <p
              style={{
                fontSize: 13.5,
                color: C.muted,
                lineHeight: 1.6,
                maxWidth: 240,
                marginBottom: 22,
              }}
            >
              Catalysing digital transformation in public service delivery at
              speed & scale.
            </p>
            <div style={{ display: "flex", gap: 10 }}>
              {[
                ["f", "Facebook"],
                ["𝕏", "Twitter"],
                ["in", "LinkedIn"],
                ["▶", "YouTube"],
              ].map(([icon, label]) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    border: "1.5px solid #b8cfe0",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: C.blue,
                    fontSize: 14,
                    textDecoration: "none",
                    transition: "all .2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = C.blue;
                    e.currentTarget.style.borderColor = C.blue;
                    e.currentTarget.style.color = "#fff";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "transparent";
                    e.currentTarget.style.borderColor = "#b8cfe0";
                    e.currentTarget.style.color = C.blue;
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Useful links */}
          <div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: 1.5,
                color: C.blue,
                marginBottom: 18,
              }}
            >
              Useful Links
            </div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {["Home", "Our Impact", "DIGIT Families"].map((l) => (
                <li key={l} style={{ marginBottom: 10 }}>
                  <a
                    href="#"
                    style={{
                      fontSize: 13.5,
                      color: C.muted,
                      textDecoration: "none",
                      transition: "color .2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = C.blue)}
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = C.muted)
                    }
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* More links */}
          <div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                marginBottom: 18,
                opacity: 0,
              }}
            >
              –
            </div>
            <ul
              style={{ listStyle: "none", padding: 0, margin: 0, marginTop: 8 }}
            >
              {["Our People", "Financials", "Contact Us"].map((l) => (
                <li key={l} style={{ marginBottom: 10 }}>
                  <a
                    href="#"
                    style={{
                      fontSize: 13.5,
                      color: C.muted,
                      textDecoration: "none",
                      transition: "color .2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = C.blue)}
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.color = C.muted)
                    }
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Subscribe */}
          <div>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                color: C.blue,
                marginBottom: 8,
              }}
            >
              Subscribe Now
            </div>
            <p
              style={{
                fontSize: 13,
                color: C.muted,
                marginBottom: 16,
                lineHeight: 1.5,
              }}
            >
              Receive regular updates on our monthly newsletter – DOT – in your
              inbox.
            </p>
            <div
              style={{
                display: "flex",
                borderRadius: 8,
                overflow: "hidden",
                border: "1.5px solid #c0d8e8",
                background: "#fff",
              }}
            >
              <input
                type="email"
                placeholder="Enter Your Email"
                style={{
                  flex: 1,
                  border: "none",
                  outline: "none",
                  padding: "13px 16px",
                  fontSize: 14,
                  fontFamily: "inherit",
                  background: "transparent",
                }}
              />
              <button
                style={{
                  background: C.orange,
                  border: "none",
                  padding: "0 18px",
                  cursor: "pointer",
                  color: "#fff",
                  fontSize: 18,
                  transition: "background .2s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "#d4681a")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = C.orange)
                }
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            marginTop: 50,
            padding: "18px 0",
            borderTop: "1px solid #c0d8e8",
            fontSize: 12.5,
            color: C.muted,
            display: "flex",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <span>© 2025 eGov Foundation. All rights reserved.</span>
          <span style={{ display: "flex", gap: 12 }}>
            <a href="#" style={{ color: C.muted, textDecoration: "none" }}>
              Privacy Policy
            </a>
            <span>|</span>
            <a href="#" style={{ color: C.muted, textDecoration: "none" }}>
              Terms of Use
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
