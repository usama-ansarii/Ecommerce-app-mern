import React, { useState } from "react";
import Navbar from "../components/Navbar";
import product13 from "../assets/images/product_13.png";
import { ImCancelCircle } from "react-icons/im";
import { useDispatch, useSelector } from "react-redux";
import { basePath } from "../constants";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  removeAllCart,
} from "../store/slices/cartSlice";
import { ApiRequest } from "../services/ApiRequest";
import { ToastContainer, toast } from "react-toastify";
import axios from "axios";
import {
  checkoutAsyncThunk,
  checkoutAsynThunk,
  clearCart,
} from "../store/slices/checkoutSlice";
import { useNavigate } from "react-router-dom";

function CartItem() {
  const [address, setAddress] = useState("");
  const { cartItems } = useSelector((state) => state.cart);
  console.log("cartItems::::", cartItems);

  const userID = useSelector((state) => state?.auth?.user?._id);
  const userName = useSelector((state) => state?.auth?.user?.userName);

  console.log("userID", userID);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRemove = (product) => {
    dispatch(removeFromCart(product));
  };

  const handleCheckout = async () => {
    if (!address) {
      toast.error("Please enter your address");
      return;
    }

    dispatch(checkoutAsyncThunk({ userID, cartItems, userName, address, navigate }))

    
  };

  const subtotal = cartItems?.reduce(
    (total, item) => total + item?.offerprice * item?.quantity,
    0
  );

  return (
    <div className="cart-item">
      <ToastContainer />
      <div className="item-lsit">
        <div className="container">
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Products</th>
                <th scope="col">Title</th>
                <th scope="col">Price</th>
                <th scope="col">Quantity</th>
                <th scope="col">Total</th>
                <th scope="col">Remove</th>
              </tr>
            </thead>
            <tbody>
              {cartItems?.map((item, index) => (
                <tr key={index}>
                  <td>
                    <img
                      src={`${basePath}/${item.imagePath}`}
                      alt=""
                      width={40}
                    />
                  </td>
                  <td className="table-list">{item.category}</td>
                  <td className="table-list">${item?.offerprice}</td>
                  <td className="table-list1">
                    <button
                      className="quantity-btn"
                      onClick={() => dispatch(decreaseQuantity(item._id))}
                    >
                      -
                    </button>
                    {item?.quantity}
                    <button
                      className="quantity-btn1"
                      onClick={() => dispatch(increaseQuantity(item._id))}
                    >
                      +
                    </button>
                  </td>
                  <td className="table-list">
                    {item?.offerprice * item?.quantity}
                  </td>
                  <td className="table-list">
                    <button
                      className="remove-btn"
                      onClick={() => handleRemove(item._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="product-checkout">
        <div className="container">
          <div>
            <h4>Address</h4>
            <input
              type="text"
              className="address-inp"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>
          <div className="row">
            <div className="col-lg-6">
              <div className="total-left">
                <h2>Cart Totals</h2>
                <div className="total-list">
                  <h6>Subtotal</h6>
                  <p>$ {subtotal}</p>
                </div>

                <div className="total-amount">
                  <h6>Total</h6>
                  <p>$ {subtotal}</p>
                </div>
                <button onClick={() => handleCheckout()}>
                  PROCEED TO CHECKOUT
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartItem;
