import React, { useRef, useState } from "react";

import ProductList from "./Admin/ProductList";
import AddProducts from "./Admin/AddProducts";


const AdminPortal = () => {
  const [tabs, setTabs] = useState("add");
 


  return (
    <div className="admin-portal">
      {/* Navbar */}
      <nav className="admin-navbar">
        <div className="logo">Admin Portal</div>
        <div className="admin-pic">
          <img
            src="https://via.placeholder.com/40"
            alt="Admin"
            className="admin-avatar"
          />
        </div>
      </nav>

      {/* Body */}
      <div className="portal-body">
        {/* Sidebar */}
        <aside className="sidebar">
          <ul>
            <li onClick={() => setTabs("add")}>Add Product</li>
            <li onClick={() => setTabs("list")}>Product List</li>
          </ul>
        </aside>

        {/* Main Content */}
        {tabs === "add" ? <AddProducts /> : <ProductList />}
      </div>
    </div>
  );
};

export default AdminPortal;
