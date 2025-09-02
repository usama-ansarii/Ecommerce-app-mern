import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";
import { ApiRequest } from "../../services/ApiRequest";
import { useNavigate } from "react-router-dom";

export const userRegisterAsyncThunk = createAsyncThunk(
  "auth/userRegisterAsyncThunk",
  async ({ userName, email, password, navigate }) => {
    try {
      const response = await ApiRequest.register({ userName, email, password });
      if (response?.status === 201) {
        toast.success("Registered Successfully!!!", { autoClose: 2000 });

        // ⏳ Delay navigation for 2 seconds to allow the toast to be visible
        setTimeout(() => {
          navigate("/");
        }, 2000);
      }
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.error || "Something went wrong");
    }
  }
);

export const userLoginAsyncThunk = createAsyncThunk(
  "auth/userLoginAsyncThunk",
  async ({ email, password, navigate }) => {
    try {
      const response = await ApiRequest.login({ email, password });
      console.log("response", response);
      if (response?.status === 200) {
        toast.success("Login Successfully!!!", { autoClose: 2000 });
        if(response.data.user.role === 'admin'){
          setTimeout(() => {
            navigate("/admin");
          }, 2000);
        }
        else{
          setTimeout(() => {
            navigate("/homePage");
          }, 2000);
        }
      

        console.log("response.data", response.data);
        return response.data;
      }
    } catch (error) {
      toast.error(error.response?.data?.error);
      throw error;
    }
  }
);

export const userLogoutAsyncThunk = createAsyncThunk(
  "auth/userRegisterAsyncThunk",
  async ({token, navigate }) => {
    try {
      const response = await ApiRequest.logout();
      console.log("response111111", response);
      if (response?.status === 200) {
        toast.success("Logout Successfully!!!", { autoClose: 2000 });
        localStorage.removeItem("token");
        setTimeout(() => {
          navigate("/");
        },2000);
      }
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.error || "Something went wrong");
    }
  }
);

export const resetPasswordAsyncThunk = createAsyncThunk(
  "auth/resetPasswordAsyncThunk",
  async({email})=>{
    try {
      const response = await ApiRequest.resetPassword({email})
      console.log("response", response);
      if(response.status == 200){
        toast.success("Sent Email successfully",{autoClose:2000})
        setTimeout(()=>{

        })
      }

    } catch (error) {
      toast.error(error.response?.data?.error || "Something went wrong");
      
    }
  }
)

export const NewResetPasswordAsyncThunk = createAsyncThunk(
  "auth/NewResetPasswordAsyncThunk",
  async({password,token,navigate})=>{
    try {
      const response = await ApiRequest.newresetPassword({password,token})
      console.log("response", response);
      if(response.status == 200){
        toast.success("Sent Email successfully",{autoClose:2000})
        setTimeout(()=>{
          navigate("/")
        },2000)
      }

    } catch (error) {
      toast.error(error.response?.data?.error || "Something went wrong");
      
    }
  }
)

const initialState = {
  user: null,
  loading: false,
  error: null,
};

export const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder
      .addCase(userRegisterAsyncThunk.pending, (state) => {
        state.loading = true;
        state.error = false;
      })
      .addCase(userRegisterAsyncThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        console.log("error122", action.payload);
      })
      .addCase(userRegisterAsyncThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(userLoginAsyncThunk.pending, (state) => {
        state.loading = true;
        state.error = false;
      })
      .addCase(userLoginAsyncThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        console.log("user1111", action.payload.user);
        localStorage.setItem("user", JSON.stringify(action.payload.user));
        localStorage.setItem("token", action.payload.token);
      })
      .addCase(userLoginAsyncThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        console.log("error123", action.payload);
      });
  },
});

export default authSlice.reducer;
