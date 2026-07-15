import { useState } from "react";

function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);

    if (!darkMode) {
      document.body.style.background = "#1e1e1e";
      document.body.style.color = "#ffffff";
    } else {
      document.body.style.background = "#f4f4f4";
      document.body.style.color = "#000000";
    }
  };

  return (
    <button
      onClick={toggleTheme}
      style={{
        padding: "10px 18px",
        border: "none",
        borderRadius: "8px",
        background: darkMode ? "#fbc02d" : "#333",
        color: "#fff",
        cursor: "pointer",
        fontWeight: "bold",
        marginBottom: "20px",
      }}
    >
      {darkMode ? "☀️ Light Mode" : "🌙 Dark Mode"}
    </button>
  );
}

export default ThemeToggle;