import { C } from "../constants.js";

function DigitSection() {
  return (
    <section
      style={{
        background:
          "linear-gradient(135deg,#0e1f4d 0%,#1a2e6b 50%,#132255 100%)",
        padding: "80px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -100,
          right: -100,
          width: 500,
          height: 500,
          background:
            "radial-gradient(circle,rgba(42,186,175,.15) 0%,transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div
          className="digit-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 60,
            alignItems: "center",
          }}
        >
          <div>
            {/* DIGIT Logo */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 24,
              }}
            >
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "linear-gradient(135deg,#f07820,#2abaaf,#1b3a6b)",
                }}
              >
                <span
                  style={{
                    color: "#fff",
                    fontWeight: 900,
                    fontSize: 14,
                    letterSpacing: -1,
                  }}
                >
                  DG
                </span>
              </div>
              <div>
                <strong
                  style={{
                    color: "#fff",
                    fontSize: 22,
                    fontWeight: 800,
                    letterSpacing: 2,
                    display: "block",
                  }}
                >
                  DIGIT
                </strong>
                <small
                  style={{
                    color: "rgba(255,255,255,.5)",
                    fontSize: 11,
                    letterSpacing: 1,
                  }}
                >
                  by eGov Foundation
                </small>
              </div>
            </div>
            <h2
              style={{
                color: "#fff",
                fontSize: "clamp(1.8rem,3vw,2.8rem)",
                fontWeight: 400,
                lineHeight: 1.2,
              }}
            >
              Our open source
              <br />
              <strong style={{ fontWeight: 800 }}>
                technology-for-good
                <br />
                platform
              </strong>
            </h2>
            <p
              style={{
                color: "rgba(255,255,255,.7)",
                fontSize: 14.5,
                lineHeight: 1.75,
                maxWidth: 480,
                margin: "20px 0 30px",
              }}
            >
              DIGIT, short for Digital Infrastructure for Governance, Inclusion
              and Transformation is eGov's open source platform with reusable
              building blocks and shared data registries that can be used to
              build solutions in multiple sectors.
            </p>
            <a
              href="#"
              style={{
                border: "2px solid rgba(255,255,255,.6)",
                color: "#fff",
                borderRadius: 50,
                padding: "12px 28px",
                fontWeight: 600,
                fontSize: 14.5,
                background: "transparent",
                textDecoration: "none",
                display: "inline-block",
                transition: "all .25s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255,255,255,.15)";
                e.currentTarget.style.borderColor = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "transparent";
                e.currentTarget.style.borderColor = "rgba(255,255,255,.6)";
              }}
            >
              Explore the platform
            </a>
          </div>

          <div style={{ textAlign: "right" }}>
            <img
              src="https://thumbs.dreamstime.com/b/indian-woman-sofa-smartphone-counting-cash-euro-planning-expenses-online-transfers-young-home-sitting-one-hand-euros-439004444.jpg"
              alt="DIGIT platform user"
              style={{ width: "100%", maxWidth: 420 }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default DigitSection;
