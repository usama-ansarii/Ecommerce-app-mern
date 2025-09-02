import React from "react";
import Navbar from "../components/Navbar";
import womenBanner from "../assets/images/banner_women.png";
import dropdownBtn from "../assets/images/dropdown_icon.png";
import product1 from '../assets/images/product_1.png'
import product2 from '../assets/images/product_2.png'
import product3 from '../assets/images/product_3.png'
import product4 from '../assets/images/product_4.png'
import product5 from '../assets/images/product_5.png'
import product6 from '../assets/images/product_6.png'
import product7 from '../assets/images/product_7.png'
import product8 from '../assets/images/product_8.png'
import product9 from '../assets/images/product_9.png'
import product10 from '../assets/images/product_10.png'
import product11 from '../assets/images/product_11.png'
import product12 from '../assets/images/product_12.png'
import Footer from "../components/Footer";
function WomenCollection() {
  return (
    <div className="men-collection">
      <Navbar />
      <div className="container">
        <img src={womenBanner} alt="" className="men-banner" />

        <div className="sort-by">
          <p>
            <span className="men-span">Showing 1 - 12 </span> out of 54 Products
          </p>
          <button className="sort-by-btn">
            Sort By <img src={dropdownBtn} alt="" className="dropdown-icon" />
          </button>
        </div>
        <div className="cards ">
          <div className="row">
            <div className="col-lg-3 col-md-6">
              <div className="card">
                <img src={product1} class="card-img-top" alt="..." />
                <div className="card-body">
                  <p className="card-text">
                    Boys orange Color bloked Hooded Sweatshirt
                  </p>
                  <span className="dis-heading">$77</span>
                  <span className="discount">$120</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card">
                <img src={product2} class="card-img-top" alt="..." />
                <div className="card-body">
                  <p className="card-text">
                    Boys orange Color bloked Hooded Sweatshirt
                  </p>
                  <span className="dis-heading">$77</span>
                  <span className="discount">$120</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card">
                <img src={product3} class="card-img-top" alt="..." />
                <div className="card-body">
                  <p className="card-text">
                    Boys orange Color bloked Hooded Sweatshirt
                  </p>
                  <span className="dis-heading">$77</span>
                  <span className="discount">$120</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card">
                <img src={product4} class="card-img-top" alt="..." />
                <div className="card-body">
                  <p className="card-text">
                    Boys orange Color bloked Hooded Sweatshirt
                  </p>
                  <span className="dis-heading">$77</span>
                  <span className="discount">$120</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card">
                <img src={product5} class="card-img-top" alt="..." />
                <div className="card-body">
                  <p className="card-text">
                    Boys orange Color bloked Hooded Sweatshirt
                  </p>
                  <span className="dis-heading">$77</span>
                  <span className="discount">$120</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card">
                <img src={product6} class="card-img-top" alt="..." />
                <div className="card-body">
                  <p className="card-text">
                    Boys orange Color bloked Hooded Sweatshirt
                  </p>
                  <span className="dis-heading">$77</span>
                  <span className="discount">$120</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card">
                <img src={product7} class="card-img-top" alt="..." />
                <div className="card-body">
                  <p className="card-text">
                    Boys orange Color bloked Hooded Sweatshirt
                  </p>
                  <span className="dis-heading">$77</span>
                  <span className="discount">$120</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card">
                <img src={product8} class="card-img-top" alt="..." />
                <div class="card-body">
                  <p className="card-text">
                    Boys orange Color bloked Hooded Sweatshirt
                  </p>
                  <span className="dis-heading">$77</span>
                  <span className="discount">$120</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card">
                <img src={product9} class="card-img-top" alt="..." />
                <div class="card-body">
                  <p className="card-text">
                    Boys orange Color bloked Hooded Sweatshirt
                  </p>
                  <span className="dis-heading">$77</span>
                  <span className="discount">$120</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card">
                <img src={product10} class="card-img-top" alt="..." />
                <div class="card-body">
                  <p className="card-text">
                    Boys orange Color bloked Hooded Sweatshirt
                  </p>
                  <span className="dis-heading">$77</span>
                  <span className="discount">$120</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card">
                <img src={product11} class="card-img-top" alt="..." />
                <div class="card-body">
                  <p className="card-text">
                    Boys orange Color bloked Hooded Sweatshirt
                  </p>
                  <span className="dis-heading">$77</span>
                  <span className="discount">$120</span>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-md-6">
              <div className="card">
                <img src={product12} class="card-img-top" alt="..." />
                <div class="card-body">
                  <p className="card-text">
                    Boys orange Color bloked Hooded Sweatshirt
                  </p>
                  <span className="dis-heading">$77</span>
                  <span className="discount">$120</span>
                </div>
              </div>
            </div>
          </div>

          <button className="explore-btn">Explore More</button>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default WomenCollection;
