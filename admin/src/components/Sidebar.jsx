import React from "react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="sidebar pe-4 pb-3">
      <nav className="navbar bg-secondary navbar-dark">
        <Link to="/" className="navbar-brand mx-4 mb-3">
          <h3 className="text-primary">
            <i className="fa fa-user-edit me-2"></i>MultiShope
          </h3>
        </Link>
        <div className="d-flex align-items-center ms-4 mb-4">
          <div className="position-relative">
            <img
              className="rounded-circle"
              src="assets/img/user.jpg"
              alt=""
              style={{ width: "40px", height: "40px" }}
            />
            <div className="bg-success rounded-circle border border-2 border-white position-absolute end-0 bottom-0 p-1"></div>
          </div>
          <div className="ms-3">
            <h6 className="mb-0">Jhon Doe</h6>
            <span>Admin</span>
          </div>
        </div>
        <div className="navbar-nav w-100">
          <Link to="/" className="nav-item nav-link active">
            <i className="fa fa-tachometer-alt me-2"></i>Dashboard
          </Link>
          <div className="nav-item dropdown">
            <a
              href="#"
              className="nav-link dropdown-toggle"
              data-bs-toggle="dropdown"
            >
              <i className="fa fa-laptop me-2"></i>AddProducts&Categories
            </a>
            <div className="dropdown-menu bg-transparent border-0">
              <Link to="/add-category" className="dropdown-item">
                Add Category
              </Link>
              <Link to="/add-product" className="dropdown-item">
                Add Product
              </Link>
               <Link to="/add-offer" className="dropdown-item">
                Add Offer
              </Link>
            </div>
          </div>

          {/* //manage products and categories */}
           <div className="nav-item dropdown">
            <a
              href="#"
              className="nav-link dropdown-toggle"
              data-bs-toggle="dropdown"
            >
              <i className="fa fa-laptop me-2"></i>Manage Product
            </a>
            <div className="dropdown-menu bg-transparent border-0">
              <Link to="/manage-category" className="dropdown-item">
                 ManageCategory
              </Link>
              <Link to="/manage-product" className="dropdown-item">
                Manage Product
              </Link>
               <Link to="/manage-offer" className="dropdown-item">
                Manage Offer
              </Link>
            </div>
          </div>

          <a href="widget.html" className="nav-item nav-link">
            <i className="fa fa-th me-2"></i>Widgets
          </a>
          <a href="form.html" className="nav-item nav-link">
            <i className="fa fa-keyboard me-2"></i>Forms
          </a>
          <a href="table.html" className="nav-item nav-link">
            <i className="fa fa-table me-2"></i>Tables
          </a>
          <a href="chart.html" className="nav-item nav-link">
            <i className="fa fa-chart-bar me-2"></i>Charts
          </a>
          <div className="nav-item dropdown">
            <a
              href="#"
              className="nav-link dropdown-toggle"
              data-bs-toggle="dropdown"
            >
              <i className="far fa-file-alt me-2"></i>Pages
            </a>
            <div className="dropdown-menu bg-transparent border-0">
              <a href="signin.html" className="dropdown-item">
                Sign In
              </a>
              <a href="signup.html" className="dropdown-item">
                Sign Up
              </a>
              <a href="404.html" className="dropdown-item">
                404 Error
              </a>
              <a href="blank.html" className="dropdown-item">
                Blank Page
              </a>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Sidebar;
