function SkeletonCard() {
  return (
    <div
      style={{
        borderRadius: 16,
        overflow: "hidden",
        border: "1.5px solid #e5eef5",
        background: "#fff",
      }}
    >
      <div
        style={{
          width: "100%",
          height: 190,
          animation: "shimmer 1.5s ease-in-out infinite",
        }}
      />
      <div style={{ padding: "22px 22px 20px" }}>
        <div
          style={{
            height: 13,
            background: "#e9ecef",
            borderRadius: 6,
            width: "55%",
            marginBottom: 12,
            animation: "shimmer 1.5s ease-in-out infinite",
          }}
        />
        <div
          style={{
            height: 18,
            background: "#e9ecef",
            borderRadius: 6,
            width: "80%",
            marginBottom: 10,
            animation: "shimmer 1.5s ease-in-out infinite",
          }}
        />
        <div
          style={{
            height: 12,
            background: "#e9ecef",
            borderRadius: 6,
            width: "100%",
            marginBottom: 6,
            animation: "shimmer 1.5s ease-in-out infinite",
          }}
        />
        <div
          style={{
            height: 12,
            background: "#e9ecef",
            borderRadius: 6,
            width: "75%",
            marginBottom: 20,
            animation: "shimmer 1.5s ease-in-out infinite",
          }}
        />
        <div style={{ display: "flex", gap: 8 }}>
          <div
            style={{
              height: 24,
              background: "#e9ecef",
              borderRadius: 20,
              width: 80,
              animation: "shimmer 1.5s ease-in-out infinite",
            }}
          />
          <div
            style={{
              height: 24,
              background: "#e9ecef",
              borderRadius: 20,
              width: 80,
              animation: "shimmer 1.5s ease-in-out infinite",
            }}
          />
        </div>
      </div>
    </div>
  );
}

export default SkeletonCard;
