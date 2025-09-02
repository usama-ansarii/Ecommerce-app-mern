import React, { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import * as Yup from "yup";
import axios from "axios";
import { useFormik } from "formik";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import { NewResetPasswordAsyncThunk } from "../store/slices/authSlice";

const SignUpSchema = Yup.object().shape({

  password: Yup.string()
    .min(5, "Password must be at least 5 characters")
    .required("Please enter your password"),
});

const initialValues = {
  password: "",
};
function NewResetPassword() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const [error, setError] = useState("");
  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues,
      validationSchema: SignUpSchema,
      onSubmit: (values, action) => {
        console.log(values,token);
        if (!token) {
          toast.error("Token is missing");
          return;
        }
        dispatch(NewResetPasswordAsyncThunk({...values,token,navigate}));

        action.resetForm();
      },
    });
  return (
    <div className="login">
      <div className="container">
        <div className="login-form">
          <form className="form" onSubmit={handleSubmit}>
            <h1>Reset Password</h1>

            <input
              type="password"
              name="password"
              placeholder="Password"
              className="inp"
              value={values.password}
              onChange={(e) => {
                handleChange(e);
                setError("");
              }}
              onBlur={handleBlur}
            />
            {errors.password && touched.password ? (
              <p className="form-error">{errors.password}</p>
            ) : null}

            <button type="submit" className="submitbtn">
              Reset Password
            </button>

           
          </form>
          <ToastContainer />
        </div>
      </div>
    </div>
  );
}

export default NewResetPassword;
