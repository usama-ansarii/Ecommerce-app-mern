import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { ApiRequest } from "../../services/ApiRequest";
import { toast } from "react-toastify";



export const getProductAsyncThunk = createAsyncThunk(
    "getProduct/getProductAsyncThunk",
    async ({token}) => {
        try{
            const response = await ApiRequest.getProducts(token)
            console.log("response", response.data);
            return response.data;
        }catch(error){
            toast.error(error.response?.data?.error)
            throw error;
        }
    }
)

const initialState = {
    products:[],
    error: null,
    loading: false
}
export const getProductSlice = createSlice({
    name:"getProduct",
    initialState,
    reducers:{

    },

    extraReducers:(builder)=>{
        builder
        .addCase(getProductAsyncThunk.pending,(state)=>{
            state.loading = true;
            state.error = null;
        })
        .addCase(getProductAsyncThunk.fulfilled,(state,action)=>{
            state.loading = false;
            state.products = action.payload;
            state.error = null;
        })
        .addCase(getProductAsyncThunk.rejected,(state,payload)=>{
            state.loading = false;
            state.error = payload.error;
        })

    }
})