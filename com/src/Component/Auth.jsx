// import React from 'react';
// import { useNavigate } from "react-router-dom";

// const Auth = () => {
//   const navigate = useNavigate();

//   return (
//     <div>
//       <div className='bg-gray-100vh h-screen flex justify-center item-center'>
//         <div className='flex justify-center item center'>
//           <img src="" className="w-96 h-94"/>
//         </div>
//         <div>
//           <h1 className='text-3xl font-semibold'>Admin Console</h1>
//           <form>

//           </form>
//         </div>
//       </div>
//       <h1>this is the first page</h1>

//       <button
//         onClick={() => navigate("/admin")}
//         style={{
//           padding: "10px 20px",
//           background: "#4facfe",
//           color: "#fff",
//           border: "none",
//           borderRadius: "6px",
//           cursor: "pointer"
//         }}
//       >
//         Go to Admin panel
//       </button>
//     </div>
//   );
// };


import React from 'react';
import { useNavigate } from "react-router-dom";

const Auth = () => {
  const navigate = useNavigate();

  return (
    <div className="container-fluid vh-100 d-flex justify-content-center align-items-center bg-light">

      <div className="row w-100 shadow-lg rounded overflow-hidden" style={{ maxWidth: "900px" }}>

      
        <div className="col-md-6 d-none d-md-flex justify-content-center align-items-center bg-primary">
          <img
            src="https://cdn-icons-png.flaticon.com/512/295/295128.png"
            alt="admin"
            className="img-fluid"
            style={{ width: "200px" }}
          />
        </div>

        
        <div className="col-md-6 bg-white p-4">

          <h3 className="fw-bold mb-4 text-center">Admin Login</h3>

          <form>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
                required
              />
            </div>

            <button
              type="button"
              onClick={() => navigate("/admin")}
              className="btn btn-primary w-100"
            >
              Login
            </button>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Auth;