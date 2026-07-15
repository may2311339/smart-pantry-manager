import ItemCard from "./ItemCard";
import EmptyState from "./EmptyState";

function ItemList({ items, onDelete, onEdit }) {
  if (items.length === 0) {
    return <EmptyState />;
  }

  return (
    <div
      style={{
        maxWidth: "700px",
        margin: "30px auto",
      }}
    >
      {items.map((item, index) => (
        <ItemCard
          key={index}
          item={item}
          onDelete={() => onDelete(index)}
          onEdit={() => onEdit(index)}
        />
      ))}
    </div>
  );
}

export default ItemList;