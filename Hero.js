import Link from "next/link";

export default function Hero() {
  return (
    <section
      style={{
        height: "100vh",
        backgroundImage:
          "url(https://images.unsplash.com/photo-1501785888041-af3ef285b470)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        position: "relative"
      }}
    >
      {/* Dark Overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0,0,0,0.6)"
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          color: "white",
          textAlign: "center"
        }}
      >
        <h1 style={{ fontSize: "64px", fontWeight: "bold" }}>
          TRAVEL
        </h1>

        <p style={{ fontSize: "18px", marginTop: "10px" }}>
          Plan Your Experience
        </p>

        <Link href="#tours">
          <button
            style={{
              marginTop: "30px",
              padding: "12px 28px",
              fontSize: "16px",
              backgroundColor: "#00bcd4",
              border: "none",
              borderRadius: "30px",
              cursor: "pointer"
            }}
          >
            Explore Tours
          </button>
        </Link>
      </div>
    </section>
  );
}
