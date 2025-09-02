import { createSlice } from "@reduxjs/toolkit";

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    cartItems: [],
  },
  reducers: {
    addToCart: (state, action) => { 
      const product = action.payload;
      console.log("product", action.payload);
      const existingItem = state.cartItems.find(
        item => item?._id === action.payload?._id
      );
      console.log('existingItem', existingItem)
      
      if(existingItem){
        existingItem.quantity +=1
      }else{
        state.cartItems.push(product);
      }
     
    },
    removeFromCart: (state,action)=>{
        state.cartItems = state.cartItems.filter(item=> item._id !== action.payload)
    },

    removeAllCart: (state,action)=>{
      state.cartItems = []
  },
    increaseQuantity:(state,action)=>{
      const item = state.cartItems.find(item=> item._id === action.payload)
      if(item){
        item.quantity +=1
      }
    },
    decreaseQuantity:(state,action)=>{
      const item = state.cartItems.find(item=> item._id === action.payload)
      if(item){
        item.quantity -=1
      }
    },
  },
});

export const {addToCart,removeFromCart,increaseQuantity,decreaseQuantity,removeAllCart} = cartSlice.actions
export default cartSlice.reducer;
