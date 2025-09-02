import React from "react";
import { useSelector } from "react-redux";
import { basePath } from "../constants";

function PricingPage() {

const { sessionId, loading, error } = useSelector((state) => state.payment);

 
 
  return (
    <div className="pricing-container">
      <h2 className="pricing-heading">Order Summary</h2>

      {/* ✅ Payment Form Below Summary */}
      <div className="payment-section">
        <h3 className="payment-title">Payment Information</h3>
        <form className="payment-form">
          <div className="form-group">
            <label htmlFor="cardNumber">Card Number</label>
            <input
              type="text"
              id="cardNumber"
              placeholder="1234 5678 9012 3456"
              maxLength="19"
              className="input-field"
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="expiryDate">Expiry Date</label>
              <input
                type="text"
                id="expiryDate"
                placeholder="MM/YY"
                maxLength="5"
                className="input-field"
              />
            </div>
            <div className="form-group">
              <label htmlFor="cvv">CVV</label>
              <input
                type="text"
                id="cvv"
                placeholder="123"
                maxLength="4"
                className="input-field"
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="nameOnCard">Name on Card</label>
            <input
              type="text"
              id="nameOnCard"
              placeholder="Muhammad Usama"
              className="input-field"
            />
          </div>

          <button type="submit" className="pay-btn">
            Pay Now
          </button>
        </form>
      </div>
    </div>
  );
}

export default PricingPage;
