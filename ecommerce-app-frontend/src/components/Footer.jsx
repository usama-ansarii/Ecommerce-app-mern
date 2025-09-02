import React from "react";
import logo from "../assets/images/logo.png";
import { FaSquareInstagram } from "react-icons/fa6";
import { IoLogoWhatsapp } from "react-icons/io";
function Footer() {
  return (
    <div className="footer">
      <div className="container">
        <div className="main-footer">
          <img src={logo} alt="Logo" />
          <ul>
            <li>
              <a href="#">Company</a>
            </li>
            <li>
              <a href="#">Products</a>
            </li>
            <li>
              <a href="#">Offices</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <a href="#">Contact</a>
            </li>
          </ul>
          <div className="contact">
          <a href="https://www.instagram.com/">
            <FaSquareInstagram fontSize={25}/>
          </a>
          <a href="https://www.whatsapp.com/">
          <IoLogoWhatsapp fontSize={25}/>
          </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
