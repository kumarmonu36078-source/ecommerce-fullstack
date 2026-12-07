import React, { useState,useEffect } from "react";

// const products = [
//   { id: 1, img: "/assets/css/img/product-1.jpg", rating: 5 },
//   { id: 2, img: "/assets/css/img/product-2.jpg", rating: 4.5 },
//   { id: 3, img: "/assets/css/img/product-3.jpg", rating: 3.5 },
//   { id: 4, img: "/assets/css/img/product-4.jpg", rating: 3 },
//   { id: 5, img: "/assets/css/img/product-5.jpg", rating: 5 },
//   { id: 6, img: "/assets/css/img/product-6.jpg", rating: 4.5 },
//   { id: 7, img: "/assets/css/img/product-7.jpg", rating: 3.5 },
//   { id: 8, img: "/assets/css/img/product-8.jpg", rating: 3 },
// ];

const renderStars = (rating) => {
    const stars = [];

    for (let i = 1; i <= 5; i++) {
      if (rating >= i) {
        stars.push(
          <small key={i} className="fa fa-star text-primary mr-1"></small>
        );
      } else if (rating >= i - 0.5) {
        stars.push(
          <small
            key={i}
            className="fa fa-star-half-alt text-primary mr-1"
          ></small>
        );
      } else {
        stars.push(
          <small key={i} className="far fa-star text-primary mr-1"></small>
        );
      }
    }

    return stars;
  };

const FeaturedProducts = () => {
  const[featuredProduct, setFeatureProduct] = useState([]);
  useState(()=>{
    const getAllProducts = async()=>{
      const res = await fetch("http://localhost:7000/products")
      const data = await res.json();
      setFeatureProduct(data);


    }
    getAllProducts();
    


  })
  

  return (
    <div className="container-fluid pt-5 pb-3">
      <h2 className="section-title position-relative text-uppercase mx-xl-5 mb-4">
        <span className="bg-secondary pr-3">Featured Products</span>
      </h2>

      <div className="row px-xl-5">
        {featuredProduct.map((product) => (
          <div
            className="col-lg-3 col-md-4 col-sm-6 pb-1"
            key={product._id}
          >
            <div className="product-item bg-light mb-4">
              <div className="product-img position-relative overflow-hidden">
                <img
                  className="img-fluid w-100"
                  src={`${product.mainImage}`}
                  alt={product.title}
                />

                <div className="product-action">
                  <a className="btn btn-outline-dark btn-square" href="#">
                    <i className="fa fa-shopping-cart"></i>
                  </a>

                  <a className="btn btn-outline-dark btn-square" href="#">
                    <i className="far fa-heart"></i>
                  </a>

                  <a className="btn btn-outline-dark btn-square" href="#">
                    <i className="fa fa-sync-alt"></i>
                  </a>

                  <a className="btn btn-outline-dark btn-square" href="#">
                    <i className="fa fa-search"></i>
                  </a>
                </div>
              </div>

              <div className="text-center py-4">
                <a
                  className="h6 text-decoration-none text-truncate"
                  href="#"
                >
                  Product Name Goes Here
                </a>

                <div className="d-flex align-items-center justify-content-center mt-2">
                  <h5>$123.00</h5>
                  <h6 className="text-muted ml-2">
                    <del>$123.00</del>
                  </h6>
                </div>

                <div className="d-flex align-items-center justify-content-center mb-1">
                  {renderStars(product.rating)}
                  <small>(99)</small>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedProducts;