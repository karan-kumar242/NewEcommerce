import React, { useState, useEffect } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import firebaseAppConfig from "../util/firebase-config";
import { getFirestore, addDoc, collection } from "firebase/firestore";
import { onAuthStateChanged, getAuth } from "firebase/auth";
import Swal from "sweetalert2";

import MyLayout from './MyLayout'

const db = getFirestore(firebaseAppConfig);
const auth = getAuth(firebaseAppConfig);


const Mobile = () => {
    const [product] = useState([
  { title: "Smartphone 1", price: 15000, discount: 10, thumbnail: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300" },
  { title: "Smartphone 2", price: 18000, discount: 12, thumbnail: "https://www.sony.co.in/image/2391ae5de6d0a34c41b28c03905f2ddc?fmt=png-alpha&resMode=bisharp&wid=384" },
  { title: "Smartphone 3", price: 20000, discount: 15, thumbnail: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=300" },
  { title: "Smartphone 4", price: 22000, discount: 18, thumbnail: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=300" },
  { title: "Smartphone 5", price: 25000, discount: 20, thumbnail: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300" },

  { title: "Budget Phone", price: 8000, discount: 8, thumbnail: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300" },
  { title: "Android Phone", price: 12000, discount: 10, thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXroxOSB3VHSa0poJMsS7fM1aiClQMg219Xop5kNDCD7gFwCYnrQSscDWE&s=10" },
  { title: "Gaming Phone", price: 30000, discount: 22, thumbnail: "https://images.unsplash.com/photo-1603899122634-f086ca5f5ddd?w=300" },
  { title: "Camera Phone", price: 28000, discount: 17, thumbnail: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300" },
  { title: "5G Smartphone", price: 26000, discount: 19, thumbnail: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=300" },

  { title: "Flagship Phone", price: 45000, discount: 25, thumbnail: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=300" },
  { title: "Slim Phone", price: 17000, discount: 13, thumbnail: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300" },
  { title: "Foldable Phone", price: 70000, discount: 30, thumbnail: "https://images.unsplash.com/photo-1610792516307-ea5acd9c3b00?w=300" },
  { title: "Mini Smartphone", price: 14000, discount: 11, thumbnail: "https://m.media-amazon.com/images/I/51WL9vogtJL.jpg" },
  { title: "Pro Smartphone", price: 35000, discount: 20, thumbnail: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=300" },

  { title: "Selfie Phone", price: 16000, discount: 14, thumbnail: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300" },
  { title: "Battery King Phone", price: 19000, discount: 16, thumbnail: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300" },
  { title: "Premium Phone", price: 40000, discount: 23, thumbnail: "https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=300" },
  { title: "Lite Smartphone", price: 13000, discount: 9, thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxQUHkqE1KU7bWN0phRD2E2Sb4M9qFRF-3sv5OfWR7Ag&s=10" },
  { title: "Ultra Smartphone", price: 50000, discount: 27, thumbnail: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=300" }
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
    <>
     <MyLayout>
       <div className="text-center mb-4">
        <h2 className="fw-bold">Mobile item</h2>
        <p className="text-muted">
          Explore our latest collection with best discounts
        </p>
      </div>

      {/* 🔥 Products Grid */}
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
    </>
  )
}

export default Mobile