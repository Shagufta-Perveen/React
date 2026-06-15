import { createSlice } from '@reduxjs/toolkit';


const initialState = {
    columns: [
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
    },
    {
      id: "4",
      title: "Blocked",
      cards: [
          { id: "401", title: "API Integration", rating: "3.5", desc: "Integration with third-party APIs is currently blocked due to authentication issues." },
          { id: "402", title: "User Authentication", rating: "3.0", desc: "Implementing user authentication is blocked due to pending decisions on the authentication strategy." }
      ]
    }
    ]
}

const boardSlice = createSlice({
    name: "board",
    initialState,
    reducers: {
       moveColumn: (state, action) => {
      const { sourceIndex, destIndex } = action.payload;

      const [moved] = state.columns.splice(sourceIndex, 1);
      state.columns.splice(destIndex, 0, moved);
    },

    moveCard: (state, action) => {
      const { sourceColId, destColId, sourceIndex, destIndex} = action.payload;

      const sourceCol = state.columns.find(c => c.id === sourceColId);
      const destCol = state.columns.find(c => c.id === destColId);

      const [movedCard] = sourceCol.cards.splice(sourceIndex, 1);
      destCol.cards.splice(destIndex, 0, movedCard);
    },

    addColumn: (state, action) => {
      const newColumn = {
        id: 'col-'+Date.now(),
        title: action.payload.title,
        card:[],
      }
      state.columns.push(newColumn)
    },
    deleteColumn: (state, action) => {
      const { columnId } = action.payload
      state.columns = state.columns.find(col => col.id !== columnId)
    },
   addCard: (state, action) => {
  const { columnId, title, desc, rating } = action.payload

  const column = state.columns.find(col => col.id === columnId)

  column.cards.push({
    id: 'card-' + Date.now(),
    title: title,
    rating: rating || 0,
    desc: desc || '',
  })
}
    }
})
export const { moveCard, moveColumn, addColumn, deleteColumn, addCard } = boardSlice.actions;
export default boardSlice.reducer;