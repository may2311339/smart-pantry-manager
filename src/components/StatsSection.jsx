function StatsSection({ totalItems, expiringSoon, expiredItems }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "20px",
        margin: "30px 0",
        flexWrap: "wrap",
      }}
    >
      <div
        style={{
          background: "#ffffff",
          padding: "20px",
          borderRadius: "10px",
          width: "180px",
          textAlign: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h3>Total Items</h3>
        <h2 style={{ color: "#2e7d32" }}>{totalItems}</h2>
      </div>

      <div
        style={{
          background: "#ffffff",
          padding: "20px",
          borderRadius: "10px",
          width: "180px",
          textAlign: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h3>Expiring Soon</h3>
        <h2 style={{ color: "#ff9800" }}>{expiringSoon}</h2>
      </div>

      <div
        style={{
          background: "#ffffff",
          padding: "20px",
          borderRadius: "10px",
          width: "180px",
          textAlign: "center",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h3>Expired Items</h3>
        <h2 style={{ color: "#d32f2f" }}>{expiredItems}</h2>
      </div>
    </div>
  );
}

export default StatsSection;