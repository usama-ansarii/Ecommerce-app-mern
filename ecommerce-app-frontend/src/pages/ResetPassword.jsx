import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import axios from "axios";
import { useFormik } from "formik";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { resetPasswordAsyncThunk, userLoginAsyncThunk } from "../store/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import Loading from "../components/Loading";

const SignUpSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Pleasae enter email"),
  password: Yup.string()

});

const initialValues = {
  email: "",
 
};
function ResetPassword() {
  const navigate = useNavigate();

  const dispatch = useDispatch()
  


  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues,
      validationSchema: SignUpSchema,
      onSubmit: (values, action) => {
        console.log(values);  
        dispatch(resetPasswordAsyncThunk(values))     
        action.resetForm();
      },
    });
  return (
    <div className="login">
      <div className="container">
        <div className="login-form">
          <form className="form" onSubmit={handleSubmit}>
            <h1>Forget your password</h1>
            <input
              type="text"
              name="email"
              placeholder="Email"
              className="inp"
              value={values.email}
              onChange={(e) => {
                handleChange(e);
              }}
              onBlur={handleBlur}
            />
            {errors.email && touched.email ? (
              <p className="form-error">{errors.email}</p>
            ) : null}



            <button type="submit" className="submitbtn">
              Send Email
            </button>

            <h6>
              <Link to="/" className="click">
                Back to login
              </Link>
            </h6>
          </form>
          <ToastContainer />
        </div>
      </div>
    </div>
  );
}

export default ResetPassword;
