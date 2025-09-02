import React from "react";
import Footer from "../components/Footer";
import Herocontent from "../components/Herocontent";
import Navbar from "../components/Navbar";
import NewCollection from "../components/NewCollection";
import Subscribe from "../components/Subscribe";

function Shop() {
  return (
    <div>
      <Navbar />
      <Herocontent />
      <NewCollection />
      <Subscribe />
      <Footer />
    </div>
  );
}

export default Shop;
