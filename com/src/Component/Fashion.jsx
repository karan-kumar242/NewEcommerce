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


const Fashion = () => {
     const [product] = useState([
  { title: "Blue Shirt", price: 1200, discount: 10, thumbnail: "https://picsum.photos/id/30/300/200" },
  { title: "Black T-Shirt", price: 800, discount: 15, thumbnail: "https://picsum.photos/id/31/300/200" },
  { title: "Casual Jeans", price: 1500, discount: 20, thumbnail: "https://picsum.photos/id/32/300/200" },
  { title: "Formal Pant", price: 1300, discount: 18, thumbnail: "https://picsum.photos/id/33/300/200" },
  { title: "Stylish Jacket", price: 2500, discount: 25, thumbnail: "https://picsum.photos/id/34/300/200" },
  { title: "Sports Shoes", price: 2000, discount: 30, thumbnail: "https://picsum.photos/id/35/300/200" },
  { title: "Leather Belt", price: 500, discount: 12, thumbnail: "https://picsum.photos/id/36/300/200" },
  { title: "Sunglasses", price: 700, discount: 22, thumbnail: "https://picsum.photos/id/37/300/200" },
  { title: "Hoodie", price: 1800, discount: 17, thumbnail: "https://picsum.photos/id/38/300/200" },
  { title: "Sweater", price: 1600, discount: 19, thumbnail: "https://picsum.photos/id/39/300/200" },
  { title: "Denim Jacket", price: 2200, discount: 16, thumbnail: "https://picsum.photos/id/40/300/200" },
  { title: "Kurta", price: 900, discount: 14, thumbnail: "https://picsum.photos/id/41/300/200" },
  { title: "Saree", price: 2500, discount: 20, thumbnail: "https://picsum.photos/id/42/300/200" },
  { title: "Salwar Suit", price: 2000, discount: 18, thumbnail: "https://picsum.photos/id/43/300/200" },
  { title: "Handbag", price: 1500, discount: 21, thumbnail: "https://picsum.photos/id/44/300/200" },
  { title: "Backpack", price: 1200, discount: 23, thumbnail: "https://picsum.photos/id/45/300/200" },
  { title: "Cap", price: 400, discount: 28, thumbnail: "https://picsum.photos/id/46/300/200" },
  { title: "Watch", price: 3000, discount: 15, thumbnail: "https://picsum.photos/id/47/300/200" },
  { title: "Flip Flops", price: 600, discount: 26, thumbnail: "https://picsum.photos/id/48/300/200" },
  { title: "Formal Shoes", price: 2200, discount: 18, thumbnail: "https://picsum.photos/id/49/300/200" }
]);
      const [session, setSession] = useState(null);
      
        useEffect(() => {
          onAuthStateChanged(auth, (user) => {
            setSession(user ? user : null);
          });
        }, []);
      
        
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
        <h2 className="fw-bold">Fashion item</h2>
        <p className="text-muted">
          Explore our latest collection with best discounts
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
    </>
  )
}

export default Fashion