import React, { useEffect, useState } from "react";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:7000"
).replace(/\/+$/, "");

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [editProduct, setEditProduct] = useState(null);

  // GET ALL PRODUCTS
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${API_URL}/products`, {
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error("Products fetch nahi ho paye");
      }

      const result = await response.json();

      setProducts(Array.isArray(result) ? result : result.products || []);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // PRODUCT IMAGE
  const getImage = (product) => {
    const image = Array.isArray(product.mainImage)
      ? product.mainImage[0]
      : product.mainImage;

    if (!image) return "";

    const imagePath =
      typeof image === "string"
        ? image
        : image.url || image.path || image.filename;

    if (!imagePath) return "";

    if (imagePath.startsWith("http")) return imagePath;

    return `${API_URL}/${imagePath.replace(/\\/g, "/").replace(/^\/+/, "")}`;
  };

  // DELETE PRODUCT
  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${API_URL}/products/delete/${id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Product delete failed");
      }

      alert("Product deleted successfully");

      setProducts((prev) =>
        prev.filter((product) => product._id !== id)
      );
    } catch (error) {
      alert(error.message);
    }
  };

  // EDIT PRODUCT
  const handleEditChange = (e) => {
    const { name, value } = e.target;

    setEditProduct((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // UPDATE PRODUCT
  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${API_URL}/products/update/${editProduct._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({
            title: editProduct.title,
            price: Number(editProduct.price),
            salePrice: Number(editProduct.salePrice),
            stock: Number(editProduct.stock),
          }),
        }
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Product update failed");
      }

      alert("Product updated successfully");

      setEditProduct(null);
      fetchProducts();
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <div className="container-fluid p-4">

      {/* HEADER */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h3 className="fw-bold">Manage Products</h3>

          <p className="text-muted mb-0">
            Total Products: {products.length}
          </p>
        </div>

        <button
          className="btn btn-primary"
          onClick={fetchProducts}
          disabled={loading}
        >
          Refresh Products
        </button>
      </div>

      {/* ERROR */}
      {error && (
        <div className="alert alert-danger">
          {error}
        </div>
      )}

      {/* LOADING */}
      {loading ? (
        <p>Loading products...</p>
      ) : products.length === 0 ? (
        <div className="alert alert-info">
          No products found in database.
        </div>
      ) : (

        /* PRODUCT TABLE */
        <div className="table-responsive">
          <table className="table table-bordered table-hover align-middle">

            <thead className="table-dark">
              <tr>
                <th>Image</th>
                <th>Product Name</th>
                <th>Category</th>
                <th>Price</th>
                <th>Sale Price</th>
                <th>Stock</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product._id}>

                  <td>
                    {getImage(product) ? (
                      <img
                        src={getImage(product)}
                        alt={product.title}
                        width="60"
                        height="60"
                        style={{ objectFit: "cover" }}
                      />
                    ) : (
                      "No Image"
                    )}
                  </td>

                  <td>{product.title}</td>

                  <td>
                    {product.category?.name ||
                      product.category ||
                      "-"}
                  </td>

                  <td>₹{product.price}</td>

                  <td>₹{product.salePrice || product.price}</td>

                  <td>{product.stock ?? 0}</td>

                  <td>
                    <button
                      className="btn btn-sm btn-warning me-2"
                      onClick={() =>
                        setEditProduct({
                          ...product,
                          price: product.price ?? 0,
                          salePrice: product.salePrice ?? 0,
                          stock: product.stock ?? 0,
                        })
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-sm btn-danger"
                      onClick={() => handleDelete(product._id)}
                    >
                      Delete
                    </button>
                  </td>

                </tr>
              ))}
            </tbody>

          </table>
        </div>
      )}

      {/* EDIT MODAL */}
      {editProduct && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
          style={{
            background: "rgba(0,0,0,0.5)",
            zIndex: 9999,
          }}
        >
          <div className="bg-white p-4 rounded shadow" style={{ width: "450px", maxWidth: "95%" }}>

            <h4 className="mb-3">Edit Product</h4>

            <form onSubmit={handleUpdate}>

              <div className="mb-3">
                <label className="form-label">Product Name</label>
                <input
                  type="text"
                  name="title"
                  className="form-control"
                  value={editProduct.title || ""}
                  onChange={handleEditChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Price</label>
                <input
                  type="number"
                  name="price"
                  className="form-control"
                  value={editProduct.price}
                  onChange={handleEditChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Sale Price</label>
                <input
                  type="number"
                  name="salePrice"
                  className="form-control"
                  value={editProduct.salePrice}
                  onChange={handleEditChange}
                  required
                />
              </div>

              <div className="mb-3">
                <label className="form-label">Stock</label>
                <input
                  type="number"
                  name="stock"
                  className="form-control"
                  value={editProduct.stock}
                  onChange={handleEditChange}
                  required
                />
              </div>

              <div className="d-flex gap-2">
                <button type="submit" className="btn btn-success">
                  Update Product
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setEditProduct(null)}
                >
                  Cancel
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};

export default ManageProducts;