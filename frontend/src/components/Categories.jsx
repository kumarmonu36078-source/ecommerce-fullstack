import React, { useEffect, useState } from "react";
// import { useFatch } from "../hook/useFatch.js";

const Categories = ({categories}) => {
  // const{data:Categories,error,loading}= useFatch('http://localhost:7000/categories');

// if (loading) {
//   return <p>Loading...</p>;
// }

// if (error) {
//   return <p>{error}</p>;
// }


  // const [categories, setCategories] = useState([]);

  // useEffect(() => {
  //   const getAllCategories = async () => {
  //     try {
  //       const res = await fetch(
  //         "http://localhost:7000/categories"
  //       );

  //       const data = await res.json();

  //       console.log("Categories:", data.data);

  //       setCategories(data.data);
  //     } catch (error) {
  //       console.log("Category Error:", error);
  //     }
  //   };

  //   getAllCategories();
  // }, []);

  return (
    <div className="container-fluid pt-1">
      <h2 className="section-title position-relative text-uppercase mx-xl-5 mb-4">
        <span className="bg-secondary pr-3">
          Categories
        </span>
      </h2>

      <div className="row px-xl-5 pb-3">
        {categories?.data?. map((category) => (
          <div
            className="col-lg-3 col-md-4 col-sm-6 pb-1"
            key={category._id}
          >
            <a href="/shop" className="text-decoration-none">
              <div className="cat-item img-zoom d-flex align-items-center mb-4">

                <div
                  className="overflow-hidden"
                  style={{
                    width: "100px",
                    height: "100px",
                  }}
                >
                  <img
                    src={category.image.secure_url}
                    alt={category.title}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>

                <div className="flex-fill pl-3">
                  <h6>{category.title}</h6>
                </div>

              </div>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;