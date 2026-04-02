import { useState, useEffect } from "react";
import { C, PRODUCTS, CATEGORIES } from "../constants.js";
import ProductCard from "./ProductCard";
import SearchBar from "./SearchBar";
import CategoryFilter from "./CategoryFilter";
import NoResults from "./NoResults";
import SkeletonCard from "./SkeletonCard";

function ProductsSection() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [activePill, setActivePill] = useState("What's New");

  const topPills = [
    "What's New",
    "Articles",
    "Whitepapers",
    "Case Studies",
    "Strategy Papers",
    "News & Media",
    "Videos",
    "Newsletter",
  ];

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => {
      setProducts(PRODUCTS);
      setLoading(false);
    }, 1500);
    return () => clearTimeout(t);
  }, []);

  const filtered = products.filter((p) => {
    const ms =
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.desc.toLowerCase().includes(search.toLowerCase());
    const mc = category === "All" || p.category === category;
    return ms && mc;
  });

  return (
    <section id="products" style={{ padding: "90px 0", background: "#fff" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        {/* Section title */}
        <h2
          style={{
            fontSize: "clamp(1.6rem,2.8vw,2.4rem)",
            fontWeight: 400,
            color: C.blue,
            lineHeight: 1.25,
          }}
        >
          Latest at <strong style={{ fontWeight: 800 }}>eGov</strong>
        </h2>

        {/* Filter pills */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
            margin: "20px 0 36px",
          }}
        >
          {topPills.map((pill) => (
            <button
              key={pill}
              onClick={() => setActivePill(pill)}
              style={{
                border: `1.5px solid ${pill === activePill ? C.teal : "#d0dce8"}`,
                borderRadius: 50,
                padding: "8px 20px",
                fontSize: 13.5,
                fontWeight: 500,
                cursor: "pointer",
                background: pill === activePill ? C.teal : "#fff",
                color: pill === activePill ? "#fff" : C.text,
                transition: "all .2s",
              }}
              onMouseEnter={(e) => {
                if (pill !== activePill) {
                  e.currentTarget.style.borderColor = C.blue;
                  e.currentTarget.style.color = C.blue;
                }
              }}
              onMouseLeave={(e) => {
                if (pill !== activePill) {
                  e.currentTarget.style.borderColor = "#d0dce8";
                  e.currentTarget.style.color = C.text;
                }
              }}
            >
              {pill}
            </button>
          ))}
        </div>

        {/* Search + Category filter */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 16,
            alignItems: "center",
            background: "#f7fafd",
            borderRadius: 16,
            padding: "20px 24px",
            border: "1.5px solid #e5eef5",
            marginBottom: 28,
          }}
        >
          <SearchBar value={search} onChange={setSearch} />
          <CategoryFilter active={category} onChange={setCategory} />
        </div>

        {/* Result count */}
        {!loading && (
          <p
            style={{
              fontSize: 12,
              color: "#aaa",
              marginBottom: 24,
              fontWeight: 500,
            }}
          >
            Showing <strong style={{ color: C.text }}>{filtered.length}</strong>{" "}
            of {products.length} products
            {category !== "All" ? ` in "${category}"` : ""}
            {search ? ` matching "${search}"` : ""}
          </p>
        )}

        {/* Grid */}
        <div
          className="products-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 24,
          }}
        >
          {loading ? (
            Array(6)
              .fill(0)
              .map((_, i) => <SkeletonCard key={i} />)
          ) : filtered.length === 0 ? (
            <NoResults query={search} category={category} />
          ) : (
            filtered.map((p) => <ProductCard key={p.id} product={p} />)
          )}
        </div>

        {/* See all */}
        {!loading && filtered.length > 0 && (
          <div style={{ marginTop: 48 }}>
            <button
              style={{
                background: C.teal,
                color: "#fff",
                border: "none",
                padding: "13px 28px",
                borderRadius: 50,
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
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
              See all
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default ProductsSection;
