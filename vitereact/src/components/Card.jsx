function Card({ card }) {
  return (
    <div
      style={{
        padding: "10px",
        margin: "8px 0",
        border: "1px solid black",
        borderRadius: "6px"
      }}
    >
      {card.title}
    </div>
  );
}

export default Card;