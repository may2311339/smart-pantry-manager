function HeroSection() {
  return (
    <section
      style={{
        background: "linear-gradient(135deg,#2e7d32,#43a047)",
        color: "white",
        padding: "40px",
        borderRadius: "18px",
        textAlign: "center",
        marginBottom: "30px",
        boxShadow: "0 15px 35px rgba(0,0,0,.15)",
      }}
    >
      <h1 style={{ fontSize: "42px", marginBottom: "10px" }}>
        🥫 Smart Pantry Manager
      </h1>

      <p style={{ fontSize: "18px", opacity: 0.95 }}>
        Track groceries, monitor expiry dates, visualize inventory,
        and export reports with ease.
      </p>
    </section>
  );
}

export default HeroSection;