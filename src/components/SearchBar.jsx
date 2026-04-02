import { C } from "../constants.js";

function SearchBar({ value, onChange }) {
  return (
    <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
      <span
        style={{
          position: "absolute",
          left: 14,
          top: "50%",
          transform: "translateY(-50%)",
          color: "#aaa",
          fontSize: 15,
          pointerEvents: "none",
        }}
      >
        🔍
      </span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search products & solutions…"
        style={{
          width: "100%",
          paddingLeft: 42,
          paddingRight: value ? 36 : 14,
          paddingTop: 12,
          paddingBottom: 12,
          borderRadius: 12,
          border: "1.5px solid #d0dce8",
          fontSize: 14,
          fontWeight: 500,
          color: C.text,
          background: "#fff",
          outline: "none",
          fontFamily: "inherit",
          transition: "border-color .2s, box-shadow .2s",
          boxSizing: "border-box",
        }}
        onFocus={(e) => {
          e.target.style.borderColor = C.teal;
          e.target.style.boxShadow = `0 0 0 3px rgba(42,186,175,.15)`;
        }}
        onBlur={(e) => {
          e.target.style.borderColor = "#d0dce8";
          e.target.style.boxShadow = "none";
        }}
      />
      {value && (
        <button
          onClick={() => onChange("")}
          style={{
            position: "absolute",
            right: 12,
            top: "50%",
            transform: "translateY(-50%)",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#aaa",
            fontSize: 16,
            lineHeight: 1,
          }}
        >
          ✕
        </button>
      )}
    </div>
  );
}

export default SearchBar;
