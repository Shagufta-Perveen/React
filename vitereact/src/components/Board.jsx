import { useSelector, useDispatch } from "react-redux";
import Column from "./Column";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { moveCard, moveColumn } from "../features/board/boardSlice";

function Board() {
  const columns = useSelector((state) => state.board.columns);
  const dispatch = useDispatch();

  const onDragEnd = (result) => {
    const { source, destination, type } = result;

    if (!destination) return;

    if (
      source.droppableId === destination.droppableId &&
      source.index === destination.index
    ) {
      return;
    }

    if (type === "COLUMN") {
      dispatch(
        moveColumn({
          sourceIndex: source.index,
          destIndex: destination.index,
        })
      );
      return;
    }

    dispatch(
      moveCard({
        sourceColId: source.droppableId,
        destColId: destination.droppableId,
        sourceIndex: source.index,
        destIndex: destination.index,
      })
    );
  };

  return (
    <div className="flex h-screen w-screen bg-[#f8fafc] text-[#1e293b] font-sans overflow-hidden">
      
      {/* 1. SIDEBAR (Left Side - White/Light Gray) */}
      <div className="w-64 bg-white border-r border-gray-200 p-4 flex flex-col gap-6">
        <p className="text-[11px] text-[#64748b] uppercase tracking-[2px] mb-2 pl-2 font-bold">
          Board Navigation
        </p>
        
        <button className="text-left text-[13px] text-[#64748b] bg-transparent border-none py-2 px-3 rounded-lg cursor-pointer hover:bg-gray-100 transition font-medium">
          📋 Backlog
        </button>
        
        <button className="text-left text-[13px] text-[#1e293b] bg-[#e2e8f0] border-none py-2 px-3 rounded-lg cursor-pointer font-semibold">
          📌 My Board
        </button>
      </div>

      {/* 2. RIGHT CONTENT AREA (Top Bar + Filters + Main Board) */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        <header className="h-16 border-b border-gray-200 bg-white px-6 flex items-center justify-between flex-shrink-0">
          <div className="text-xl font-bold flex items-center gap-2 text-[#1e293b]">
            📊 Project Board
          </div>
          <div className="flex items-center gap-4 text-sm text-[#64748b]">
            <button className="hover:text-[#1e293b] transition font-medium">🔔 Notifications</button>
            <button className="hover:text-[#1e293b] transition font-medium">👥 Members</button>
          </div>
        </header>

    
        <div className="px-6 pt-4 pb-2 flex gap-4 bg-[#f8fafc] flex-shrink-0">
          <div className="relative w-80">
            <span className="absolute left-3 top-2.5 text-gray-400 text-sm">🔍</span>
            <input 
              type="text" 
              placeholder="Search cards by title, ID, or description..." 
              className="bg-white border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-sm w-full focus:outline-none focus:border-blue-500 text-[#1e293b] shadow-sm" 
            />
          </div>
          <select className="bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm text-[#64748b] focus:outline-none cursor-pointer shadow-sm">
            <option>All assignees</option>
          </select>
        </div>

        <main className="flex-1 p-6 bg-[#f8fafc] overflow-x-auto overflow-y-auto">
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="board" direction="horizontal" type="COLUMN">
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="flex gap-6 min-full items-start"
                >
                  {columns.map((col, index) => (
                    <Draggable key={col.id} draggableId={col.id} index={index}>
                      {(provided) => (
                        <div
                          ref={provided.innerRef}
                          {...provided.draggableProps}
                          {...provided.dragHandleProps}
                          className="h-full flex-shrink-0"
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
        </main>

      </div>

    </div>
  );
}

export default Board;