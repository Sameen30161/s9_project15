import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const [products, setProducts] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  const handleLogout = () => {
    navigate("/");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #d8f3dc, #b7e4c7)"
      }}
    >
      {/* 🌿 HEADER */}
      <div
        className="d-flex justify-content-between align-items-center px-4 py-3"
        style={{ backgroundColor: "#52b788" }}
      >
        <h2 className="text-white fw-bold m-0">
          Admin Product Dashboard 🌿
        </h2>
        <button
          className="btn fw-semibold"
          style={{
            backgroundColor: "#e9fce9",
            color: "#1b4332",
            border: "none"
          }}
          onClick={handleLogout}
        >
          Logout
        </button>
      </div>

      {/* 🌿 PRODUCT SECTION */}
      <div className="container mt-5">
        <div className="row">
          {products.map((product) => (
            <div className="col-md-4 mb-4" key={product.id}>
              <div
                className="card h-100 shadow-lg border-0 rounded-4"
                style={{ backgroundColor: "#f1fff3" }}
              >
                <img
                  src={product.image}
                  className="card-img-top p-4"
                  style={{ height: "200px", objectFit: "contain" }}
                  alt={product.title}
                />
                <div className="card-body">
                  <h6 className="fw-semibold">{product.title}</h6>
                  <p
                    className="fw-bold"
                    style={{ color: "#2d6a4f" }}
                  >
                    ₹ {product.price}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;