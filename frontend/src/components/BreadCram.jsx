import React from "react";
import { Link } from "react-router";


function BreadCram() {
  return (
    <>
      {/* Breadcrumb Start */}
      <div className="container-fluid px-4">
        <div className="row px-xl-5">
          <div className="col-12">
            <nav className="breadcrumb bg-light mb-30 " style={{padding:"10px"}}>
              
              <Link className="breadcrumb-item text-dark no-underline" to="/" style={{textDecoration:"none"}}>
                Home
              </Link>

              <Link className="breadcrumb-item text-dark no-underline" to="/shop" style={{textDecoration:"none"}}>
                Shop
              </Link>

              <span className="breadcrumb-item active">
                Shop Detail
              </span>

            </nav>
          </div>
        </div>
      </div>
      {/* Breadcrumb End */}
    </>
  );
}

export default BreadCram;