import { useState, useEffect } from "react";
import "./App.css";

import HeroSection from "./components/HeroSection";
import ThemeToggle from "./components/ThemeToggle";
import AddItemForm from "./components/AddItemForm";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import DashboardCard from "./components/DashboardCard";
import ExportButtons from "./components/ExportButtons";
import ChartsSection from "./components/ChartsSection";
import ItemList from "./components/ItemList";
import Footer from "./components/Footer";

function App() {
  const [items, setItems] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Edit Feature
  const [editingItem, setEditingItem] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);

  // Load from Local Storage
  useEffect(() => {
    const savedItems = JSON.parse(localStorage.getItem("pantryItems"));

    if (savedItems) {
      setItems(savedItems);
    }
  }, []);

  // Save to Local Storage
  useEffect(() => {
    localStorage.setItem("pantryItems", JSON.stringify(items));
  }, [items]);

  // Add Item
  const handleAddItem = (newItem) => {
    setItems((prev) => [...prev, newItem]);
  };

  // Delete Item
  const handleDelete = (indexToDelete) => {
    setItems((prev) =>
      prev.filter((_, index) => index !== indexToDelete)
    );

    if (editingIndex === indexToDelete) {
      setEditingItem(null);
      setEditingIndex(null);
    }
  };

  // Start Editing
  const handleEdit = (index) => {
    setEditingItem(items[index]);
    setEditingIndex(index);
  };

  // Update Item
  const handleUpdate = (updatedItem) => {
    const updatedItems = [...items];

    updatedItems[editingIndex] = updatedItem;

    setItems(updatedItems);

    setEditingItem(null);
    setEditingIndex(null);
  };

  // Cancel Editing
  const handleCancelEdit = () => {
    setEditingItem(null);
    setEditingIndex(null);
  };

  // Today's Date
  const today = new Date();

  // Expiring Soon
  const expiringSoon = items.filter((item) => {
    const expiryDate = new Date(item.expiry);
    const diffDays =
      (expiryDate - today) / (1000 * 60 * 60 * 24);

    return diffDays >= 0 && diffDays <= 7;
  }).length;

  // Expired
  const expiredItems = items.filter(
    (item) => new Date(item.expiry) < today
  ).length;

  // Search + Filter
  const filteredItems = items.filter((item) => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      item.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  
    return (
    <div className="app">
      <HeroSection />

      <ThemeToggle />

      <AddItemForm
        onAdd={handleAddItem}
        onUpdate={handleUpdate}
        editingItem={editingItem}
        isEditing={editingItem !== null}
      />

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <FilterBar
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <main className="dashboard">
        <DashboardCard
          title="Total Items"
          value={items.length}
        />

        <DashboardCard
          title="Expiring Soon"
          value={expiringSoon}
        />

        <DashboardCard
          title="Expired"
          value={expiredItems}
        />
      </main>

      <ExportButtons items={items} />

      <ItemList
        items={filteredItems}
        onDelete={handleDelete}
        onEdit={handleEdit}
      />

      {editingItem && (
        <div
          style={{
            textAlign: "center",
            marginBottom: "20px",
          }}
        >
          <button
            onClick={handleCancelEdit}
            style={{
              background: "#757575",
              color: "white",
              border: "none",
              padding: "10px 18px",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Cancel Editing
          </button>
        </div>
      )}

      <ChartsSection items={items} />

      <Footer />
    </div>
  );
}

export default App;