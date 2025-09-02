import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistStore, persistReducer } from "redux-persist";
import authReducer from  "./slices/authSlice";
import {getProductSlice} from "./slices/getProductsSlice";
import cartSlice  from "./slices/cartSlice";
import storage from 'redux-persist/lib/storage'
import  adminGetOrderSlice  from "./slices/adminGetOrderSlice";
import checkoutSlice from './slices/checkoutSlice'
import paymentSlice from './slices/paymentSlice'
import buyProductSlice from './slices/buyProductSlice'

const rootReducer = combineReducers({
    auth: authReducer,
    getProduct: getProductSlice.reducer,
    cart: cartSlice,
    buyProduct : buyProductSlice,
    adminAuth: adminGetOrderSlice,
    checkout : checkoutSlice,
    payment : paymentSlice
});

const persistConfig = {
    key: "root",
    storage,
    whitelist: ["adminAuth"],
  };

  const persistedReducer = persistReducer(persistConfig, rootReducer);

  export const  store = configureStore({
    reducer: persistedReducer,
    mmiddleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
          serializableCheck: false, 
        }),
  })


  export const persistor = persistStore(store);