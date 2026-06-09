import Card from "./Card";
import { Droppable } from "@hello-pangea/dnd";

function Column({ column }) {
  return (
    <div style={{ border: "2px solid black", padding: "10px", width: "400px", borderRadius: "8px" }}>
      
      <h2>{column.title}</h2>

      <Droppable droppableId={column.id.toString()}>
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            style={{ minHeight: "100px", display: "flex", flexDirection: "column" }}
          >
            {column.cards.map((card, index) => (
              <Card
                key={card.id}
                id={card.id}
                index={index}
                rating={card.rating}
                title={card.title}
                desc={card.desc}
              />
            ))}

            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </div>
  );
}

export default Column;