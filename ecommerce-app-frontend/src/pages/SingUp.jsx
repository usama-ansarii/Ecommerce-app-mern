import axios from "axios";
import { useFormik } from "formik";
import React, { useEffect } from "react";
import { AiFillX } from "react-icons/ai";
import { Link, useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useDispatch, useSelector } from "react-redux";
import { userRegisterAsyncThunk } from "../store/slices/authSlice";
import Loading from "../components/Loading";

const SignUpSchema = Yup.object().shape({
  // fullName: Yup.string().min(2).max(50).required("Please ennter first Name"),
  userName: Yup.string()
    .min(2)
    .max(20)
    .matches(
      /^(?=.*[A-Z])(?=.*[!@#$%^&*])/,
      "Username must include at least one uppercase letter and one special character"
    )
    .required("Please enter Username"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Pleasae enter email"),
  password: Yup.string()
    .min(5, "Password must be at least 5 characters")
    .required("Please enter your password"),
});

const initialValues = {
  // fullName: "",
  userName: "",
  email: "",
  password: "",
};
function SignUp() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { loading, error } = useSelector((state) => state.auth);

  // useEffect(()=>{
  //   if(error){
  //     toast.error(error);
  //   }
  // },[error]);
  const { values, errors, touched, handleBlur, handleChange, handleSubmit } =
    useFormik({
      initialValues,
      validationSchema: SignUpSchema,
      onSubmit: (values, action) => {
        console.log(values);

        dispatch(userRegisterAsyncThunk({ ...values, navigate }));
        action.resetForm();
      },
    });

  return (
    <div className="signup">
      <div className="container">
        <div className="signup-form">
          <form className="form" onSubmit={handleSubmit}>
            <h1>Sign Up</h1>
            <input
              type="text"
              name="userName"
              placeholder="User Name"
              className="inp"
              value={values.userName}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.userName && touched.userName ? (
              <p className="form-error">{errors.userName}</p>
            ) : null}

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              className="inp"
              value={values.email}
              onChange={handleChange}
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
              onChange={handleChange}
              onBlur={handleBlur}
            />
            {errors.password && touched.password ? (
              <p className="form-error">{errors.password}</p>
            ) : null}

            
            <button type="submit" className="submitbtn">
            {loading ? <Loading /> : "Register"}
              
            </button>

            <h6>
              Already have an account?{" "}
              <Link to="/" className="click">
                Login Here
              </Link>
            </h6>
            <div className="checkbox">
              <input type="checkbox" />
              <p>
                By continuing, I agree to the terms of use & privacy policy.
              </p>
            </div>
          </form>
          <ToastContainer />
        </div>
      </div>
    </div>
  );
}

export default SignUp;
