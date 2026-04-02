import { C } from "../constants.js";

function ProductCard({ product }) {
  const catColors = {
    "Public Health": { bg: "#e6f7f5", text: "#1aadaa", dot: "#2abaaf" },
    "Public Finance": { bg: "#e8f0fb", text: "#2563a8", dot: "#2563a8" },
    "Local Governance": { bg: "#fff0e6", text: "#c85c00", dot: "#f07820" },
    "Water & Sanitation": { bg: "#e6f4ff", text: "#0077cc", dot: "#1da7dc" },
  };
  const col = catColors[product.category] || {
    bg: "#f0f0f0",
    text: "#555",
    dot: "#999",
  };

  return (
    <div
      style={{
        borderRadius: 16,
        overflow: "hidden",
        border: "1.5px solid #e5eef5",
        background: "#fff",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        transition: "transform .3s, box-shadow .3s, border-color .3s",
        cursor: "pointer",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow = "0 16px 36px rgba(0,0,0,.1)";
        e.currentTarget.style.borderColor = "transparent";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "none";
        e.currentTarget.style.borderColor = "#e5eef5";
      }}
    >
      {/* Image */}
      <div style={{ position: "relative", overflow: "hidden" }}>
        <img
          src={product.image}
          alt={product.name}
          style={{
            width: "100%",
            height: 190,
            objectFit: "cover",
            display: "block",
          }}
        />
        <span
          style={{
            position: "absolute",
            top: 12,
            left: 12,
            background: col.bg,
            color: col.text,
            fontSize: 11.5,
            fontWeight: 600,
            padding: "4px 12px",
            borderRadius: 20,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              background: col.dot,
              display: "inline-block",
            }}
          />
          {product.category}
        </span>
      </div>

      {/* Body */}
      <div
        style={{
          padding: "22px 22px 20px",
          display: "flex",
          flexDirection: "column",
          flex: 1,
        }}
      >
        <div
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: C.blue,
            lineHeight: 1.4,
            marginBottom: 4,
          }}
        >
          {product.name}
        </div>
        <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>
          eGov Foundation
        </div>
        <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.6, flex: 1 }}>
          {product.desc}
        </div>

        <div
          style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 14 }}
        >
          <span
            style={{
              fontSize: 11.5,
              fontWeight: 600,
              padding: "4px 12px",
              borderRadius: 20,
              background: "#eef5fb",
              color: C.blueLight,
            }}
          >
            {product.price}
          </span>
        </div>
      </div>
    </div>
  );
}

export default ProductCard;
