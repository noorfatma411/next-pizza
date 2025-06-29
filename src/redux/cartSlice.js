import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: {},
  userName: "",
  searchItem: "",
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    setUserName: (state, action) => {
      state.userName = action.payload;
    },
    setSearchItem: (state, action) => {
      state.searchItem = action.payload;
    },
    addToCart: (state, action) => {
      const item = action.payload;
      if (state.items[item.id]) {
        state.items[item.id].quantity += 1;
      } else {
        state.items[item.id] = { ...item, quantity: 1 };
      }
    },

    increment: (state, action) => {
      const id = action.payload;
      if (state.items[id]) {
        state.items[id].quantity += 1;
      }
    },
    decrement: (state, action) => {
      const id = action.payload;
      if (state.items[id]) {
        if (state.items[id].quantity > 1) {
          state.items[id].quantity -= 1;
        } else {
          delete state.items[id];
        }
      }
    },
    removeFromCart: (state, action) => {
      delete state.items[action.payload]; 
    },
    clearCart: (state) => {
      state.items = {}; 
    },
  },
});

export const {
  setUserName,
  setSearchItem,
  addToCart,
  increment,
  decrement,
  removeFromCart,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;
