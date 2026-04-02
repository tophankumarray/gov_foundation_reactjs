import { C } from "../constants.js";

function TopBar() {
  return (
    <div
      style={{
        background: "#e8f3fb",
        borderBottom: "1px solid #d0e6f4",
        fontSize: 13,
        padding: "6px 0",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          gap: 20,
        }}
      >
        <a
          href="#"
          style={{ color: C.blueLight, textDecoration: "none" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = C.teal)}
          onMouseLeave={(e) => (e.currentTarget.style.color = C.blueLight)}
        >
          Events
        </a>
        <a
          href="#"
          style={{ color: C.blueLight, textDecoration: "none" }}
          onMouseEnter={(e) => (e.currentTarget.style.color = C.teal)}
          onMouseLeave={(e) => (e.currentTarget.style.color = C.blueLight)}
        >
          Contact us
        </a>
        <span
          style={{
            fontWeight: 500,
            color: C.text,
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          🇬🇧 ENG ▾
        </span>
      </div>
    </div>
  );
}

export default TopBar;
