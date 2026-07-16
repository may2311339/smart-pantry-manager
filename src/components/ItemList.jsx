import ItemCard from "./ItemCard";
import EmptyState from "./EmptyState";

function ItemList({
  items,
  onDelete,
  onEdit,
  darkMode,
}) {
  if (items.length === 0) {
    return <EmptyState />;
  }

  return (
    <div style={{ marginTop: "20px" }}>
      {items.map((item, index) => (
        <ItemCard
          key={index}
          item={item}
          darkMode={darkMode}
          onDelete={() => onDelete(index)}
          onEdit={() => onEdit(index)}
        />
      ))}
    </div>
  );
}

export default ItemList;