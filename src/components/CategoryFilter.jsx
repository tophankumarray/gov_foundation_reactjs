import { C } from "../constants.js";
import { CATEGORIES } from "../constants.js";

function CategoryFilter({ active, onChange }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      {CATEGORIES.map((cat) => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          style={{
            padding: "8px 20px",
            borderRadius: 50,
            fontSize: 13.5,
            fontWeight: 500,
            border: `1.5px solid ${cat === active ? C.teal : "#d0dce8"}`,
            background: cat === active ? C.teal : "#fff",
            color: cat === active ? "#fff" : C.text,
            cursor: "pointer",
            transition: "all .2s",
          }}
          onMouseEnter={(e) => {
            if (cat !== active) {
              e.currentTarget.style.borderColor = C.blue;
              e.currentTarget.style.color = C.blue;
            }
          }}
          onMouseLeave={(e) => {
            if (cat !== active) {
              e.currentTarget.style.borderColor = "#d0dce8";
              e.currentTarget.style.color = C.text;
            }
          }}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;
