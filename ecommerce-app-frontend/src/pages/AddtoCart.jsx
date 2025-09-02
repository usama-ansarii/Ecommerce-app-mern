import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import product13 from "../assets/images/product_13.png";
import star from "../assets/images/star_icon.png";
import starDull from "../assets/images/star_dull_icon.png";
import { useDispatch, useSelector } from "react-redux";
import { basePath } from "../constants";
import { useNavigate } from "react-router-dom";
import { addToCart, removeFromCart } from "../store/slices/cartSlice";
import { toast, ToastContainer } from "react-toastify";

function AddtoCart() {
  const [productSize, setProductSize] = useState(null);
  const { cartItems, loading } = useSelector((state) => state.cart);
  const { products } = useSelector((state) => state?.buyProduct);

  // console.log("products88888888", products);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const data = [
    { size: "S", value: "Small" },
    { size: "M", value: "Medium" },
    { size: "L", value: "Large" },
    { size: "XL", value: "Extra Large" },
    { size: "XXL", value: "Extra Extra Large" },
  ];

  const handleSize = (size) => {
    setProductSize(size);
    console.log("size", size);
  };

  const handleRemove = (itemId) => {
    dispatch(removeFromCart(itemId));
  };

  function handleCartItem(product){
    dispatch(addToCart({...product,quantity: 1}))
    navigate("/CartItem")
  }
  useEffect(()=>{
    if(products.length == 0){
      toast.success("Your cart is empty!", {
        position: "top-center",
        autoClose: 3000,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        style: {
          backgroundColor: "white",
          color: "black",
        },
      });
    }
  },[cartItems.length])

  return (
    <div className="add-to-cart">
      <ToastContainer /> 
      <div className="container main-section">
        <div className="row">
          <div>
            <h3 className="total-items">Total Items: {products?.length}</h3>
          </div>
          {products?.length > 0 ? (
            products?.map((item, index) => (
              <div key={index}>
                <div className="col-lg-6 col-md-12 col-sm-12">
                  <img
                    src={`${basePath}/${item?.imagePath?.[0]}`}
                    alt=""
                    className="product-img"
                  />
                </div>
                <div className="col-lg-6 col-md-12 col-sm-12">
                  <div className="cart-right">
                    <h1>{item?.productName}</h1>
                    <div className="stars">
                      <img src={star} alt="" />
                      <img src={star} alt="" />
                      <img src={star} alt="" />
                      <img src={star} alt="" />
                      <img src={starDull} alt="" />
                      <span>(122)</span>
                    </div>
                    <div className="price">
                      <span className="span1">${item?.price}</span>
                      <span className="span2">${item?.offerprice}</span>
                    </div>
                    {/* <p>
                    A lightweight knitted, pullover shirt,close fitting and with
                    a round neckline and short sleeves, warn as under shirt or
                    outer garment
                  </p> */}
                    <div className="select-size">
                      <h6>Select Size</h6>
                      {data?.map((data, index) => (
                        <button
                          key={index}
                          style={{
                            backgroundColor:
                              productSize === data?.size ? "#ff5722" : "white",
                            color:
                              productSize === data?.size ? "white" : "#ff5722",
                          }}
                          onClick={() => handleSize(data?.size)}
                        >
                          {data?.size}
                        </button>
                      ))}
                    </div>

                    {/* <div className="cart-bottom"> */}
                    <p>
                      <span>Category:</span> {item?.category}:{" "}
                      {item?.productName}
                    </p>

                    {/* </div> */}
                    <div className="add-to-cart-btn">
                      <button
                        className="add-btn"
                        onClick={()=>handleCartItem(item)}
                      >
                        ADD TO CART
                      </button>
                      <button
                        className="remove-btn"
                        onClick={() => handleRemove(item?._id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="col-lg-12 col-md-12 col-sm-12">
              <h1 className="cart-empty">Cart is Empty</h1>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AddtoCart;
