import React, { useState, useEffect } from "react";
import MyLayout from "./MyLayout";

import firebaseAppConfig from "../util/firebase-config";
import { getFirestore, addDoc, collection } from "firebase/firestore";
import { onAuthStateChanged, getAuth } from "firebase/auth";
import Swal from "sweetalert2";

const db = getFirestore(firebaseAppConfig);
const auth = getAuth(firebaseAppConfig);

const Home = () => {
    const [product] = useState([
  {
    title: "Men Blue Shirt",
    price: 1200,
    discount: 15,
    thumbnail: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=300",
  },
  {
    title: "Formal Shirt",
    price: 1400,
    discount: 18,
    thumbnail: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=300",
  },
  {
    title: "Black T-Shirt",
    price: 800,
    discount: 10,
    thumbnail: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=300",
  },
  {
    title: "Jeans",
    price: 1500,
    discount: 20,
    thumbnail: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=300",
  },
  {
    title: "Saree",
    price: 2200,
    discount: 30,
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLlfC9oi0WKR8bUY8FloSJqC4_ufI3PK7CTAjDSLsQ36rnAnnFfaFeFKyv&s=10",
  },
  {
    title: "Kurti",
    price: 1200,
    discount: 18,
    thumbnail: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=300",
  },
  {
    title: "shirt",
    price: 4000,
    discount: 40,
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVfwbBseA7BDr2LC5Emer_N-smrZHA97XFmsZjVD2HyA&s=10",
  },
  {
    title: "Salwar Suit",
    price: 1800,
    discount: 22,
    thumbnail: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300",
  },
]);
  const [session, setSession] = useState(null);

  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      setSession(user ? user : null);
    });
  }, []);

  // ✅ Add to cart safe
  const addToCart = async (item) => {
    if (!session) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login first",
      });
      return;
    }

    try {
      const newItem = {
        ...item,
        userId: session.uid,
      };

      await addDoc(collection(db, "carts"), newItem);

      Swal.fire({
        icon: "success",
        title: "Added",
        text: "Product added to cart!",
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Error",
        text: err.message,
      });
    }
  };

  return (
    <MyLayout>
    
      <div className="mb-4">
        <div
          id="carouselExample"
          className="carousel slide"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner rounded shadow">
            <div className="carousel-item active">
              <img
                src="https://www.shutterstock.com/image-vector/ecommerce-website-banner-template-presents-260nw-2252124451.jpg"
                className="d-block w-100"
                style={{ height: "350px", objectFit: "cover" }}
                alt="banner1"
              />
            </div>

            <div className="carousel-item">
              <img
                src="https://picsum.photos/id/1024/1200/400"
                className="d-block w-100"
                style={{ height: "350px", objectFit: "cover" }}
                alt="banner2"
              />
            </div>
          </div>
        </div>
      </div>

      
      <div className="text-center mb-4">
        <h2 className="fw-bold">Latest Products</h2>
        <p className="text-muted">
          Explore our latest collection with best discounts
        </p>
      </div>
       <div
      style={{
        maxWidth: "600px",
        margin: "20px auto",
        padding: "20px",
        borderRadius: "12px",
        background: "linear-gradient(135deg, #e0f7fa, #e1bee7)",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <p
        style={{
          fontSize: "16px",
          fontWeight:600,
          color: "orange",
          lineHeight: "1.6",
          textAlign: "center",
        
        }}
      >
        The credit for the successful development of this application goes to
        all of my classmates and my team. Their continuous 
        collaboration, and valuable contributions played a significant role in
        bringing this project to completion in 1 month 5 days. Each member’s effort and dedication
        have been instrumental in achieving this outcome.
      </p>
    </div>
       
      <div className="row g-4">
        {product.map((item, index) => (
          <div key={index} className="col-6 col-md-4 col-lg-3">
            <div className="card h-100 shadow-sm">
              <img
                src={item.thumbnail}
                className="card-img-top img-fluid"
                style={{ height: "200px", objectFit: "cover" }}
                alt={item.title}
              />

              <div className="card-body">
                <h6>{item.title}</h6>

                <div>
                  <span className="fw-bold text-success">
                    ₹
                    {item.price -
                      (item.price * item.discount) / 100}
                  </span>

                  <del className="text-muted ms-2">
                    ₹{item.price}
                  </del>
                </div>
              </div>

              <div className="p-2">
                <button
                  onClick={() => addToCart(item)}
                  className="btn btn-success w-100"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </MyLayout>
  );
};

export default Home;