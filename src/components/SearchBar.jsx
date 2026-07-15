function SearchBar({ searchTerm, setSearchTerm }) {
  return (
    <div
      style={{
        textAlign: "center",
        margin: "20px 0",
      }}
    >
      <input
        type="text"
        placeholder="🔍 Search grocery items..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          width: "320px",
          padding: "12px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "16px",
        }}
      />
    </div>
  );
}

export default SearchBar;