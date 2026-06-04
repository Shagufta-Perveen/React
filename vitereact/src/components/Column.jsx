import Card from "./Card";

function Column({ column }) {
  return (
    <div style={{ border: "2px solid black", padding: "10px", width: "220px", borderRadius: "8px" }}>
      
      <h2>{column.title}</h2>

      {column.cards.map((card) => (
        <Card key={card.id} card={card} />
      ))}

    </div>
  );
}

export default Column;