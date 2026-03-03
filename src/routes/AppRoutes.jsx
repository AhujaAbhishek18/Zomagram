import React from "react";
import Profile from "../Pages/food-partner/Profile";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import UserLogin from "../Pages/auth/UserLogin";
import UserRegister from "../Pages/auth/UserRegister";
import FoodPartnerLogin from "../Pages/auth/FoodPartnerLogin";
import FoodPartnerRegister from "../Pages/auth/FoodPartnerRegister";
import Home from "../Pages/general/Home";
import Saved from "../Pages/general/Saved";
import Liked from "../Pages/general/Liked";
import CreateFood from "../Pages/food-partner/CreateFood";
import Food from "../Pages/general/Food";
import Cart from "../Pages/general/Cart";

const AppRoutes = () => {
  return (
    <div>
      <Router>
        <Routes>
          <Route path="/user/login" element={<UserLogin />} />
          <Route path="/user/register" element={<UserRegister />} />
          <Route path="/food-partner/login" element={<FoodPartnerLogin />} />
          <Route
            path="/food-partner/register"
            element={<FoodPartnerRegister />}
          />
          <Route path="/" element={<Home />} />
          <Route path="/liked" element={<Liked />} />
          <Route path="/saved" element={<Saved />} />
          <Route path="/create-food" element={<CreateFood />}></Route>
          <Route path="/food-partner/:id" element={<Profile />} />
          <Route path="/food/:id" element={<Food />} />
          <Route path="/cart" element={<Cart />} />
          
        </Routes>
      </Router>
    </div>
  );
};

export default AppRoutes;
