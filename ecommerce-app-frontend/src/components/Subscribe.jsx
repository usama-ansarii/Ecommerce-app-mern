import React from "react";

function Subscribe() {
  return (
    <div className="subscribe">
      <div className="container">
        <div className="text-sub">
          <h1>Get Exclusive Offers On Your Email</h1>
          <p>Subscribe to our newsletter and stay updated</p>
          <div className="email">
            <input type="email" placeholder="Your email id" />
            <button className="btn">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Subscribe;
