function ItemCard({ item, onDelete, onEdit }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#fff",
        padding: "16px",
        marginBottom: "15px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <div>
        <h3 style={{ margin: 0 }}>🥫 {item.name}</h3>

        <p style={{ margin: "6px 0" }}>
          <strong>Category:</strong> {item.category || "General"}
        </p>

        <p style={{ margin: "6px 0" }}>
          <strong>Expiry:</strong> {item.expiry}
        </p>
      </div>

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={onEdit}
          style={{
            background: "#1976d2",
            color: "white",
            border: "none",
            borderRadius: "6px",
            padding: "8px 12px",
            cursor: "pointer",
          }}
        >
          Edit
        </button>

        <button
          onClick={onDelete}
          style={{
            background: "#d32f2f",
            color: "white",
            border: "none",
            borderRadius: "6px",
            padding: "8px 12px",
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default ItemCard;