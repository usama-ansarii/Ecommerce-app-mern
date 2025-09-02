import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import axios from "axios";
import { useFormik } from "formik";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { userLoginAsyncThunk } from "../store/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import Loading from "../components/Loading";

const SignUpSchema = Yup.object().shape({
  email: Yup.string()
    .email("Invalid email address")
    .required("Pleasae enter email"),
  password: Yup.string()
    .min(5, "Password must be at least 5 characters")
    .required("Please enter your password"),
});

const initialValues = {
  email: "",
  password: "",
};
function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [error, setError] = useState("");
  const {loading , user} = useSelector((state)=> state.auth)


  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues,
      validationSchema: SignUpSchema,
      onSubmit: (values, action) => {
        console.log(values);
        dispatch(userLoginAsyncThunk({...values,navigate}))
        // axios
        //   .post(`${process.env.REACT_APP_API_BASE_PATH}/user/login`, values)
        //   .then((resp) => {
        //     console.log("res::", resp);
        //     localStorage.setItem("user", JSON.stringify(resp.data.user));
        //     localStorage.setItem("token", resp.data.token);

        //     toast.success("User logged in successfully");
        //     setTimeout(() => {
        //       if (resp.status === 200) {
        //         navigate("/");
        //       }
        //     }, 2000);
        //   })
        //   .catch((err) => {
        //     if (err.response && err.response.status !== 200) {
        //       setError("Incorrect username or password");
        //     }
        //   });
        action.resetForm();
      },
    });
  return (
    <div className="login">
      <div className="container">
        <div className="login-form">
          <form className="form" onSubmit={handleSubmit}>
            <h1>Login</h1>
            <input
              type="text"
              name="email"
              placeholder="Email"
              className="inp"
              value={values.email}
              onChange={(e) => {
                handleChange(e);
                setError("");
              }}
              onBlur={handleBlur}
            />
            {errors.email && touched.email ? (
              <p className="form-error">{errors.email}</p>
            ) : null}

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

            <Link to="reset-password">Forget password</Link>

            <button type="submit" className="submitbtn">
            {loading ? <Loading /> : "Login"}
              
            </button>

            <h6>
              Create an account?{" "}
              <Link to="/signUp" className="click">
                Click Here
              </Link>
            </h6>
            <div className="checkbox">
              <input type="checkbox" />
              <p>By continuing i agree to the terms of use & privacy policy.</p>
            </div>
          </form>
          <ToastContainer />
        </div>
      </div>
    </div>
  );
}

export default Login;
