export const basePath = process.env.REACT_APP_API_BASE_PATH


export const APIurls = {
    register: "/user/register",
    login: "/user/login",
    logout: "/user/logout",
    resetPassword:"/user/resetPassword",
    newresetPassword:"/user/newresetPassword",
    create: "/product/product",
    getProducts: "/product/getProducts",
    checkout: "/order/checkout",
    payment : "/checkout/payment",
    getAdminProducts: "/product/getAdminProducts",
    deladminProducts: "/product/deladminProducts",
    getWeeklyOrder : "/order/weeklyOrder",
}