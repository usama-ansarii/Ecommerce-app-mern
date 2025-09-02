import React, { useRef, useState } from "react";
// import product13 from "../assets/images/product_13.png";
// import { ImCancelCircle } from "react-icons/im";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const productSchema = Yup.object().shape({
  productName: Yup.string()
    .min(2)
    .max(50)
    .required("Please ennter product name"),
  price: Yup.number().required("Please enter price"),
  offerprice: Yup.number().required("Please enter offer price"),
  category: Yup.string().required("Pleasae select category"),
  choosefile: Yup.mixed().required("Please select a file"),
});

const initialValues = {
  productName: "",
  price: "",
  offerprice: "",
  category: "",
  choosefile: "",
};
function AddProducts() {
  const fileInputRef = useRef(null);

  const token = localStorage.getItem("token");

  const {
    values,
    errors,
    touched,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
  } = useFormik({
    initialValues,
    validationSchema: productSchema,
    onSubmit: (values, action) => {
      let formData = new FormData();
      Object.entries(values).forEach((entry) => {
        formData.append(entry[0], entry[1]);
      });
      console.log("values::", formData);

      axios
        .post(
          `${process.env.REACT_APP_API_BASE_PATH}/product/create-product`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
              Authorization: `Bearer ${token} : "" `,
            },
          }
        )
        .then((resp) => {
          console.log("resp", resp);
          toast.success("Product added successfully");
        })
        .catch((err) => {
          if (err.response && err.response.status !== 200) {
            toast.error("Product not added");
          }
        });
      action.resetForm();
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    },
  });
  return (
    <main className="content">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Add Product</h2>
        <label htmlFor="productName">Product Title</label>
        <input
          type="text"
          name="productName"
          placeholder="Enter product name"
          value={values.productName}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {errors.productName && touched.productName ? (
          <p className="form-error">{errors.productName}</p>
        ) : null}

        <label htmlFor="productPrice">Price</label>
        <input
          type="number"
          name="price"
          placeholder="Enter product price"
          value={values.price}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {errors.price && touched.price ? (
          <p className="form-error">{errors.price}</p>
        ) : null}
        <label htmlFor="productPrice">Offer Price</label>
        <input
          type="number"
          name="offerprice"
          placeholder="Enter offer price"
          value={values.offerprice}
          onChange={handleChange}
          onBlur={handleBlur}
        />
        {errors.offerprice && touched.offerprice ? (
          <p className="form-error">{errors.offerprice}</p>
        ) : null}
        <label htmlFor="productDescription">Category </label>
        <select
          name="category"
          value={values.category}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          <option value="">Select a category</option>
          <option value="Womens">Women</option>
          <option value="Kids">Kids</option>
          <option value="Mens">Mens</option>
        </select>
        {errors.category && touched.category ? (
          <p className="form-error">{errors.category}</p>
        ) : null}
        <label htmlFor="productImg">Add Image</label>
        <input
          type="file"
          name="choosefile"
          ref={fileInputRef}
          onChange={(e) => {
            const file = e.currentTarget.files[0];
            setFieldValue("choosefile", file);
          }}
          onBlur={handleBlur}
        />
        {errors.choosefile && touched.choosefile ? (
          <p className="form-error">{errors.choosefile}</p>
        ) : null}
        <button type="submit">Add</button>
      </form>
      <ToastContainer />
    </main>
  );
}

export default AddProducts;
