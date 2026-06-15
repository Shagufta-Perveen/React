import { useSelector, useDispatch } from "react-redux";
import { useState, useEffect } from 'react';
import Column from "./Column";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";
import { moveCard, moveColumn, addColumn } from "../features/board/boardSlice";

function Board() {
  const columns = useSelector((state) => state.board.columns);
  const dispatch = useDispatch();

  const [showModal, setShowModal] = useState(false);
  const [columnName, setColumnName] = useState("");

  const [darkMode, setDarkMode] = useState(false);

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

  const handleCreateColumn = () => {
      const trimmed = columnName.trim();
      if (!trimmed) return;                
  
      dispatch(addColumn({ title: trimmed })); 
  
      setColumnName("");
      setShowModal(false);
    };
  
    const handleCancel = () => {
      setColumnName("");
      setShowModal(false);
    };
  
    const handleKeyDown = (e) => {
      if (e.key === "Enter") handleCreateColumn();
      if (e.key === "Escape") handleCancel();
    };

  useEffect(() => {
     if (darkMode) {
      document.documentElement.classList.add('dark');
     } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  return (
    <div className="flex h-screen w-screen bg-[#f8fafc] dark:bg-[#0f172a] text-[#1e293b] dark:text-[#e2e8f0] font-sans overflow-hidden transition-colors">
      
      {/* 1. SIDEBAR (Left Side - White/Light Gray) */}
      <div className="w-64 bg-white text-[#1e293b] dark:bg-slate-900 dark:text-slate-100 border-r border-gray-200 dark:border-gray-700 p-4 flex flex-col gap-6">
        <p className="text-[11px] text-slate-500 dark:text-slate-400 uppercase tracking-[2px] mb-2 pl-2 font-bold">
          Board Navigation
        </p>
        
        <button className="text-left text-[13px] text-slate-500 dark:text-slate-300 bg-transparent border-none py-2 px-3 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-slate-800 transition font-medium">
          📋 Backlog
        </button>
        
        <button className="text-left text-[13px] text-slate-900 dark:text-slate-100 bg-slate-200 dark:bg-slate-700 border-none py-2 px-3 rounded-lg cursor-pointer font-semibold hover:bg-slate-300 dark:hover:bg-slate-600 transition">
          📌 My Board
        </button>
      </div>

      {/* 2. RIGHT CONTENT AREA (Top Bar + Filters + Main Board) */}
      <div className="flex-1 flex flex-col overflow-hidden">
        
        <header className="h-16 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-slate-900 px-6 flex items-center justify-between flex-shrink-0">
          <div className="text-xl font-bold flex items-center gap-2 text-[#1e293b] dark:text-slate-100">
            📊 Project Board
          </div>
          <div className="flex items-center gap-6 text-sm text-slate-600 dark:text-slate-300 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2">
            <button onClick={() => setDarkMode(!darkMode)} className="hover:text-[#1e293b] dark:hover:text-white transition font-medium">{darkMode ? "☀️ Light" : "🌙 Dark"}</button>
            <button className="hover:text-[#1e293b] dark:hover:text-white transition font-medium">🔔 Notifications</button>
            <button className="hover:text-[#1e293b] dark:hover:text-white transition font-medium">👥 Members</button>
          </div>
        </header>

    
        <div className="px-6 pt-4 pb-2 flex gap-4 bg-[#f8fafc] dark:bg-slate-950 flex-shrink-0">
          <div className="relative w-80">
            <span className="absolute left-3 top-2.5 text-gray-400 dark:text-slate-500 text-sm">🔍</span>
            <input 
              type="text" 
              placeholder="Search cards by title, ID, or description..." 
              className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 rounded-lg pl-9 pr-4 py-2 text-sm w-full focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 dark:focus:ring-blue-900 text-[#1e293b] dark:text-slate-100 shadow-sm" 
            />
          </div>
          <select className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2 text-sm text-[#64748b] dark:text-slate-300 focus:outline-none cursor-pointer shadow-sm">
            <option>All assignees</option>
          </select>
        </div>

        <main className="flex-1 p-6 bg-[#f8fafc] dark:bg-slate-950 overflow-x-auto overflow-y-auto">
          <DragDropContext onDragEnd={onDragEnd}>
            <Droppable droppableId="board" direction="horizontal" type="COLUMN">
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  className="flex gap-6 h-full items-start overflow-auto pb-4"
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
                  <button
                    onClick={() => setShowModal(true)}
                    className="flex-shrink-0 w-[272px] flex flex-col items-center justify-center gap-2 py-6 px-4 rounded-xl border-2 border-dashed border-gray-300 dark:border-slate-600 text-gray-400 dark:text-slate-300 hover:border-blue-400 hover:text-blue-500 dark:hover:text-blue-300 hover:bg-blue-50 dark:hover:bg-slate-800 transition-all duration-200 cursor-pointer bg-transparent"
                  >
                    <span className="text-2xl leading-none">+</span>
                    <span className="text-sm font-medium">Add Column</span>
                  </button>

                </div>
              )}
            </Droppable>
          </DragDropContext>
        </main>

      </div>
      {/* MODAL*/}
      {showModal && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
          onClick={handleCancel}
        >
          <div
            className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl p-6 w-[340px] border border-gray-200 dark:border-gray-700"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-[15px] font-semibold text-[#1e293b] dark:text-slate-100 mb-4">
              Add New Column
            </h2>

            <label className="block text-[12px] font-medium text-slate-600 dark:text-slate-300 mb-1">
              Column Name
            </label>
            <input
              type="text"
              placeholder="Enter column name"
              value={columnName}
              onChange={(e) => setColumnName(e.target.value)}
              onKeyDown={handleKeyDown}
              autoFocus                         
              className="w-full border border-gray-300 dark:border-gray-700 bg-white dark:bg-slate-800 rounded-lg px-3 py-2 text-sm text-[#1e293b] dark:text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-200 dark:focus:ring-blue-900 mb-5"
            />
            <div className="flex justify-end gap-3">
              <button
                onClick={handleCancel}
                className="px-4 py-2 text-sm text-slate-600 dark:text-slate-300 bg-transparent hover:bg-gray-100 dark:hover:bg-slate-800 rounded-lg transition font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateColumn}
                disabled={!columnName.trim()}     // Naam nahi to button disable
                className="px-4 py-2 text-sm text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 disabled:cursor-not-allowed rounded-lg transition font-medium"
              >
                Create Column
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

export default Board;