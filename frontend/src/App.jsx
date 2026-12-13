import "./App.css";
import Home from "./pages/Home";
import About from "./pages/About";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import CardPage from "./pages/CardPage";
import RongPage from "./pages/RongPage";
import { createContext, useState, useEffect } from "react";
import TopBar from "./components/TopBar";
import Footer from "./components/Footer";
import { useFatch } from "./hook/useFatch";
import Signup from "./pages/SignUp";
import Signin from "./pages/SignIn";
import AuthProvider from "./context/AuthProvider";
import Deshboard from "./pages/Deshboard";
import Protekted from "./pages/Protekted";
import CartProvider from "./context/CartProvider";
import CartPage from "./pages/CartPage";
import Checkout from "./pages/Cheakout";
import DetailPage from "./pages/DetailPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Shop from "./pages/Shop";
import { apiUrl } from "./api.js";

export const CartContext = createContext();

export default function App() {
  const [Cart, setCart] = useState([]);

  useEffect(() => {
    const cartFromStorage = JSON.parse(localStorage.getItem("cart"));
    setCart(cartFromStorage || []);
  }, []);

  const { data: categories, error, loading } = useFatch(apiUrl("/categories"));

  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(Cart));
  }, [Cart]);

  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <TopBar />

          <Navbar categories={categories} />

          <Routes>
            <Route path="/" element={<Home categories={categories} />} />
            <Route path="/detailPage" element={<DetailPage />} />
            <Route path="/about" element={<About />} />
            <Route path="/product/:slug" element={<DetailPage />} />
            <Route path="/shop" element={<Shop categories={categories} />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/Signup" element={<Signup />} />
            <Route path="/Signin" element={<Signin />} />
            <Route path="/cardpage" element={<CardPage />} />
            <Route
              path="/deshboard"
              element={
                <Protekted>
                  <Deshboard />
                </Protekted>
              }
            />
            <Route
              path="/cheakout"
              element={
                <Protekted>
                  <Checkout />
                </Protekted>
              }
            />
            <Route path="/*" element={<RongPage />} />
          </Routes>

          <Footer />
        </BrowserRouter>
      </CartProvider>
      <ToastContainer />
    </AuthProvider>
  );
}