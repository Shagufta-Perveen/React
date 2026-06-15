import { Draggable } from "@hello-pangea/dnd";

function Card({ id, index, rating, title, desc }) {
  return (
    <Draggable draggableId={id.toString()} index={index}>
      {(provided) => (
        <div
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          className="relative max-w-lg p-8 border border-gray-100 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl rounded-xl mb-4"
        >
          <span className="absolute right-4 top-4 rounded-full px-3 py-1.5 bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-200 font-medium text-xs">
            {rating}
          </span>

          <div className="mt-4 text-slate-900 dark:text-slate-100 sm:pr-8">
            <svg
              className="w-8 h-8 sm:w-10 sm:h-10 text-slate-800 dark:text-slate-200"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
              ></path>
            </svg>

            <h5 className="mt-4 text-xl font-bold text-slate-900 dark:text-slate-100">{title}</h5>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{desc}</p>
          </div>
        </div>
      )}
    </Draggable>
  );
}

export default Card;