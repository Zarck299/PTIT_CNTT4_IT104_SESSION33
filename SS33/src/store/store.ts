import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./reducer/reducerCart";
import productReducer from "./reducer/productReducer";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    products: productReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
