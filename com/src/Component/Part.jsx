import { useState,useEffect } from 'react'
import MyLayout from './MyLayout'
import Swal from "sweetalert2";
import firebaseAppConfig from '../util/firebase-config';
import { onAuthStateChanged, getAuth } from "firebase/auth"
import { getFirestore, getDocs, collection, query, where } from "firebase/firestore";

import 'bootstrap/dist/css/bootstrap.min.css';

const auth=getAuth(firebaseAppConfig);
const db=getFirestore(firebaseAppConfig);

const Part = () => {
  const [open,setOpen]=useState(false)
  const [product, setProduct] = useState([])

  const removeItem = (index) => {
    const updated = product.filter((_, i) => i !== index);
    setProduct(updated);
  }

  const total = product.reduce((acc, item) => {
    return acc + (item.price - (item.price * item.discount) / 100);
  }, 0);

  const [session,setSession]=useState(null)

  useEffect(()=>{
      onAuthStateChanged(auth,(user)=>{
        if(user){
          setSession(user);
        }
        else{
          setSession(null);
        }
      })
    },[])

    useEffect(()=>{
      const req= async ()=>{
          if(session){
              const col=collection(db,"carts")
              const q=query(col,where("userId","==",session.uid))
              const tmp=[]
              const sanpshot=await getDocs(q)
              sanpshot.forEach((doc)=>{
                 const document=doc.data()
                 tmp.push(document)
              })
              setProduct(tmp)
            }
      }
      req();
      
    },[session])

  return (
    <MyLayout>
       
         {open && (
  <div
    style={{
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100vh",
      backgroundColor: "rgba(0,0,0,0.5)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 999
    }}
  >
    <div
      style={{
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        width: "400px",
        boxShadow: "0 5px 20px rgba(0,0,0,0.3)"
      }}
    >
      
      <button
        onClick={() => setOpen(false)}
        className="btn btn-danger"
        style={{
          borderRadius: "20px",
          width: "80px",
          height: "35px",
          float: "right"
        }}
      >
        Close
      </button>

      <h4 className="mb-3 text-center">🧾 PayNow</h4>

      <div className="row">
        <div>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmWUTqAhTw20Z-XS0LRKM2CzjKetp93S9CYPoQdaHUdw&s"
          style={{
            marginLeft:"20px"
          }}/>
          <h4>Total: ₹{total}</h4>
           <button
                        className="btn btn-success mt-2 w-100"
                        onClick={() => {
                          Swal.fire({
                            title: "Payment Successful 🎉",
                            text: "Your order has been placed!",
                            icon: "success",
                          });
                          setOpen(false);
                        }}
                      >
                        I Have Paid
                      </button>
        </div>
      </div>
    </div>
  </div>
)}

      <div className="container my-5">

        <div className="card shadow p-4">
          <h2 className="fw-bold mb-3">🛒 Cart</h2>
          <hr />

          {
            product.map((item, index) => (
              <div key={index} className="row align-items-center mb-4">

                {/* Image */}
                <div className="col-12 col-md-3 text-center">
                  <img 
                    src={item.thumbnail} 
                    className="img-fluid rounded" 
                    style={{ maxHeight: "120px" }} 
                    alt="product"
                  />
                </div>

            
                <div className="col-12 col-md-6 mt-3 mt-md-0">
                  <h5 className="fw-semibold text-capitalize">{item.title}</h5>

                  <p className="mb-1">
                    <span className="text-success fw-bold">
                      ₹{item.price - (item.price * item.discount) / 100}
                    </span>
                    <del className="text-muted ms-2">₹{item.price}</del>
                    <span className="text-danger ms-2">({item.discount}% OFF)</span>
                  </p>
                </div>

            
                <div className="col-12 col-md-3 text-center mt-3 mt-md-0">
                  <button 
                    className="btn btn-danger w-100"
                    onClick={() => removeItem(index)}
                  >
                    Remove
                  </button>
                </div>

              </div>
            ))
          }

          <hr />

        
          <div className="d-flex justify-content-between align-items-center">
            <h4>Total: ₹{total}</h4>
            <button
             onClick={() => setOpen(true)}
             className="btn btn-primary px-4">
              Buy Now
            </button>
          </div>

        </div>
      </div>
    </MyLayout>
  )
}

export default Part