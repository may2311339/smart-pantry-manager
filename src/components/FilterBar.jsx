function FilterBar({ selectedCategory, setSelectedCategory }) {
  return (
    <div
      style={{
        textAlign: "center",
        marginBottom: "20px",
      }}
    >
      <select
        value={selectedCategory}
        onChange={(e) => setSelectedCategory(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "8px",
          fontSize: "16px",
          width: "220px",
        }}
      >
        <option value="All">All Categories</option>
        <option value="Dairy">🥛 Dairy</option>
        <option value="Fruits">🍎 Fruits</option>
        <option value="Vegetables">🥦 Vegetables</option>
        <option value="Snacks">🍪 Snacks</option>
        <option value="Beverages">🥤 Beverages</option>
        <option value="Frozen">🧊 Frozen</option>
      </select>
    </div>
  );
}

export default FilterBar;