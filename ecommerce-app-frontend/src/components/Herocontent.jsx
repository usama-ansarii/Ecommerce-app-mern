import React from "react";
import hero from "../assets/images/hero_image.png";
function Herocontent() {
  return (
    <div className="hero">
      <div className="container">
        <div className="main-hero">
          <div className="row">
            <div className="col-lg-6 col-md-12">
              <div className="hero-text">
                <h4>NEW ARRIVALS ONLY</h4>
                <h1>
                  new 👋 <br /> collections <br />
                  for everyone
                </h1>
                <button>Latest Collection</button>
              </div>
            </div>
            <div className="col-lg-6 col-md-12">
              <div className="hero-img">
                <img src={hero} alt="" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Herocontent;
