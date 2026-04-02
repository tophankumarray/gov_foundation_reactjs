import { C } from "../constants.js";

function SustainingChange() {
  const videos = [
    {
      img: "https://t3.ftcdn.net/jpg/02/35/64/00/360_F_235640074_2Skd8KnsTBFxFx0xNPsPszDXVzyFAEy3.jpg",
      caption: "Turning small steps into transformational governance at scale.",
    },
    {
      img: "https://media.istockphoto.com/id/1440945691/photo/smiling-middle-aged-man-enjoying-relaxing-time-at-home.jpg?s=612x612&w=0&k=20&c=-sCEe9KZEpc_yJldbhLVKj7FwpaxfaXBJfM59LR6_mI=",
      caption:
        "How digital public goods enable every citizen's right to services.",
    },
  ];
  return (
    <section style={{ background: "#f7fbff", padding: "90px 0" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 50 }}>
          <p
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: C.teal,
              marginBottom: 10,
            }}
          >
            Our Story
          </p>
          <h2
            style={{
              fontSize: "clamp(1.6rem,2.8vw,2.4rem)",
              fontWeight: 400,
              color: C.blue,
              lineHeight: 1.25,
            }}
          >
            20 years of reimagining for citizens and
            <br />
            <strong style={{ fontWeight: 800 }}>sustaining change</strong>
          </h2>
          <p
            style={{
              fontSize: 15,
              color: C.muted,
              lineHeight: 1.8,
              maxWidth: 700,
              margin: "16px auto 0",
            }}
          >
            Technology is powerful, but is one small piece of the puzzle when it
            comes to enhancing the quality of life for every citizen. To have
            sustainable impact at scale, the collective energy of local networks
            to solve local problems needs to be tapped into. Our partners &
            networks bring the collective energy to life. The ecosystem already
            exists, our task is to facilitate and amplify their efforts. For 20
            years, we've been turning small steps into lasting, meaningful
            change, so that no citizen is left behind.
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: 24,
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {videos.map(({ img, caption }) => (
            <div
              key={caption}
              style={{
                borderRadius: 16,
                overflow: "hidden",
                background: "#fff",
                width: "100%",
                maxWidth: 360,
                boxShadow: "0 4px 20px rgba(0,0,0,.08)",
                cursor: "pointer",
                transition: "transform .3s, box-shadow .3s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-5px)";
                e.currentTarget.style.boxShadow = "0 16px 36px rgba(0,0,0,.14)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 20px rgba(0,0,0,.08)";
              }}
            >
              <div style={{ position: "relative", overflow: "hidden" }}>
                <img
                  src={img}
                  alt={caption}
                  style={{
                    width: "100%",
                    height: 200,
                    objectFit: "cover",
                    display: "block",
                    filter: "grayscale(30%)",
                    transition: "transform .4s",
                  }}
                />
                <div
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%,-50%)",
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: "rgba(42,186,175,.9)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span style={{ color: "#fff", fontSize: 18, marginLeft: 3 }}>
                    ▶
                  </span>
                </div>
              </div>
              <div
                style={{
                  padding: "16px 20px",
                  fontSize: 13.5,
                  color: C.muted,
                  lineHeight: 1.5,
                }}
              >
                {caption}
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 50 }}>
          <a
            href="#"
            style={{
              border: `2px solid ${C.blue}`,
              color: C.blue,
              borderRadius: 50,
              padding: "12px 32px",
              fontWeight: 600,
              fontSize: 15,
              background: "transparent",
              textDecoration: "none",
              display: "inline-block",
              transition: "all .25s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = C.blue;
              e.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = C.blue;
            }}
          >
            About Us
          </a>
        </div>
      </div>
    </section>
  );
}

export default SustainingChange;
