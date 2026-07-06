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

const Books = () => {
    const [product] = useState([
  { title: "Java Programming Book", price: 500, discount: 10, thumbnail: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300" },
  { title: "Python Guide", price: 450, discount: 12, thumbnail: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300" },
  { title: "C Programming", price: 300, discount: 15, thumbnail: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300" },
  { title: "Data Structures Book", price: 600, discount: 18, thumbnail: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300" },
  { title: "Operating System", price: 550, discount: 20, thumbnail: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=300" },

  { title: "Database Management", price: 480, discount: 14, thumbnail: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300" },
  { title: "Computer Networks", price: 520, discount: 16, thumbnail: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300" },
  { title: "Machine Learning Basics", price: 700, discount: 22, thumbnail: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300" },
  { title: "Artificial Intelligence", price: 750, discount: 25, thumbnail: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300" },
  { title: "Web Development", price: 650, discount: 18, thumbnail: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300" },

  { title: "React JS Guide", price: 600, discount: 20, thumbnail: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=300" },
  { title: "Node JS Book", price: 580, discount: 17, thumbnail: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300" },
  { title: "JavaScript Mastery", price: 620, discount: 19, thumbnail: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300" },
  { title: "HTML & CSS Design", price: 400, discount: 12, thumbnail: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300" },
  { title: "Software Engineering", price: 550, discount: 15, thumbnail: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=300" },

  { title: "Cyber Security Basics", price: 700, discount: 23, thumbnail: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=300" },
  { title: "Cloud Computing", price: 650, discount: 18, thumbnail: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?w=300" },
  { title: "DevOps Guide", price: 680, discount: 20, thumbnail: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=300" },
  { title: "Android Development", price: 600, discount: 16, thumbnail: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=300" },
  { title: "iOS Development", price: 750, discount: 22, thumbnail: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=300" }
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
        <h2 className="fw-bold">Books item</h2>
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

export default Books