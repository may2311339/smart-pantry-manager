import { useState, useEffect } from "react";

function AddItemForm({
  onAdd,
  editingItem,
  onUpdate,
  isEditing,
}) {
  const [item, setItem] = useState("");
  const [category, setCategory] = useState("General");
  const [expiry, setExpiry] = useState("");

  useEffect(() => {
    if (editingItem) {
      setItem(editingItem.name);
      setCategory(editingItem.category || "General");
      setExpiry(editingItem.expiry);
    }
  }, [editingItem]);

  const handleSubmit = () => {
    if (item.trim() === "" || expiry === "") {
      alert("Please fill all fields.");
      return;
    }

    const pantryItem = {
      name: item,
      category,
      expiry,
    };

    if (isEditing) {
      onUpdate(pantryItem);
    } else {
      onAdd(pantryItem);
    }

    setItem("");
    setCategory("General");
    setExpiry("");
  };

  return (
    <div
      style={{
        display: "flex",
        gap: "12px",
        flexWrap: "wrap",
        justifyContent: "center",
        marginBottom: "25px",
      }}
    >
      <input
        type="text"
        placeholder="Enter Item"
        value={item}
        onChange={(e) => setItem(e.target.value)}
        style={{
          padding: "12px",
          width: "220px",
          borderRadius: "8px",
        }}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{
          padding: "12px",
          borderRadius: "8px",
        }}
      >
        <option value="General">General</option>
<option value="Dairy">Dairy</option>
<option value="Fruits">Fruits</option>
<option value="Vegetables">Vegetables</option>
<option value="Snacks">Snacks</option>
<option value="Beverages">Beverages</option>
<option value="Frozen">Frozen</option>
      </select>

      <input
        type="date"
        value={expiry}
        onChange={(e) => setExpiry(e.target.value)}
        style={{
          padding: "12px",
          borderRadius: "8px",
        }}
      />

      <button onClick={handleSubmit}>
        {isEditing ? "Update Item" : "Add Item"}
      </button>
    </div>
  );
}

export default AddItemForm;
