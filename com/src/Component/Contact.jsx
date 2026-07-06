import React from 'react';
import MyLayout from './MyLayout';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { FaUser, FaEnvelope, FaCommentDots } from "react-icons/fa";

const Contact = () => {
  return (
    <>
      <MyLayout>

        <div className="container-fluid py-5" style={{ background: "#f5f7fa" }}>
          <div className="container">
            <div className="row justify-content-center">

              <div className="col-12 col-md-8 col-lg-6">
                <div className="card shadow-lg border-0 p-4 rounded">

                  <h2 className="text-center mb-4 fw-bold">Contact Us</h2>

                  <form>
                    <div className="mb-3">
                      <label className="fw-semibold">Your Name</label>
                      <div className="input-group">
                        <span className="input-group-text">
                          <FaUser />
                        </span>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Enter your name"
                          required
                        />
                      </div>
                    </div>

            
                    <div className="mb-3">
                      <label className="fw-semibold">Email Address</label>
                      <div className="input-group">
                        <span className="input-group-text">
                          <FaEnvelope />
                        </span>
                        <input
                          type="email"
                          className="form-control"
                          placeholder="example@gmail.com"
                          required
                        />
                      </div>
                    </div>

            
                    <div className="mb-3">
                      <label className="fw-semibold">Your Message</label>
                      <div className="input-group">
                        <span className="input-group-text">
                          <FaCommentDots />
                        </span>
                        <textarea
                          className="form-control"
                          rows="4"
                          placeholder="Write your message..."
                          required
                        ></textarea>
                      </div>
                    </div>

                
                    <button 
                      className="btn w-100"
                      style={{
                        background: "linear-gradient(135deg, #4facfe, #00f2fe)",
                        color: "white",
                        fontWeight: "600",
                        padding: "10px",
                        borderRadius: "25px",
                        border: "none",
                        transition: "0.3s"
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "scale(1.05)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "scale(1)";
                      }}
                    >
                      Send Message
                    </button>

                  </form>

                </div>
              </div>

            </div>
          </div>
        </div>

      </MyLayout>
    </>
  );
};

export default Contact;