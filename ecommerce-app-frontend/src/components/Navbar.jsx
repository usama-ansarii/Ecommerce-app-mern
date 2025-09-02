import React, { useState } from "react";
import Badge from "@mui/material/Badge";
import { styled } from "@mui/material/styles";
import IconButton from "@mui/material/IconButton";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import logo from "../assets/images/logo.png";
import { Link, useNavigate } from "react-router-dom";
import { IoReorderThreeOutline } from "react-icons/io5";
import { useDispatch } from "react-redux";
import { Logout } from "@mui/icons-material";
import { userLogoutAsyncThunk } from "../store/slices/authSlice";


const StyledBadge = styled(Badge)(({ theme }) => ({
  "& .MuiBadge-badge": {
    right: -3,
    top: 13,
    border: `2px solid ${theme.palette.background.paper}`,
    padding: "0 4px",
  },
}));




function Navbar() {
  const [loggedIn, setLoggedIn] = useState(true);

  const dispatch = useDispatch()
  const navigate = useNavigate()
  
  const handleLogout = () => {
    console.log('logged out')
    dispatch(userLogoutAsyncThunk({navigate}));
  };

  return (
    <div className="nav-bar">
      <nav className="navbar navbar-expand-lg ">
        <div className="container">
          <div className="right">
            <a className="navbar-brand" href="#">
              <img src={logo} alt="Ecommerce" />
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarSupportedContent"
              aria-controls="navbarSupportedContent"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon">
              <IoReorderThreeOutline />

              </span>
            </button>
          </div>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav mb-2 mb-lg-0">
              <li className="nav-item">
                <Link to="/homePage" className="nav-link">
                  Shop
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/men-collection" className="nav-link">
                  Men
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/women-collection" className="nav-link">
                  Women
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/kids-collection" className="nav-link">
                  Kids
                </Link>
              </li>
            </ul>
          <div className="nav-right">
             
              <button className="btn login-btn" type="submit" onClick={()=>handleLogout()}>
                Logout
              </button>

            <IconButton aria-label="cart" style={{padding:"5px 10px"}}>
              <Link to="/cartitem">
                <StyledBadge badgeContent={4} color="secondary" >
                  <ShoppingCartIcon />
                </StyledBadge>
              </Link>
            </IconButton>
          </div>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
