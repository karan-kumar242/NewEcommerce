//import { useState } from "react";
// const Customer = () => {
//   const [moke,setMoke]=useState([
//       {
        
//         customerName:"er Rahul",
//         email:"ajhjsa",
//         mobile:"j99494",
//         date:"12-4-56 10:55:77"
        
  
//       }
      
  
//     ])
    
//   return (
//     <>
//        <div className="container-fluid">

//       <h3 className="fw-bold mb-3">Customers</h3>

    
//       <div className="table-responsive">

//         <table className="table table-bordered table-hover align-middle">

//           <thead className="table-danger">
//             <tr>
             
//               <th>Customer Name</th>
//               <th>Email</th>
//               <th>Mobile</th>
//               <th>Date</th>
            
//             </tr>
//           </thead>

//           <tbody>
            
//               {
//                 moke.map((item,index)=>(
//              <tr key={index}>
//                 <td>
//                   <div style={{
//                     display:"flex"
//                   }}>
//                     <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ707XxmmE77qgmggBN5ooWEOOAoeFSgs3RrA&s"/>
//                     <div>
//                         {item.customerName}
//                         <small>{item.date}</small>
//                     </div>
                    
//                   </div>
//                 </td>
//                 <td>{item.email}</td>
//                 <td>{item.mobile}</td>
//                 <td>{item.date}</td>
             
//             </tr>
//                 ))
//               }
            
//           </tbody>

//         </table>

//       </div>
//     </div>
//     </>
//   )
// }
// export default Customer;
import { useState, useEffect } from "react";
import firebaseAppConfig from "../../util/firebase-config";
import { getFirestore, getDocs, collection } from "firebase/firestore";

const db = getFirestore(firebaseAppConfig);

const Customer = () => {
   const [open, setOpen] = useState(false);
    const [order, setOrder] = useState([]);
  
    // 👉 form state
    const [formData, setFormData] = useState({
      orderId: "",
      customerName: "",
      email: "",
      mobile: "",
      product: "",
      amount: "",
      date: "",
      status: "",
    });
  
    
    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };
  
    const handleSubmit = (e) => {
      e.preventDefault();
  
      setOrder([...order, formData]); 
      setOpen(false); 
  
      setFormData({
        orderId: "",
        customerName: "",
        email: "",
        mobile: "",
        product: "",
        amount: "",
        date: "",
        status: "",
      });
    };
  

  return (
         <div className="container-fluid">
      <div className="mb-3">
        <h3 className="fw-bold">Customer Details</h3>
        <button onClick={() => setOpen(true)} className="btn btn-primary">
          Add Customer
        </button>
      </div>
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
          }}
        >
          <div
            style={{
              background: "#fff",
              padding: "20px",
              borderRadius: "10px",
              width: "400px",
            }}
          >
            <button
              className="btn btn-danger float-end"
              onClick={() => setOpen(false)}
            >
              Close
            </button>

            <h4 className="text-center mb-3">Customer Details</h4>

            <form onSubmit={handleSubmit}>
              <input
                type="number"
                name="orderId"
                value={formData.orderId}
                onChange={handleChange}
                className="form-control mb-2"
                placeholder="Enter Order ID"
              />

              <input
                type="text"
                name="customerName"
                value={formData.customerName}
                onChange={handleChange}
                className="form-control mb-2"
                placeholder="Customer Name"
                required
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control mb-2"
                placeholder="Email"
                required
              />

              <input
                type="number"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                className="form-control mb-2"
                placeholder="Mobile"
                required
              />

              <input
                type="text"
                name="product"
                value={formData.product}
                onChange={handleChange}
                className="form-control mb-2"
                placeholder="Product"
                required
              />

              <input
                type="number"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                className="form-control mb-2"
                placeholder="Amount"
                required
              />

              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="form-control mb-2"
                required
              />

              <input
                type="text"
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="form-control mb-2"
                placeholder="Status (Pending/Process/Dispatch)"
                required
              />

              <button type="submit" className="btn btn-success w-100">
                Submit
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">
          <thead className="table-danger">
            <tr>
              <th>Order Id</th>
              <th>Customer Name</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Product</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {order.map((item, index) => (
              <tr key={index}>
                <td>{item.orderId}</td>
                <td>{item.customerName}</td>
                <td>{item.email}</td>
                <td>{item.mobile}</td>
                <td>{item.product}</td>
                <td>{item.amount}</td>
                <td>{item.date}</td>
                <td>{item.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Customer;