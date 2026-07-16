function ItemCard({ item, onDelete, onEdit, darkMode }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: darkMode ? "#2b2b2b" : "#ffffff",
        color: darkMode ? "#ffffff" : "#000000",
        padding: "16px",
        marginBottom: "15px",
        borderRadius: "12px",
        border: darkMode ? "1px solid #555" : "1px solid #ddd",
        boxShadow: darkMode
          ? "0 4px 12px rgba(0,0,0,0.4)"
          : "0 4px 12px rgba(0,0,0,0.1)",
        transition: "0.3s",
      }}
    >
      <div>
        <h3
          style={{
            margin: 0,
            color: darkMode ? "#ffffff" : "#000000",
          }}
        >
          🥫 {item.name}
        </h3>

        <p
          style={{
            margin: "6px 0",
            color: darkMode ? "#e0e0e0" : "#333333",
          }}
        >
          <strong>Category:</strong> {item.category || "General"}
        </p>

        <p
          style={{
            margin: "6px 0",
            color: darkMode ? "#e0e0e0" : "#333333",
          }}
        >
          <strong>Expiry:</strong> {item.expiry}
        </p>
      </div>

      <div
        style={{
          display: "flex",
          gap: "10px",
        }}
      >
        <button
          onClick={onEdit}
          style={{
            background: "#1976d2",
            color: "#ffffff",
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
            color: "#ffffff",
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