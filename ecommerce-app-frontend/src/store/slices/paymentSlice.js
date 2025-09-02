// src/redux/slices/paymentSlice.js
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { ApiRequest } from "../../services/ApiRequest";

// ✅ Thunk for creating a payment session
export const createStripeSession = createAsyncThunk(
  "payment/createStripeSession",
  async ({ products, user }, { rejectWithValue }) => {
    try {
      const response = await ApiRequest.payment(products,user);
      return response.data; // should return session ID
    } catch (error) {
      return rejectWithValue(error.response?.data || "Payment Failed");
    }
  }
);

const paymentSlice = createSlice({
  name: "payment",
  initialState: {
    loading: false,
    sessionId: null,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createStripeSession.pending, (state) => {
        state.loading = true;
        state.sessionId = null;
        state.error = null;
      })
      .addCase(createStripeSession.fulfilled, (state, action) => {
        state.loading = false;
        state.sessionId = action.payload.id;
      })
      .addCase(createStripeSession.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default paymentSlice.reducer;
