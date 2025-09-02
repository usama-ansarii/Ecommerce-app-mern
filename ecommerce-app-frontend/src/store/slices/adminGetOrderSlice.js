import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { ApiRequest } from "../../services/ApiRequest";
import axios from "axios";

export const adminAuthAsynThunk = createAsyncThunk(
  "admin/adminAuthAsynThunk",
  async (token) => {
    // const token = localStorage.getItem("token");
    try {
    
      const response = await ApiRequest.getAdminProducts(token);
      console.log("response22", response.data);
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.error);
      throw error;
    }
  }
);

export const adminDelProductAsyncTHunk = createAsyncThunk(
  "admin/adminDelProductAsyncTHunk",
  async (param) => {
    console.log('param', param)
    try {
   
      const response = await ApiRequest.deladminProducts(param);
      console.log("response22", response.data);
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.error);
      throw error;
    }
  }
);


export const getWeeklyOrdersAsyncThunk = createAsyncThunk(
  "admin/getWeeklyOrdersAsyncThunk",
  async ({ startDate, endDate }) => {
    try{
      const response = await ApiRequest.getWeeklyOrder(startDate, endDate);
      return response.data
    }catch(error){
      toast.error(error.response?.data?.error);
      throw error;
    }
  }
 
)



export const getMonthlyOrdersAsyncThunk = createAsyncThunk(
  "admin/getMonthlyOrdersAsyncThunk",
  async ({ startDate, endDate }) => {
    try{
      const response = await ApiRequest.getMonthlyOrder(startDate, endDate);
      return response?.data
    }catch(error){
      toast.error(error.response?.data?.error);
      throw error;
    }
  }
 
)


export const getYearlyOrdersAsyncThunk = createAsyncThunk(
  "admin/getYearlyOrdersAsyncThunk",
  async ({ startDate, endDate }) => {
    try{
      const response = await ApiRequest.getYearlyOrder(startDate, endDate);
      return response?.data
    }catch(error){
      toast.error(error.response?.data?.error);
      throw error;
    }
  }
 
)


const initialState = {
  products: [],
  weeklyOrders: [],
  monthlyOrders: [],
  yearlyOrders: [],
  loading: false,
  error: null,
};

export const adminGetOrderSlice = createSlice({
  name: "adminAuth",
  initialState,
  reducers: {

    removeFromAdmin : (state,action)=>{
      const filter = state.products?.data?.filter((item) => item._id!== action.payload)
      state.products = {data: filter}
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(adminAuthAsynThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(adminAuthAsynThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
        state.error = null;
      })
      .addCase(adminAuthAsynThunk.rejected, (state, payload) => {
        state.loading = false;
        state.error = payload.error;
      })


      .addCase(getWeeklyOrdersAsyncThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getWeeklyOrdersAsyncThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.weeklyOrders = action.payload;
        console.log("Updated weeklyOrders in Redux:", state.weeklyOrders);
      })
      .addCase(getWeeklyOrdersAsyncThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      .addCase(getMonthlyOrdersAsyncThunk.pending, (state) => {
        state.loading = true;
        state.error = null;

      })
      .addCase(getMonthlyOrdersAsyncThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.monthlyOrders = action.payload;
        console.log("Updated monthlyOrders in Redux:", state.monthlyOrders);
      })
      .addCase(getMonthlyOrdersAsyncThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      
      .addCase(getYearlyOrdersAsyncThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getYearlyOrdersAsyncThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.yearlyOrders = action.payload;
        console.log("Updated yearlyOrders in Redux:", state.yearlyOrders);
      })
      .addCase(getYearlyOrdersAsyncThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
      
  },
});

export const {removeFromAdmin} = adminGetOrderSlice.actions
export default adminGetOrderSlice.reducer;
