import { C } from "../constants.js";

function Supporters() {
  const logos = [
    "CO Impact",
    "Bill & Melinda Gates Foundation",
    "TATA TRUSTS",
    "THE GLOBAL FUND",
    "Nandan Nilekani Philanthropies",
  ];
  return (
    <section style={{ padding: "70px 0", background: "#f9fbfd" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <h2
          style={{
            fontSize: "clamp(1.6rem,2.8vw,2.4rem)",
            fontWeight: 400,
            color: C.blue,
            lineHeight: 1.25,
            marginBottom: 50,
          }}
        >
          Our <strong style={{ fontWeight: 800 }}>Supporters</strong>
        </h2>
        <div
          className="supporters-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(5,1fr)",
            gap: 16,
          }}
        >
          {logos.map((logo) => (
            <div
              key={logo}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                filter: "grayscale(100%)",
                opacity: 0.5,
                padding: 16,
                transition: "filter .3s, opacity .3s",
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.filter = "grayscale(0%)";
                e.currentTarget.style.opacity = 1;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.filter = "grayscale(100%)";
                e.currentTarget.style.opacity = 0.5;
              }}
            >
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 1,
                  color: "#555",
                  whiteSpace: "normal",
                  textAlign: "center",
                }}
              >
                {logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Supporters;
