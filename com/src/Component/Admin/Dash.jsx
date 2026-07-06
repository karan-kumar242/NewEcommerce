// import React from 'react';

// const Dash = () => {
//   return (
//     <>
//     <div className='grid grid-cols-4 gap-8'>
//       <div className='bg-orange-200 rounded -lg p-8'>
//         <div>
//           <button className='bg-orange-600 h-16'>
//             product
//           </button>
//           <h1>4445</h1>
//         </div>
//         <div className='bg-lime-200 rounded-lg shadow-lg p-8'>

//         </div>
//         <div className='bg-rose-200 rounded-lg shadow-lg p-8'>

//         </div>
//         <div className='bg-volet-200' rounded shadow-lg p-8>

//         </div>
//         <div className='bg-geeen'></div>
//       </div>
//     </div>

//     </>
//   );
// };

// export default Dash;
import React from "react";
import { FaBox, FaShoppingCart, FaUsers, FaMoneyBill } from "react-icons/fa";

const Dash = () => {
  return (
    <div className="container mt-4">

      {/* Heading */}
      <h2 className="mb-4 fw-bold">Admin Dashboard</h2>

      {/* Cards */}
      <div className="row g-4">

        {/* Products */}
        <div className="col-12 col-md-6 col-lg-3">
          <div className="card bg-warning text-white shadow border-0 h-100 hover-card">
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <h6>Products</h6>
                <h3>1200</h3>
              </div>
              <FaBox size={40} />
            </div>
          </div>
        </div>

        {/* Orders */}
        <div className="col-12 col-md-6 col-lg-3">
          <div className="card bg-primary text-white shadow border-0 h-100 hover-card">
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <h6>Orders</h6>
                <h3>850</h3>
              </div>
              <FaShoppingCart size={40} />
            </div>
          </div>
        </div>

        {/* Customers */}
        <div className="col-12 col-md-6 col-lg-3">
          <div className="card bg-success text-white shadow border-0 h-100 hover-card">
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <h6>Customers</h6>
                <h3>500</h3>
              </div>
              <FaUsers size={40} />
            </div>
          </div>
        </div>

        {/* Payments */}
        <div className="col-12 col-md-6 col-lg-3">
          <div className="card bg-dark text-white shadow border-0 h-100 hover-card">
            <div className="card-body d-flex justify-content-between align-items-center">
              <div>
                <h6>Payments</h6>
                <h3>₹75,000</h3>
              </div>
              <FaMoneyBill size={40} />
            </div>
          </div>
        </div>

      </div>

      {/* Chart / Image Section */}
      <div className="row mt-5">
        <div className="col-12">
          <div className="card shadow border-0">
            <div className="card-body text-center">
              <h5 className="mb-3">Sales Overview</h5>
              <img 
                src="https://media.licdn.com/dms/image/v2/D5622AQHRNeMWdM7g_Q/feedshare-shrink_800/B56ZgxzVqmG4Ag-/0/1753182200260?e=2147483647&v=beta&t=g229AH0vtAaay-vWDEyvYlqigt6JDNE-PywNG4Sh9Yc"
                alt="chart"
                className="img-fluid rounded shadow"
                style={{ maxHeight: "400px", objectFit: "cover" }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS */}
      <style>{`
        .hover-card {
          transition: 0.3s;
        }
        .hover-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
        }
      `}</style>

    </div>
  );
};

export default Dash;