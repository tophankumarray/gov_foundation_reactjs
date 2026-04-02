import { useState } from "react";
import { C } from "../constants.js";

function BoldApproaches() {
  const [activeTab, setActiveTab] = useState("Public Health");
  const tabs = [
    "Public Health",
    "Public Finance",
    "Local Governance",
    "Water & Sanitation",
  ];

  const cardData = {
    "Public Health": [
      {
        num: "210+",
        desc: "Cities with DIGIT/eGov across India",
        img: "https://dukaan.b-cdn.net/700x700/webp/media/41df944e-bfbf-45ea-aaaf-1f304299c8b9.png",
        color: "linear-gradient(160deg,#35ccc1 0%,#1aadaa 100%)",
      },
      {
        num: "2 Bn",
        desc: "COVID-19 vaccination certificates issued",
        img: "https://media.istockphoto.com/id/679524826/photo/the-doctor-prepares-the-syringe-for-vaccination.jpg?s=612x612&w=0&k=20&c=yZdg4jlAqb4JAnynuNXRxAdmqtqlf3dTmAwkDEF2Nb4=",
        color: "linear-gradient(160deg,#2e75c8 0%,#1b3a6b 100%)",
      },
    ],
    "Public Finance": [
      {
        num: "₹40Cr+",
        desc: "Property tax collected via DIGIT platform",
        img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&q=80",
        color: "linear-gradient(160deg,#35ccc1 0%,#1aadaa 100%)",
      },
      {
        num: "300+",
        desc: "ULBs using online payment systems",
        img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80",
        color: "linear-gradient(160deg,#2e75c8 0%,#1b3a6b 100%)",
      },
    ],
    "Local Governance": [
      {
        num: "500+",
        desc: "Cities using DIGIT governance platform",
        img: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=400&q=80",
        color: "linear-gradient(160deg,#35ccc1 0%,#1aadaa 100%)",
      },
      {
        num: "12M+",
        desc: "Citizen service requests resolved digitally",
        img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
        color: "linear-gradient(160deg,#2e75c8 0%,#1b3a6b 100%)",
      },
    ],
    "Water & Sanitation": [
      {
        num: "400+",
        desc: "Towns with smart water management systems",
        img: "https://images.unsplash.com/photo-1581244277943-fe4a9c777189?w=400&q=80",
        color: "linear-gradient(160deg,#35ccc1 0%,#1aadaa 100%)",
      },
      {
        num: "1M+",
        desc: "Households with digital sanitation tracking",
        img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=400&q=80",
        color: "linear-gradient(160deg,#2e75c8 0%,#1b3a6b 100%)",
      },
    ],
  };

  const cards = cardData[activeTab];

  return (
    <div
      style={{
        position: "relative",
        zIndex: 10,
        marginTop: -60,
        paddingBottom: 80,
        background: "#fff",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div
          style={{
            background: "#fff",
            borderRadius: 20,
            boxShadow: "0 8px 44px rgba(0,0,0,.13)",
            padding: "44px 40px",
          }}
        >
          <div
            className="bold-grid"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 2fr",
              gap: 32,
              alignItems: "start",
            }}
          >
            {/* Left: title + tabs */}
            <div>
              <h2
                style={{
                  fontSize: "clamp(1.4rem,2.2vw,2rem)",
                  fontWeight: 400,
                  color: C.blue,
                  lineHeight: 1.25,
                  marginBottom: 24,
                }}
              >
                Big problems need
                <br />
                <strong style={{ fontWeight: 800 }}>bold approaches</strong>
              </h2>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                {tabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      padding: "13px 22px",
                      borderRadius: 50,
                      fontSize: 14.5,
                      fontWeight: tab === activeTab ? 600 : 500,
                      border: `1.5px solid ${tab === activeTab ? C.blueLight : "#d5e3ee"}`,
                      background: tab === activeTab ? C.blueLight : "#fff",
                      color: tab === activeTab ? "#fff" : C.text,
                      cursor: "pointer",
                      textAlign: "left",
                      width: "100%",
                      transition: "all .25s",
                    }}
                    onMouseEnter={(e) => {
                      if (tab !== activeTab) {
                        e.currentTarget.style.borderColor = C.teal;
                        e.currentTarget.style.color = C.teal;
                        e.currentTarget.style.background = "#f0fbfa";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (tab !== activeTab) {
                        e.currentTarget.style.borderColor = "#d5e3ee";
                        e.currentTarget.style.color = C.text;
                        e.currentTarget.style.background = "#fff";
                      }
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
            </div>

            {/* Right: impact cards */}
            <div className="impact-row" style={{ display: "flex", gap: 20 }}>
              {cards.map((card, i) => (
                <div
                  key={i}
                  style={{
                    borderRadius: 18,
                    overflow: "hidden",
                    flex: 1,
                    background: card.color,
                    color: "#fff",
                    transition: "transform .3s, box-shadow .3s",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-6px)";
                    e.currentTarget.style.boxShadow =
                      "0 20px 40px rgba(0,0,0,.16)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  <img
                    src={card.img}
                    alt={card.desc}
                    style={{
                      width: "100%",
                      height: 135,
                      objectFit: "cover",
                      opacity: 0.75,
                      display: "block",
                    }}
                  />
                  <div style={{ padding: "26px 24px 22px" }}>
                    <div
                      style={{
                        fontSize: "2.8rem",
                        fontWeight: 800,
                        lineHeight: 1,
                        marginBottom: 6,
                      }}
                    >
                      {card.num}
                    </div>
                    <div
                      style={{ fontSize: 12.5, opacity: 0.92, lineHeight: 1.5 }}
                    >
                      {card.desc}
                    </div>
                    <a
                      href="#"
                      style={{
                        display: "inline-block",
                        marginTop: 14,
                        background: "rgba(255,255,255,.2)",
                        border: "1.5px solid rgba(255,255,255,.5)",
                        borderRadius: 50,
                        padding: "6px 18px",
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#fff",
                        textDecoration: "none",
                        transition: "background .2s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background =
                          "rgba(255,255,255,.35)")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background =
                          "rgba(255,255,255,.2)")
                      }
                    >
                      Read More
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BoldApproaches;
