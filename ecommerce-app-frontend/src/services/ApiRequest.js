import { apiServices } from "../services/Apiservices";
import { APIurls } from "../constants";

export const ApiRequest = {
  register: async (data) => await apiServices.post(APIurls.register, data),
  login: async (data) => await apiServices.post(APIurls.login, data),
  logout: async () => await apiServices.post(APIurls.logout),
  resetPassword: async (data) => await apiServices.post(APIurls.resetPassword,data),
  newresetPassword: async (data,token) => await apiServices.post(APIurls.newresetPassword,data,token),
  createProduct: async (data) => await apiServices.post(APIurls.create, data),
  getProducts: async (token) =>
    await apiServices.get(APIurls.getProducts, token),
  checkout: async (data) => await apiServices.post(APIurls.checkout, data),

  payment : async(data) =>  await apiServices.post(APIurls.payment,data),
  getAdminProducts: async (token) =>
    await apiServices.get(APIurls.getAdminProducts, token),
  deladminProducts: async (param) =>
    await apiServices.get(APIurls.deladminProducts + "/" + param),
  getWeeklyOrder: async (startDate, endDate) => {
    const params = {
      startDate: startDate, 
      endDate: endDate, 
    };

    return apiServices.get(APIurls.getWeeklyOrder, { params }); 
  },
  getMonthlyOrder: async (startDate, endDate) => {
    const params = {
      startDate: startDate, 
      endDate: endDate, 
    };

    return apiServices.get(APIurls.getMonthlyOrder, { params }); 
  },

  getYearlyOrder: async (startDate, endDate) => {
    const params = {
      startDate: startDate, 
      endDate: endDate, 
    };

    return apiServices.get(APIurls.getYearlyOrder, { params }); 
  },
};
