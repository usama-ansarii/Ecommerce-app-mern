const moment = require("moment");
const productChekoutModel = require("../models/productChekoutModel");

module.exports.getWeeklyOrders = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    console.log('startDate::::', startDate, endDate)

    if (!startDate || !endDate) {
      return res
        .status(400)
        .json({ error: "Start date and end date are required" });
    }
    const startOfWeek = moment().startOf("isoWeek").toDate();
    const endOfWeek = moment().endOf("isoWeek").toDate();

    const orders = await productChekoutModel.aggregate([
      { $match: { createdAt: { $gt: startOfWeek, $lte: endOfWeek } } },
      {
        $group: {
          _id: { $dayOfWeek: "$createdAt" },
          total: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ error: err.message });
  }
};

module.exports.getMonthlyOrders = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    console.log("Start:::::::::::",startDate, endDate)

    if (!startDate || !endDate) {
      return res
        .status(400)
        .json({ error: "Start date and end date are required" });
    }
    const startOfMonth = moment().startOf("month").toDate();
    const endOfMonth = moment().endOf("month").toDate();

    const orders = await productChekoutModel.aggregate([
      { $match: { createdAt: { $gt: startOfMonth, $lte: endOfMonth } } },
      {
        $group: {
          _id: { $dayOfMonth: "$createdAt" },
          total: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports.getYearlyOrders = async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    if (!startDate || !endDate) {
      return res
        .status(400)
        .json({ error: "Start date and end date are required" });
    }
    const startOfYear = moment().startOf("year").toDate();
    const endOfYear = moment().endOf("year").toDate()

    const orders = await productChekoutModel.aggregate([
      { $match: { createdAt: { $gte: startOfYear, $lte: endOfYear } } },
      {
        $group: {
          _id: { $month: "$createdAt" },
          total: { $sum: 1 },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
