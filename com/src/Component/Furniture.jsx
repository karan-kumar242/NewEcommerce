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


const Furniture = () => {
    const [product] = useState([
    { title: "Smartphone", price: 15000, discount: 10, thumbnail: "https://picsum.photos/id/0/300/200" },
    { title: "Laptop", price: 55000, discount: 15, thumbnail: "https://picsum.photos/id/1/300/200" },
    { title: "Wireless Earbuds", price: 2500, discount: 20, thumbnail: "https://picsum.photos/id/2/300/200" },
    { title: "Smart Watch", price: 3000, discount: 18, thumbnail: "https://picsum.photos/id/3/300/200" },
    { title: "Bluetooth Speaker", price: 2000, discount: 25, thumbnail: "https://picsum.photos/id/4/300/200" },
    { title: "Gaming Mouse", price: 1200, discount: 30, thumbnail: "https://picsum.photos/id/5/300/200" },
    { title: "LED Monitor", price: 10000, discount: 12, thumbnail: "https://picsum.photos/id/6/300/200" },
    { title: "Keyboard", price: 1500, discount: 22, thumbnail: "https://picsum.photos/id/7/300/200" },
    { title: "Tablet", price: 12000, discount: 14, thumbnail: "https://picsum.photos/id/8/300/200" },
    { title: "Power Bank", price: 1200, discount: 28, thumbnail: "https://picsum.photos/id/9/300/200" },
    { title: "Headphones", price: 3000, discount: 17, thumbnail: "https://picsum.photos/id/10/300/200" },
    { title: "Webcam", price: 1800, discount: 19, thumbnail: "https://picsum.photos/id/11/300/200" },
    { title: "External Hard Drive", price: 5000, discount: 16, thumbnail: "https://picsum.photos/id/12/300/200" },
    { title: "USB Flash Drive", price: 800, discount: 35, thumbnail: "https://picsum.photos/id/13/300/200" },
    { title: "Router", price: 2200, discount: 13, thumbnail: "https://picsum.photos/id/14/300/200" },
    { title: "Projector", price: 25000, discount: 20, thumbnail: "https://picsum.photos/id/15/300/200" },
    { title: "Printer", price: 7000, discount: 18, thumbnail: "https://picsum.photos/id/16/300/200" },
    { title: "Scanner", price: 6000, discount: 21, thumbnail: "https://picsum.photos/id/17/300/200" },
    { title: "Graphics Card", price: 40000, discount: 10, thumbnail: "https://picsum.photos/id/18/300/200" },
    { title: "Motherboard", price: 12000, discount: 15, thumbnail: "https://picsum.photos/id/19/300/200" },
    { title: "Processor (CPU)", price: 18000, discount: 12, thumbnail: "https://picsum.photos/id/20/300/200" },
    { title: "RAM", price: 4000, discount: 23, thumbnail: "https://picsum.photos/id/21/300/200" },
    { title: "SSD", price: 5000, discount: 20, thumbnail: "https://picsum.photos/id/22/300/200" },
    { title: "Smart TV", price: 30000, discount: 18, thumbnail: "https://picsum.photos/id/23/300/200" },
    { title: "Digital Camera", price: 35000, discount: 16, thumbnail: "https://picsum.photos/id/24/300/200" }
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
        <h2 className="fw-bold">Electronic item</h2>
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

export default Furniture