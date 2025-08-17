import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = "https://react-fast-pizza-api.onrender.com/api/menu";

export const fetchPizzas = createAsyncThunk(
    'pizzas/fetchPizzas', async (_, thunkAPI) => {
    const response = await axios.get(API_URL);
    return response.data.data;
})

const pizzaSlice = createSlice({
  name: "pizzas",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPizzas.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchPizzas.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchPizzas.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default pizzaSlice.reducer;