import axios from "axios";
import { basePath } from "../constants";

export const apiServices = axios.create({
  baseURL: basePath,
  timeout: 350000,
  withCredentials: true,
});

// when we call api first call interceptor
apiServices.interceptors.request.use(async (config) => {
  let token = await localStorage.getItem("token");


  // Check if the request body is FormData
  const isFormData = config.data instanceof FormData

  
  // Set headers with token
  config.headers = {
    Accept: "application/json, text/plain, */*",
    Authorization: token ? `Bearer ${token}` : "",
    "Content-Type": isFormData? "multipart/form-data":  "application/json",
  };
  return config;
},
(error)=>{
    return Promise.reject(error);
}

);
