import { C } from "../constants.js";

function NoResults({ query, category }) {
  return (
    <div
      style={{
        gridColumn: "1 / -1",
        textAlign: "center",
        padding: "60px 20px",
      }}
    >
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: "50%",
          background: "#e8f4fd",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          margin: "0 auto 16px",
          fontSize: 30,
        }}
      >
        🔍
      </div>
      <h3
        style={{
          fontSize: 20,
          fontWeight: 700,
          color: C.blue,
          marginBottom: 8,
        }}
      >
        No results found
      </h3>
      <p
        style={{
          fontSize: 14,
          color: C.muted,
          maxWidth: 320,
          margin: "0 auto",
          lineHeight: 1.6,
        }}
      >
        {query ? (
          <>
            <strong>"{query}"</strong> didn't match any products
            {category !== "All" ? ` in "${category}"` : ""}.
          </>
        ) : (
          <>
            No products available in <strong>{category}</strong> yet.
          </>
        )}
      </p>
      <p style={{ fontSize: 12, color: "#aaa", marginTop: 8 }}>
        Try a different search or category.
      </p>
    </div>
  );
}

export default NoResults;
