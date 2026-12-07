import React from "react";
import { Link, useNavigate } from "react-router-dom";
// import { useContext } from "react";
// import { AuthContext } from "../context/AuthProvider";
import { useAuth } from "../context/AuthProvider";
import { useState } from "react";

function TopBar() {
  const { user, error, loading, logout } = useAuth();
  const navigate = useNavigate();
  // console.log("hiii ok", user);
  const [searchTerm, setSearchTerm] = useState("");

  const handleSearchChange = (value) => {
    setSearchTerm(value);

    // console.log("Typing Search:", value);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();

    if (!searchTerm.trim()) {
      // console.log("Please enter a search term");
      return;
    }
    navigate(`/shop?searchTerm=${searchTerm}`);

    // console.log("Search Button Clicked!");
    console.log("Final Search Result:", searchTerm);
  };

  return (
    <div className="container-fluid">
      <div className="row bg-secondary py-1 px-xl-5">
        <div className="col-lg-6 d-none d-lg-block">
          <div className="d-inline-flex align-items-center h-100">
            <Link className="text-body text-decoration-none me-3" to="/about">
              About
            </Link>

            <a className="text-body text-decoration-none me-3" href="#">
              Contact
            </a>

            <a className="text-body text-decoration-none me-3" href="#">
              Help
            </a>

            <a className="text-body text-decoration-none me-3" href="#">
              FAQs
            </a>
          </div>
        </div>

        <div className="col-lg-6 text-center text-lg-end">
          <div className="d-inline-flex align-items-center">
            {/* Account Dropdown */}
            <div className="btn-group">
              {user ? (
                <>
                  <button
                    type="button"
                    className="btn btn-sm btn-light dropdown-toggle"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    {loading ? "Loading..." : user?.fullName}
                  </button>
                  <div className="dropdown-menu dropdown-menu-end">
                    <Link
                      to={"/deshboard"}
                      className="dropdown-item"
                      type="button"
                    >
                      Deshboard
                    </Link>

                    <button onClick={logout} className="dropdown-item">
                      Logout
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn btn-sm btn-light dropdown-toggle"
                    data-bs-toggle="dropdown"
                    aria-expanded="false"
                  >
                    My Account
                  </button>

                  <div className="dropdown-menu dropdown-menu-end">
                    <Link to="/Signin" className="dropdown-item">
                      SignIn
                    </Link>

                    <Link to="/Signup" className="dropdown-item">
                      SignUp
                    </Link>
                  </div>
                </>
              )}

              {/* <button type="button"className="btn btn-sm btn-light dropdown-toggle"data-bs-toggle="dropdown"aria-expanded="false" >
                My Account
              </button>

              <div className="dropdown-menu dropdown-menu-end">

                <Link to="/Signin" className="dropdown-item">
                  SignIn
                </Link>

                <Link to="/Signup"className="dropdown-item">
                  SignUp
                </Link>

              </div> */}
            </div>

            {/* Currency Dropdown */}
            <div className="btn-group mx-2">
              <button
                type="button"
                className="btn btn-sm btn-light dropdown-toggle"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                USD
              </button>

              <div className="dropdown-menu dropdown-menu-end">
                <button className="dropdown-item" type="button">
                  EUR
                </button>

                <button className="dropdown-item" type="button">
                  GBP
                </button>

                <button className="dropdown-item" type="button">
                  CAD
                </button>
              </div>
            </div>

            {/* Language Dropdown */}
            <div className="btn-group">
              <button
                type="button"
                className="btn btn-sm btn-light dropdown-toggle"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                EN
              </button>

              <div className="dropdown-menu dropdown-menu-end">
                <button className="dropdown-item" type="button">
                  FR
                </button>

                <button className="dropdown-item" type="button">
                  AR
                </button>

                <button className="dropdown-item" type="button">
                  RU
                </button>
              </div>
            </div>
          </div>

          {/* Mobile Cart */}
          <div className="d-inline-flex align-items-center d-block d-lg-none">
            <a href="#" className="btn px-0 ms-2">
              <i className="fas fa-heart text-dark"></i>

              <span
                className="badge text-dark border border-dark rounded-circle"
                style={{ paddingBottom: "2px" }}
              >
                0
              </span>
            </a>

            <Link to="/cardpage" className="btn px-0 ms-2">
              <i className="fas fa-shopping-cart text-dark"></i>

              <span
                className="badge text-dark border border-dark rounded-circle"
                style={{ paddingBottom: "2px" }}
              >
                0
              </span>
            </Link>
          </div>
        </div>
      </div>

      {/* Logo + Search */}

      <div className="row align-items-center bg-light py-3 px-xl-5 d-none d-lg-flex">
        <div className="col-lg-4">
          <Link to="/" className="text-decoration-none">
            <span className="h1 text-uppercase text-primary bg-dark px-2">
              Multi
            </span>

            <span className="h1 text-uppercase text-dark bg-primary px-2 ms-1">
              Shop
            </span>
          </Link>
        </div>

        <div className="col-lg-4 col-6 text-start">
          <form onSubmit={handleSearchSubmit}>
            <div className="input-group">
              <input
                type="text"
                className="form-control"
                placeholder="Search for products"
                value={searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
              />

              <button
                className="input-group-text bg-transparent text-primary"
                type="submit"
              >
                <i className="fa fa-search"></i>
              </button>
            </div>
          </form>
        </div>

        <div className="col-lg-4 col-6 text-end">
          <p className="m-0">Customer Service</p>

          <h5 className="m-0">+012 345 6789</h5>
        </div>
      </div>
    </div>
  );
}

export default TopBar;
