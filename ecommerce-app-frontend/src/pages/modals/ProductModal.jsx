import { useState } from "react";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { basePath } from "../../constants";
import { adminAuthAsynThunk, adminDelProductAsyncTHunk } from "../../store/slices/adminGetOrderSlice";
import { useDispatch } from "react-redux";

function ProductModal({ show, handleClose, isOrder }) {


    console.log('isOrder', isOrder)
    const dispatch = useDispatch();
  const handleRemove = (product) => {
    console.log("product", product);
    dispatch(adminDelProductAsyncTHunk(product));
    dispatch(adminAuthAsynThunk());
  };

  return (
    <>
      <Modal
        show={show}
        onHide={handleClose}
        backdrop="static"
        keyboard={false}
      >
        <Modal.Header closeButton>
          <Modal.Title>Order Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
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
              {isOrder?.map((order, index) => (
                <tr key={index}>
                  <td>
                    <img
                      src={`${basePath}/${order.imagePath}`}
                      alt=""
                      width={40}
                    />
                  </td>
                  <td className="table-list">{order.productName}</td>
                  <td className="table-list">${order.offerprice}</td>
                  <td className="table-list1">{order.quantity || 1}</td>
                  <td className="table-list">
                    ${order.offerprice * (order.quantity || 1)}
                  </td>
                  <td className="table-list">
                    <button
                      className="remove-btn"
                      onClick={() => handleRemove(order?._id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Modal.Body>
      
      </Modal>
    </>
  );
}

export default ProductModal;
