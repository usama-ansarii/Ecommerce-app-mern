import axios from "axios";
import {basePath } from '../constants'

export const apiServices =  axios.create({
    baseURL : basePath,
    timeout: 350000,
    withCredentials: true
})


apiServices.interceptors.request.use((config)=>{
    let token = localStorage.getItem("token")

    config.headers = {
        "Accept":"application/json,text/plain , */*",
        Authorization: token ? `Bearar ${token}` : "",
        "Content-Type":"application/json"
    }
})

((error)=>{
    return Promise.reject(error)
})