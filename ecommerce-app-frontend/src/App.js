import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import "./App.css";

import "./Global.scss";
import "./Responsive.scss";
import MenCollection from "./pages/MenCollection";
import WomenCollection from "./pages/WomenCollection";
import KidsCollection from "./pages/KidsCollection";
import Shop from "./pages/Shop";
import Login from "./pages/Login";
import AddtoCart from "./pages/AddtoCart";
import SignUp from "./pages/SingUp";
import CartItem from "./pages/CartItem";
import AdminPortal from "./pages/AdminPortal";
import { BrowserRouter} from "react-router-dom";
import ResetPassword from "./pages/ResetPassword";
import NewResetPassword from "./pages/NewResetPassword";
import PricingPage from "./pages/Pricingpage";
import Success from "./pages/Success";
import Cancel from "./pages/Cancel";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/signUp" element={<SignUp />} />
          <Route path="/" element={<Login />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/newresetPassword" element={<NewResetPassword />} />
          <Route path="/homePage" element={<Shop />} />
          <Route path="/men-collection" element={<MenCollection />} />
          <Route path="/women-collection" element={<WomenCollection />} />
          <Route path="/kids-collection" element={<KidsCollection />} />
          <Route path="/addtocart" element={<AddtoCart />} />
          <Route path="/cartitem" element={<CartItem />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route  path = "/success"  element = {<Success />} />
          <Route  path = "/cancel"  element = {<Cancel />} />
          <Route path="/admin" element={<AdminPortal />} />

        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
