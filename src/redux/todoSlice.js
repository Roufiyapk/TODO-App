import { createSlice } from "@reduxjs/toolkit";

const todoSlice = createSlice({
  name: "todos",
  initialState: {
    items: [],
    search: "",
    filter: "all",
    sort: "latest",
  },

  reducers: {
    setTodos: (state, action) => {
      state.items = action.payload;
    },

    addTodo: (state, action) => {
      state.items.unshift(action.payload);
    },

    updateTodo: (state, action) => {
      const index = state.items.findIndex(
        (t) => t.id === action.payload.id
      );

      if (index !== -1) {
        state.items[index] = {
          ...state.items[index],
          ...action.payload, // safer merge
        };
      }
    },

    deleteTodo: (state, action) => {
      state.items = state.items.filter(
        (t) => t.id !== action.payload
      );
    },

    setTodoStatus: (state, action) => {
      const { id, status } = action.payload;

      const todo = state.items.find((t) => t.id === id);

      if (todo) {
        todo.status = status;
      }
    },

    setSearch: (state, action) => {
      state.search = action.payload;
    },

    setFilter: (state, action) => {
      state.filter = action.payload;
    },

    setSort: (state, action) => {
      state.sort = action.payload;
    },
  },
});

export const {
  setTodos,
  addTodo,
  updateTodo,
  deleteTodo,
  setTodoStatus,
  setSearch,
  setFilter,
  setSort,
} = todoSlice.actions;

export default todoSlice.reducer;