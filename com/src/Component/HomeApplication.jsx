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

const HomeApplication = () => {
   const [product] = useState([
  { title: "Refrigerator", price: 25000, discount: 15, thumbnail: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300" },
   { 
  title: "Washing Machine", 
  price: 18000, 
  discount: 18, 
  thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTTl64ledNEo4yY0_kqKIXCJtqFo_dqdT-Seqbo_SBcyg&s=10" 
},
  { title: "Microwave Oven", price: 9000, discount: 12, thumbnail: "https://images.unsplash.com/photo-1585659722983-3a675dabf23d?w=300" },
  { title: "Air Conditioner", price: 35000, discount: 20, thumbnail: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300" },
  { title: "Ceiling Fan", price: 2500, discount: 25, thumbnail: "https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=300" },

  { title: "Water Purifier", price: 12000, discount: 14, thumbnail: "https://images.unsplash.com/photo-1581574205749-44c2b54c6e78?w=300" },
  { title: "Electric Kettle", price: 1500, discount: 22, thumbnail: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=300" },
  { title: "Mixer Grinder", price: 4000, discount: 17, thumbnail: "https://images.unsplash.com/photo-1594224457860-23f5c9d8c8c1?w=300" },
  { title: "Induction Cooktop", price: 3000, discount: 19, thumbnail: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=300" },
  { title: "Toaster", price: 1200, discount: 16, thumbnail: "https://images.unsplash.com/photo-1585238342028-78d387f4a707?w=300" },

  { title: "Room Heater", price: 3500, discount: 18, thumbnail: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=300" },
  { title: "Vacuum Cleaner", price: 8000, discount: 21, thumbnail: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=300" },
  { title: "Air Cooler", price: 10000, discount: 20, thumbnail: "https://images.unsplash.com/photo-1598300056393-4aac492f4344?w=300" },
  { title: "Dishwasher", price: 30000, discount: 22, thumbnail: "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=300" },
  { title: "Chimney", price: 15000, discount: 15, thumbnail: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=300" },

  { title: "Rice Cooker", price: 2500, discount: 13, thumbnail: "https://images.unsplash.com/photo-1606813907291-d86efa9b94db?w=300" },
  { title: "Juicer", price: 3000, discount: 18, thumbnail: "https://images.unsplash.com/photo-1594224457860-23f5c9d8c8c1?w=300" },
  { title: "Coffee Maker", price: 5000, discount: 20, thumbnail: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300" },
  { title: "Blender", price: 2800, discount: 17, thumbnail: "https://images.unsplash.com/photo-1594224457860-23f5c9d8c8c1?w=300" },
  { title: "Iron", price: 1200, discount: 14, thumbnail: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=300" }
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
        <h2 className="fw-bold">Home Appliances item</h2>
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

export default HomeApplication