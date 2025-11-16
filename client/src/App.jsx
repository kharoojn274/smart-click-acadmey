import React from "react";
import Navbar from "../src/components/Navbar";
import { Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import { Toaster } from "react-hot-toast";
import Footer from "./components/Footer";

import Login from "./components/Login";
import { useAppContext } from "./context/AppContext";
import AllCourses from "./pages/AllCourses";
import CourseCategory from "./pages/CourseCategory";
import CourseDetails from "./pages/CourseDetails";
import Cart from "./pages/Cart";
import AddAddress from "./pages/AddAddress";

import MyCourses from "./pages/MyCourses";
import ContactUs from "./pages/ContactUs";

import SellerLogin from "./components/seller/SellerLogin";
import SellerLayout from "./pages/seller/SellerLayout";
import AddProduct from "./pages/seller/AddProduct";
import ProductList from "./pages/seller/ProductList";
import Orders from "./pages/seller/Orders";

const App = () => {
  const isSellerPath = useLocation().pathname.includes("admin");

  const { showUserLogin, isSeller } = useAppContext();
  return (
    <div>
      {isSellerPath ? null : <Navbar />}
      {showUserLogin ? <Login /> : null}

      <Toaster />
      <div className={`${isSellerPath} ? '':'px-6 md:px-16 lg:px-24 xl:px-32'`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<AllCourses />} />
          <Route path="/courses/:category/" element={<CourseCategory />} />
          <Route path="/courses/:category/:id" element={<CourseDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/add-address" element={<AddAddress />} />
          <Route path="/my-courses" element={<MyCourses />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route
            path="/admin"
            element={isSeller ? <SellerLayout /> : <SellerLogin />}
          >
            <Route index element={isSeller ? <AddProduct /> : null} />
            <Route path="product-list" element={<ProductList />} />
            <Route path="orders" element={<Orders />} />
          </Route>
        </Routes>
      </div>
      <Footer></Footer>
    </div>
  );
};

export default App;
