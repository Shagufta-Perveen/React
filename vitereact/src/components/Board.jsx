import { useState } from "react";
import Column from "./Column";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

function Board() {
  const [columns, setColumns] = useState([
    {
      id: "1",
      title: "Todo",
      cards: [
        { id: "101", title: "Design UI", rating: "4.5", desc: "Create wireframes and mockups for the dashboard." },
        { id: "102", title: "Setup Backend", rating: "4.0", desc: "Initialize Express server and connect to MongoDB." }
      ]
    },
    {
      id: "2",
      title: "Done",
      cards: [
        { id: "201", title: "Setup Project", rating: "4.8", desc: "Complete the initial project setup and configuration." }
      ]
    },
    {
      id: "3",
      title: "In Progress",
      cards: [
        { id: "301", title: "Dashboard UI", rating: "4.2", desc: "Develop the main dashboard interface." }
      ]
    }
  ]);

  const onDragEnd = (result) => {
    const { source, destination, type } = result;
    if (!destination) return;

    if (type === "COLUMN") {
      const updatedColumns = [...columns];
      const [movedColumn] = updatedColumns.splice(source.index, 1);
      updatedColumns.splice(destination.index, 0, movedColumn);
      setColumns(updatedColumns);
      return;
    }

    const sourceColumnIndex = columns.findIndex(
      (col) => col.id === source.droppableId
    );
    const destColumnIndex = columns.findIndex(
      (col) => col.id === destination.droppableId
    );
    if (sourceColumnIndex < 0 || destColumnIndex < 0) return;

    const sourceColumn = columns[sourceColumnIndex];
    const destColumn = columns[destColumnIndex];
    const sourceCards = [...sourceColumn.cards];
    const [movedCard] = sourceCards.splice(source.index, 1);

    if (sourceColumnIndex === destColumnIndex) {
      sourceCards.splice(destination.index, 0, movedCard);
      const updatedColumns = [...columns];
      updatedColumns[sourceColumnIndex] = {
        ...sourceColumn,
        cards: sourceCards
      };
      setColumns(updatedColumns);
      return;
    }

    const destCards = [...destColumn.cards];
    destCards.splice(destination.index, 0, movedCard);

    const updatedColumns = [...columns];
    updatedColumns[sourceColumnIndex] = {
      ...sourceColumn,
      cards: sourceCards
    };
    updatedColumns[destColumnIndex] = {
      ...destColumn,
      cards: destCards
    };
    setColumns(updatedColumns);
  };

  return (
    <DragDropContext onDragEnd={onDragEnd}>
      <Droppable droppableId="board" direction="horizontal" type="COLUMN">
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            style={{ display: "flex", gap: "20px" }}
          >
            {columns.map((col, index) => (
              <Draggable key={col.id} draggableId={col.id} index={index}>
                {(provided) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.draggableProps}
                    {...provided.dragHandleProps}
                  >
                    <Column column={col} />
                  </div>
                )}
              </Draggable>
            ))}
            {provided.placeholder}
          </div>
        )}
      </Droppable>
    </DragDropContext>
  );
}

export default Board;

