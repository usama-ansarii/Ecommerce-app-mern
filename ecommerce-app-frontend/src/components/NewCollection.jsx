import React, { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { getProductAsyncThunk } from "../store/slices/getProductsSlice";
import { basePath } from "../constants";
import Loading from "../components/Loading";
import { addToCart } from "../store/slices/cartSlice";
import {addItems} from '../store/slices/buyProductSlice'
import { toast, ToastContainer } from "react-toastify";

function NewCollection() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { products, loading, error } = useSelector((state) => state.getProduct);
  const productList = products?.data || [];
  const token = localStorage.getItem("token");
  // console.log("token", token);
  useEffect(() => {
    dispatch(getProductAsyncThunk({ token }));
  }, [dispatch]);

  function handleCart(product) {
    if (!token) {
      toast.error("Please log in to continue", { autoClose: 2000 });
      setTimeout(() => {
        navigate("/login");
      }, 2000);
      return;
    }

    dispatch(addItems({product}));
  }
  return (
    <div className="cards">
      <ToastContainer />
      <div className="container">
        <div className="row">
          {loading ? (
            <Loading />
          ) : productList?.length > 0 ? (
            productList.map((item, index) => (
              <div className="col-lg-3 col-md-6" key={index}>
                <div className="card">
                  <img
                    src={`${basePath}/${item?.imagePath}`}
                    className="card-img-top"
                    alt={item?.productName}
                  />

                  <div className="card-body">
                    <p className="card-text">{item?.productName}</p>
                    <span className="dis-heading">${item?.offerprice}</span>
                    <span className="discount">${item?.price}</span>
                    <Link to="/addtocart">
                      <button onClick={() => handleCart(item)}>Buy Now</button>
                    </Link>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-lg-12">
              <h2>No products found</h2>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default NewCollection;
