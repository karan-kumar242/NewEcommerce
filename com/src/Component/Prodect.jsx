
import { useState } from 'react';
import Swal from "sweetalert2";
import React from 'react'
import MyLayout from './MyLayout';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { FaShoppingCart } from "react-icons/fa";

 const Prodect = () => {
  const [open,setOpen]=useState(false)
  const [selectedItem, setSelectedItem] = useState(null);
    const [product, setProduct] = useState([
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
    title: "Casual Jeans",
    price: 1500,
    discount: 20,
    thumbnail: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=300",
  },
  {
    title: "Formal Pant",
    price: 1300,
    discount: 18,
    thumbnail: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?w=300",
  },

  // Women Items
  {
    title: "Red Saree",
    price: 2200,
    discount: 30,
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBf-rAuS38HEJCa4dr1s1crScMQow3I3cFvytsKLW1bQ&s=10",
  },
  {
    title: "Silk Saree",
    price: 3500,
    discount: 35,
    thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRl0Opnp9p7OMVR8zbEWnLwjIkye1HyktcbPk5Ss2AanQ&s=10",
  },
  {
    title: "Designer Kurti",
    price: 1200,
    discount: 18,
    thumbnail: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=300",
  },
  {
    title: "Cotton Kurti",
    price: 900,
    discount: 12,
    thumbnail: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=300",
  },
]);
  return (<>
  <MyLayout>
    
      {/* <div className='p-16'>
       //col-12 col-lg-3 mb-4 1 1
                    //col-6 col-lg-3 mobile me 2 2
        <h1 className='text-3xl font-bold text-center'>This is Catogeroy</h1>
         <p className='text-center text-gray-600 w-7/12 mx-auto mt-2 mb-16'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Magni quaerat repellendus dolor voluptate esse, nihil ducimus voluptatum neque veniam nostrum assumenda perferendis delectus qui ab dolorum cum nisi quae aperiam?</p>
      </div>
      <div className='w-10/12 mx-auto grid grid-col-4 gap-16'>
        {
          product.map((item,index)=>(
            <div key={index} className='bg-white shadow-lg'>
                 <img src={item.thumbnail}/>
                 <div className='p-4 space-x-4'>
                  <h1 className='text-lg font-semibold'>{item.title}</h1>
                  <label className='font-bold text-lg'>{item.price-(item.price*item.discount)/100}</label>
                  <del>{item.price}</del>
                  <label>{(item.discount)}</label>
                 </div>
                 <button className='bg-green py-2 w-full mt-2 rounded'>Buy Now</button>
            </div>
          ))
        }
      </div> */}

            {open && selectedItem && (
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

      <h4 className="mb-3 text-center">🧾 Make Payment</h4>

      <div className="row">
        <div>
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmWUTqAhTw20Z-XS0LRKM2CzjKetp93S9CYPoQdaHUdw&s"
          style={{
            marginLeft:"20px"
          }}/>
                  <h3 className="text-success">
              ₹{selectedItem.price - (selectedItem.price * selectedItem.discount) / 100}
            </h3>

            <p className="text-muted">
              <del>₹{selectedItem.price}</del> ({selectedItem.discount}% off)
            </p>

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



        <div className="py-2">
          <h1 className="text-center fw-bold display-6">
            All Product
          </h1>

          <p className="text-center text-muted w-75 mx-auto mt-2 mb-5">
            Explore our latest collection of high-quality fashion products designed for comfort, style, and everyday wear. From trendy shirts and stylish pants to elegant sarees and beautiful kurtis, we offer a wide range of options for every occasion. Each product is carefully selected to provide the best quality at affordable prices, along with exciting discounts. Upgrade your wardrobe with our modern and traditional designs that suit every personality and style.
          </p>
        </div>

          <div className="container py-0">
            <div className="row g-4">
              {
                product.map((item, index) => (
                  <div key={index} className="col-12 col-lg-3 mb-4">
                   
                    <div className="card shadow h-100">
                      
                      <img 
                        src={item.thumbnail} 
                        className="card-img-top" 
                        alt={item.title}
                        style={{ height: "250px", objectFit: "cover" }}
                      />

                      <div className="card-body">
                        <h5 className="card-title">{item.title}</h5>

                        <div className="d-flex align-items-center gap-2">
                          <span className="fw-bold text-success">
                            ₹{item.price - (item.price * item.discount) / 100}
                          </span>

                          <del className="text-muted">
                            ₹{item.price}
                          </del>

                          <span className="text-danger">
                            ({item.discount}% off)
                          </span>
                        </div>
                      </div>

                      <div className="p-2">
                        <button
                          onClick={() => {
                              setSelectedItem(item);   
                              setOpen(true);
                            }}
                         className="btn btn-danger w-100">
                          Buy Now
                        </button>
                        <button
                              className="btn btn-success w-100 my-3"
                              onClick={() =>
                                Swal.fire({
                                  title: "Added to Cart 🛒",
                                  text: "Product successfully added!",
                                  icon: "success",
                                  confirmButtonText: "OK",
                                })
                              }
                            >
                              <FaShoppingCart style={{ marginRight: "4px" }} />
                              Add to Cart
                            </button>
                        
                      </div>

                    </div>

                  </div>
                ))
              }
            </div>
            </div>
  </MyLayout>
   
  </>
    
  )
}
export default Prodect;
