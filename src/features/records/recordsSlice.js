import { createSlice, nanoid } from '@reduxjs/toolkit';

const recordsSlice = createSlice({
  name: 'records',
  initialState: {
    items: [],
  },
  reducers: {
    addRecord: {
      reducer(state, action) {
        state.items.push(action.payload);
      },
      prepare({ title, description }) {
        return {
          payload: {
            id: nanoid(),
            title,
            description,
            createdAt: new Date().toISOString(),
          },
        };
      },
    },
    updateRecord(state, action) {
      const { id, title, description } = action.payload;
      const record = state.items.find((item) => item.id === id);
      if (record) {
        record.title = title;
        record.description = description;
      }
    },
    deleteRecord(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
});

export const { addRecord, updateRecord, deleteRecord } = recordsSlice.actions;
export default recordsSlice.reducer;
