import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartProvider";
// import detailPage from "../pages/DetailPage";
// import "./Navbar.css";

function Navbar({ categories }) {
  const { cart } = useCart();

  const [showMenu, setShowMenu] = useState(false);

  const handleToggle = () => {
    setShowMenu(!showMenu);
  };

  // Safe Cart Array
  const cartItems = Array.isArray(cart) ? cart : [];

  // Unique Cart Products
  const totalItems = cartItems.length;
  
  return (
    <div className="container-fluid bg-dark mb-30">
      <div className="row px-xl-5">
        <div className="col-lg-3 d-none d-lg-block">
          <a
            className="btn d-flex align-items-center justify-content-between bg-primary w-100"
            data-toggle="collapse"
            href="#navbar-vertical"
            style={{ height: "65px", padding: "0 30px" }}
          >
            <h6 className="text-dark m-0">
              <i className="fa fa-bars mr-2"></i>Categories
            </h6>

            <i className="fa fa-angle-down text-dark"></i>
          </a>

          <nav
            className="collapse position-absolute navbar navbar-vertical navbar-light align-items-start p-0 bg-light"
            id="navbar-vertical"
            style={{ width: "calc(100% - 30px)", zIndex: 999 }}
          >
            <div className="navbar-nav w-100">
              {categories?.data?.map((category) => (
                <Link
                  key={category._id}
                  to={`/category/${category.slug}`}
                  className="nav-item nav-link"
                >
                  {category.title}
                </Link>
              ))}
            </div>
          </nav>
        </div>

        <div className="col-lg-9">
          <nav className="navbar navbar-expand-lg bg-dark navbar-dark py-3 py-lg-0 px-0">
            <Link to="/" className="text-decoration-none d-block d-lg-none">
              <span className="h1 text-uppercase text-dark bg-light px-2">
                Multi
              </span>

              <span className="h1 text-uppercase text-light bg-primary px-2 ml-n1">
                Shop
              </span>
            </Link>

            <button
              type="button"
              className="navbar-toggler"
              onClick={handleToggle}
            >
              <span className="navbar-toggler-icon"></span>
            </button>

            <div
              className={`collapse navbar-collapse justify-content-between ${
                showMenu ? "show" : ""
              }`}
              id="navbarCollapse"
            >
              <div className="navbar-nav mr-auto py-0">
                <Link to="/" className="nav-item nav-link">
                  Home
                </Link>
                 {/* <Link to="/product/:slug" className="nav-item nav-link active">
                  Show Details
                </Link> */}

                <Link to="/shop" className="nav-item nav-link">
                  Shop
                </Link>

                <Link to="/about" className="nav-item nav-link">
                  About
                </Link>

                <Link to="/contact" className="nav-item nav-link">
                  Contact
                </Link>
              </div>

              <div className="navbar-nav ml-auto py-0 d-none d-lg-block">
                {/* Wishlist */}
                <Link to="/wishlist" className="btn px-0">
                  <i className="fas fa-heart text-primary"></i>

                  <span
                    className="badge text-secondary border border-secondary rounded-circle"
                    style={{ paddingBottom: "2px" }}
                  >
                    0
                  </span>
                </Link>

                {/* Cart */}
                <Link to="/cart" className="btn px-0 ml-3">
                  <i className="fas fa-shopping-cart text-primary"></i>

                  <span className="badge text-secondary border border-secondary rounded-circle">
                    {totalItems}
                  </span>
                </Link>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
