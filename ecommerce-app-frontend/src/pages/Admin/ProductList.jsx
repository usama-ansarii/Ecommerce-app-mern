import React, { useEffect, useState } from "react";
import { ImCancelCircle } from "react-icons/im";
import { useDispatch, useSelector } from "react-redux";
import {
  adminAuthAsynThunk,
  getWeeklyOrdersAsyncThunk,
  getMonthlyOrdersAsyncThunk,
  getYearlyOrdersAsyncThunk,
} from "../../store/slices/adminGetOrderSlice";
import MonthlyChart from "./chart";
import ProductModal from "../modals/ProductModal";
import moment from "moment/moment";

function ProductList() {
  const [show, setShow] = useState(false);
  const [isOrder, setIsOrder] = useState(null);
  const [filterData, setFilterData] = useState('weekly');
  const [chartData, setChartData] = useState({});

  const handleClose = () => setShow(false);
  const handleShow = (orders) => {
    setShow(true);
    setIsOrder(orders);
  };

  const dispatch = useDispatch();
  const token = localStorage.getItem("token");

  const { products, weeklyOrders, monthlyOrders, yearlyOrders } = useSelector(
    (state) => state?.adminAuth
  );
  const orders = products?.data;

  useEffect(() => {
    dispatch(adminAuthAsynThunk(token));
    fetchFilterData(filterData);
  }, [filterData]);

  const fetchFilterData = (type) => {
    const currentDate = moment();
    let startDate, endDate;
    if (type === 'weekly') {
      startDate = currentDate.startOf('isoWeek').format('YYYY-MM-DD');
      endDate = currentDate.endOf("isoWeek").format("YYYY-MM-DD");
    } else if (type === "monthly") {
      startDate = currentDate.startOf("month").format("YYYY-MM-DD");
      endDate = currentDate.endOf("month").format("YYYY-MM-DD");
    } else if (type === "yearly") {
      startDate = currentDate.startOf("year").format("YYYY-MM-DD");
      endDate = currentDate.endOf("year").format("YYYY-MM-DD");
    }

    if (type === "weekly") {
      dispatch(getWeeklyOrdersAsyncThunk({ startDate, endDate })).then((response) =>
        setChartData(response?.payload)
      );
    } else if (type === "monthly") {
      dispatch(getMonthlyOrdersAsyncThunk({ startDate, endDate })).then((response) =>
        setChartData(response?.payload)
      );
    } else if (type === "yearly") {
      dispatch(getYearlyOrdersAsyncThunk({ startDate, endDate })).then((response) =>
        setChartData(response?.payload)
      );
    }
  };

  return (
    <div className="content">
      <div className="item-lsit">
        <div className="container">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Sr</th>
                <th scope="col">User Name</th>
                <th scope="col">Products</th>
                <th scope="col">Address</th>
              </tr>
            </thead>
            <tbody>
              {orders?.map((order, index) => (
                <tr
                  key={index}
                  onClick={() => handleShow(order?.products)}
                  style={{ cursor: "pointer" }}
                >
                  <td className="table-list">{index + 1}</td>
                  <td className="table-list">{order?.userName}</td>
                  <td className="table-list">{order?.products?.length}</td>
                  <td className="table-list">{order?.address}</td>
                  <td className="table-list"></td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3>Sales Chart</h3>
          <div style={{ marginBottom: "10px" }}>
            <select
              value={filterData}
              onChange={(e) => setFilterData(e.target.value)}
            >
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>

          <MonthlyChart chartData={chartData} />
        </div>
      </div>
      <ProductModal show={show} handleClose={handleClose} isOrder={isOrder} />
    </div>
  );
}

export default ProductList;