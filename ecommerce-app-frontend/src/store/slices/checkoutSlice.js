import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ApiRequest } from "../../services/ApiRequest";
import { toast } from "react-toastify";


export const checkoutAsyncThunk = createAsyncThunk(
    "checkout/checkoutAsynThunk",
    async({userID,userName,cartItems,address,navigate})=>{
        try {
            const response =await ApiRequest.checkout({userID,userName,cartItems,address})
            if(response.status === 200){
                navigate("/pricing")
            }
            console.log("check11111",response.data)
            return response.data
        } catch (error) {
            toast.error(error.response.data.error || "Something went wrong")
            throw error
        }
    }
)



const initialState = {
    products: [],
    loading : false,
    error : null

}
export const checkoutSlice = createSlice({
    name : "checkout",
    initialState,
    reducers:{
        // clearCart: (state) =>{
        //     state.products = []
        // }
    },

     extraReducers: (builder) => {
        builder
          .addCase(checkoutAsyncThunk.pending, (state) => {
            state.loading = true;
            state.error = false;
          })
          .addCase(checkoutAsyncThunk.fulfilled, (state, action) => {
            state.loading = false;
            console.log("checkoutPayloadd@@@@@@@", action.payload);
            state.products = action.payload.checkout;;
          })
          .addCase(checkoutAsyncThunk.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload;
          })
      },
    
})

export const { clearCart } = checkoutSlice.actions;
export default checkoutSlice.reducer


