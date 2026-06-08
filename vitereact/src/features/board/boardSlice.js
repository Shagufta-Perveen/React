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
      const {
        sourceColId,
        destColId,
        sourceIndex,
        destIndex
      } = action.payload;

      const sourceCol = state.columns.find(c => c.id === sourceColId);
      const destCol = state.columns.find(c => c.id === destColId);

      const [movedCard] = sourceCol.cards.splice(sourceIndex, 1);
      destCol.cards.splice(destIndex, 0, movedCard);
    }
    }
})
export const { moveCard, moveColumn } = boardSlice.actions;
export default boardSlice.reducer;