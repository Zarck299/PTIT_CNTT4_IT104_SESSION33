import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
export type Product = {
  id: number;
  title: string;
  image: string;
  content: string;
  price: number;
};

const initialState: Product[] = [
  { id: 1, title: "Pizza", image: "pizza.jpg", content: "Pizza", price: 30 },
  { id: 2, title: "Hamburger", image: "hamburger.jpg", content: "Hamburger", price: 15 },
  { id: 3, title: "Bread", image: "bread.jpg", content: "Bread", price: 20 },
  { id: 4, title: "Cake", image: "cake.jpg", content: "Cake", price: 10 },
];

const productSlice = createSlice({
  name: "products",
  initialState,
  reducers: {
    addProduct: (state, action: PayloadAction<Product>) => {
      state.push(action.payload);
    },
    removeProduct: (state, action: PayloadAction<number>) => {
      return state.filter((product) => product.id !== action.payload);
    },
    updateProduct: (state, action: PayloadAction<Product>) => {
      const index = state.findIndex((p) => p.id === action.payload.id);
      if (index !== -1) {
        state[index] = action.payload;
      }
    },
  },
});

export const { addProduct, removeProduct, updateProduct } = productSlice.actions;
export default productSlice.reducer;
