function HeroStats() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: 460,
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
      }}
    >
      {/* BG photo */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url('https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1400&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          zIndex: 0,
        }}
      />
      {/* Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          background:
            "linear-gradient(to bottom,rgba(10,20,50,.38) 0%,rgba(10,20,50,.52) 40%,rgba(10,20,60,.82) 100%)",
        }}
      />
      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: "44px 0 0",
          width: "100%",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: 16,
            }}
          >
            <div
              style={{
                fontSize: "clamp(2.6rem,6.5vw,5.5rem)",
                fontWeight: 800,
                color: "#fff",
                letterSpacing: -2,
                lineHeight: 1,
              }}
            >
              1,000,000,100+
            </div>
            <div
              style={{
                fontSize: 13,
                color: "rgba(255,255,255,.78)",
                maxWidth: 200,
                lineHeight: 1.5,
                paddingTop: 8,
                textAlign: "right",
              }}
            >
              Citizens availing public services through eGov's Digital Public
              Goods (DPG)
            </div>
          </div>
          <div
            style={{
              display: "flex",
              gap: 60,
              padding: "52px 0",
              alignItems: "flex-end",
              flexWrap: "wrap",
            }}
          >
            {[
              ["1.1 Billion+", "Public services delivered"],
              ["50+ partners", "From technology,\ngovernments and NGOs"],
            ].map(([val, lbl]) => (
              <div key={val}>
                <div
                  style={{
                    fontSize: "clamp(1.5rem,3vw,2.2rem)",
                    fontWeight: 800,
                    color: "#fff",
                    letterSpacing: -0.5,
                    lineHeight: 1,
                  }}
                >
                  {val}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: "rgba(255,255,255,.65)",
                    marginTop: 5,
                    lineHeight: 1.4,
                    whiteSpace: "pre-line",
                  }}
                >
                  {lbl}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroStats;
