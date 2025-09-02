const express = require('express');
const router = express.Router();
const checkoutController = require('../controllers/checkoutContoller');
const ChartFilterController = require('../controllers/ChartFilterController')

router.post('/checkout', checkoutController)

router.get("/weeklyOrder",ChartFilterController.getWeeklyOrders)

router.get("/monthlyOrder",ChartFilterController.getMonthlyOrders)

router.get("/yearlyOrder",ChartFilterController.getYearlyOrders)





module.exports = router