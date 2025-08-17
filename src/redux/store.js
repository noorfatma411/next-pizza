import { configureStore } from "@reduxjs/toolkit";
import cartReducer from './cartSlice';
import pizzaReducer from './pizzaSlice';
import authReducer from "./authSlice";

const store = configureStore({
  reducer: { 
        cart: cartReducer,
        pizzas: pizzaReducer,
        auth: authReducer,
  },
});

export default store;