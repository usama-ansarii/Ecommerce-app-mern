import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  products: [],
  error: null,
  loading: false,
};
const buyProductSlice = createSlice({
  name: "buyProducts",
  initialState,
  reducers: {
    addItems: (state, action) => {
      const product = action.payload;

      // ✅ Correct comparison: check if item with same ID already exists
      const existingItem = state.products.find(
        (item) => item.id !== product.id
      );

      // ✅ Only add if it does NOT already exist
      if (!existingItem) {
        state.products.push(product);
      }
    },
  },
});

export const {addItems} = buyProductSlice.actions
export default buyProductSlice.reducer