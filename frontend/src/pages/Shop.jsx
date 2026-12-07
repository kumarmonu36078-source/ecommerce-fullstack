
import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import FilterSection from "../components/FilterSection";
import BreadCram from "../components/BreadCram";
import ProductGrid from "../components/ProductGrid";

function Shop() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchParams] = useSearchParams();

  // Get Search Term From Navbar
  const searchTerm = searchParams.get("searchTerm") || "";

  // Fetch Products From Backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("http://localhost:7000/products", {
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        // Handle different API response formats
        const productList = Array.isArray(data)
          ? data
          : data.products || data.data?.products || data.data || [];

        if (!Array.isArray(productList)) {
          throw new Error("Invalid products API response");
        }

        setProducts(productList);

      } catch (err) {
        console.error("Products Fetch Error:", err);
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Search Products
  const filteredProducts = useMemo(() => {
    return products.filter((product) =>
      product.title
        ?.toLowerCase()
        .includes(searchTerm.trim().toLowerCase())
    );
  }, [products, searchTerm]);

  return (
    <div className="container-fluid">
      <div className="row px-xl-5">

        <BreadCram />

        <FilterSection />

        <div className="col-lg-9 col-md-12">

          <div className="d-flex justify-content-between mb-3">
            <h5>
              {searchTerm
                ? `Search Results: ${searchTerm}`
                : "Our Products"}
            </h5>

            {!loading && !error && (
              <span>{filteredProducts.length} Products Found</span>
            )}
          </div>

          {loading ? (
            <div className="text-center py-5">
              <h5>Loading Products...</h5>
            </div>
          ) : error ? (
            <div className="alert alert-danger">
              {error}
            </div>
          ) : filteredProducts.length > 0 ? (
            <ProductGrid products={filteredProducts} />
          ) : (
            <div className="text-center py-5">
              <h4>No Products Found!</h4>
              <p className="text-muted">
                Sorry, we couldn't find any products matching
                "{searchTerm}".
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

export default Shop;
