import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
type CartItem = {
    id: number;
    title: string;
    price: number;
    quantity: number;
    stock: number;
};

interface CartState {
    cart: CartItem[];
}
const loadCart = () => {
    const data = localStorage.getItem('cart');
    return data ? JSON.parse(data) : [];
};
const saveCart = (cart: CartItem[]) => {
    localStorage.setItem("cart", JSON.stringify(cart));
};
const initialState: CartState = {
    cart: loadCart(),
};
const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (
            state,
            action: PayloadAction<{ id: number; title: string; price: number; stock: number }>
        ) => {
            const item = state.cart.find((p) => p.id === action.payload.id);
            if (item) {
                if (item.quantity + 1 > action.payload.stock) {
                    alert("Số lượng sản phẩm vượt quá số lượng trong kho");
                    return;
                }
                item.quantity += 1;
            } else {
                state.cart.push({
                    id: action.payload.id,
                    title: action.payload.title,
                    price: action.payload.price,
                    quantity: 1,
                    stock: action.payload.stock,
                });
            }
            saveCart(state.cart);
        },
        increment: (state, action: PayloadAction<{ id: number }>) => {
            const item = state.cart.find((i) => i.id === action.payload.id);
            if (item) {
                if (item.quantity + 1 > item.stock) {
                    alert("Số lượng sản phẩm vượt quá số lượng trong kho");
                    return;
                }
                item.quantity += 1;
                saveCart(state.cart);
            }
        },
        decrement: (state, action: PayloadAction<{ id: number }>) => {
            const item = state.cart.find((i) => i.id === action.payload.id);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
                saveCart(state.cart);
            }
        },
        removeFromCart: (state, action: PayloadAction<{ id: number }>) => {
            state.cart = state.cart.filter((i) => i.id !== action.payload.id);
            saveCart(state.cart);
        },
        clearCart: (state) => {
            state.cart = [];
            saveCart(state.cart);
        }
    },
});

export const { increment, decrement, addToCart, removeFromCart,clearCart } = cartSlice.actions;
export default cartSlice.reducer;
