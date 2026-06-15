import Card from "./Card";
import { useDispatch } from "react-redux";
import { deleteColumn, addCard } from "../features/board/boardSlice";
import { Droppable } from "@hello-pangea/dnd";

function Column({ column }) {

  const dispatch = useDispatch();

  const handleDeleteColumn = () => {
  dispatch(deleteColumn({ columnId: column.id }));
};

const handleAddCard = () => {
  const title = prompt("Card title:");
  if (!title || !title.trim()) return;

  const desc = prompt("Card description:") || '';

  dispatch(addCard({
    columnId: column.id,
    title: title.trim(),
    desc: desc.trim(),
    rating: 0,  
  }));
};

  return (
    <div className="bg-slate-100 dark:bg-slate-900 rounded-xl p-3 w-[280px] flex flex-col flex-shrink-0 border border-gray-200 dark:border-gray-700">
    
    {/* HEADER */}
    <div className="flex items-center justify-between px-2 mb-3">
      <div className="flex items-center gap-2">
        <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100">
          {column.title}
        </h2>
        <span className="bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-xs font-semibold px-2 py-0.5 rounded-full">
          {column.cards.length}
        </span>
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={handleAddCard}
          className="w-6 h-6 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-blue-500 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-slate-800 rounded transition"
        >
          +
        </button>
        <button
          onClick={handleDeleteColumn}
          className="w-6 h-6 flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-slate-800 rounded transition"
        >
         <span className="text-xs"> 🗑</span>
        </button>
      </div>
    </div>
      <Droppable droppableId={column.id.toString()}>
        {(provided) => (
          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="min-h-[40px] flex flex-col"
          >
            {column.cards?.map((card, index) => (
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