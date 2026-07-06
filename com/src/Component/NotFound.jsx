import React from "react";

const NotFound = () => {
  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{
        background: "linear-gradient(to right, #667eea, #764ba2)",
        color: "#fff",
        textAlign: "center",
      }}
    >
      <div>
        <h1 style={{ fontSize: "100px", fontWeight: "bold" }}>404</h1>
        <h2 className="mb-3">Page Not Found</h2>
        <p style={{ fontSize: "18px" }}>
          Oops! 404 Not Found
        </p>

        <button
          className="btn btn-light mt-3"
          style={{
            padding: "10px 25px",
            fontSize: "18px",
            borderRadius: "30px",
            fontWeight: "bold",
          }}
         
        >
          Go to Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;