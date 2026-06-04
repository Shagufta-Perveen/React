import { useState } from "react";
import Column from "./Column";

function Board() {
    
  const [columns] = useState([
    {
      id: 1,
      title: "Todo",
      cards: [
        { id: 101, title: "Login Page" },
        { id: 102, title: "Navbar UI" }
      ]
    },
    {
      id: 2,
      title: "Done",
      cards: [
        { id: 201, title: "Setup Project" }
      ]
    },
    {
      id: 3,
      title: "In Progress",
      cards: [
        { id: 301, title: "Dashboard UI" }
      ]
    }
  ]);

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      {columns.map((col) => (
        <Column key={col.id} column={col} />
      ))}
    </div>
  );
}

export default Board;

