import { C } from "../constants.js";

function Hero() {
  return (
    <section
      style={{
        background:
          "linear-gradient(135deg,#e8f4fd 0%,#f5faff 60%,#daf0ee 100%)",
        minHeight: "88vh",
        display: "flex",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        padding: "60px 0 0",
      }}
    >
      {/* Radial glow */}
      <div
        style={{
          position: "absolute",
          right: -60,
          bottom: -60,
          width: 680,
          height: 500,
          background:
            "radial-gradient(ellipse at 60% 50%,rgba(42,186,175,.18) 0%,transparent 70%)",
          borderRadius: "50%",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          width: "100%",
        }}
      >
        <div
          className="hero-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 48,
            alignItems: "center",
          }}
        >
          {/* Left */}
          <div style={{ paddingBottom: 60 }}>
            <h1
              style={{
                fontSize: "clamp(2.2rem,4vw,3.4rem)",
                fontWeight: 400,
                lineHeight: 1.15,
                color: C.blue,
                margin: 0,
              }}
            >
              20 years of digital
              <br />
              transformation in
              <br />
              public service delivery
            </h1>
            <h1
              style={{
                fontSize: "clamp(2.2rem,4vw,3.4rem)",
                fontWeight: 800,
                lineHeight: 1.15,
                color: C.blue,
                marginTop: 4,
              }}
            >
              It's possible.
            </h1>
            <p
              style={{
                fontSize: 15,
                color: C.muted,
                lineHeight: 1.7,
                maxWidth: 460,
                margin: "20px 0 32px",
              }}
            >
              Catalysts. Ecosystem enablers. Problem Solvers.
              <br />
              At eGov, we're driven by the power of open digital infrastructure
              and ecosystems to enable governments deliver accessible, inclusive
              and transparent services to every citizen.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
              <a
                href="#"
                style={{
                  background: C.teal,
                  color: "#fff",
                  border: "none",
                  padding: "13px 28px",
                  borderRadius: 50,
                  fontWeight: 600,
                  fontSize: 15,
                  textDecoration: "none",
                  display: "inline-block",
                  transition: "background .25s, transform .2s, box-shadow .2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = C.tealDark;
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow =
                    "0 8px 20px rgba(42,186,175,.35)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = C.teal;
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                Our Approach
              </a>
              <a
                href="#"
                style={{
                  background: "transparent",
                  color: C.text,
                  border: "2px solid #ccd6e0",
                  padding: "11px 26px",
                  borderRadius: 50,
                  fontWeight: 600,
                  fontSize: 15,
                  textDecoration: "none",
                  display: "inline-block",
                  transition: "border-color .2s, color .2s, transform .2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = C.blue;
                  e.currentTarget.style.color = C.blue;
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#ccd6e0";
                  e.currentTarget.style.color = C.text;
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                Our Impact
              </a>
            </div>
          </div>

          {/* Right image */}
          <div
            style={{
              position: "relative",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                position: "absolute",
                bottom: 0,
                right: -20,
                width: "105%",
                height: "85%",
                background:
                  "linear-gradient(135deg,#3bc5bb 0%,#2abaaf 40%,#1da7dc 100%)",
                borderRadius: "120px 0 0 60px",
                zIndex: 0,
                opacity: 0.22,
              }}
            />
            <div
              style={{
                position: "relative",
                zIndex: 1,
                borderRadius: 20,
                overflow: "hidden",
                background:
                  "linear-gradient(135deg,rgba(59,197,187,.13),rgba(29,167,220,.13))",
              }}
            >
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80"
                alt="Citizens using digital services"
                style={{
                  width: "100%",
                  maxWidth: 560,
                  borderRadius: 20,
                  display: "block",
                }}
              />
            </div>
            {/* Birds */}
            <svg
              style={{
                position: "absolute",
                top: 60,
                right: 80,
                opacity: 0.6,
                zIndex: 2,
              }}
              width="100"
              height="40"
              viewBox="0 0 100 40"
            >
              <path
                d="M10,20 Q15,14 20,20 Q25,14 30,20"
                stroke={C.blue}
                strokeWidth="2"
                fill="none"
                opacity=".5"
              />
              <path
                d="M40,12 Q45,6 50,12 Q55,6 60,12"
                stroke={C.blue}
                strokeWidth="2"
                fill="none"
                opacity=".4"
              />
              <path
                d="M70,5 Q74,0 78,5 Q82,0 86,5"
                stroke={C.blue}
                strokeWidth="1.5"
                fill="none"
                opacity=".3"
              />
            </svg>
          </div>
        </div>
      </div>

      {/* Wave */}
      <div
        style={{
          position: "absolute",
          right: 0,
          bottom: 0,
          left: 0,
          width: "100%",
          height: 120,
          background: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 120'%3E%3Cpath fill='%23ffffff' d='M0,64L80,74.7C160,85,320,107,480,106.7C640,107,800,85,960,74.7C1120,64,1280,64,1360,64L1440,64L1440,120L0,120Z'/%3E%3C/svg%3E") no-repeat bottom center`,
          backgroundSize: "cover",
          pointerEvents: "none",
        }}
      />
    </section>
  );
}

export default Hero;
