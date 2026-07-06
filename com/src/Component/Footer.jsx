import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Footer = () => {

  const menus = [
    { label: "Home", href: "/" },
    { label: "Product", href: "/product" },
    { label: "Category", href: "/category" },
    { label: "Contact Us", href: "/contact" }
  ];

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [error, setError] = useState({});

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newError = {};

    if (!form.name) newError.name = "Name required";
    if (!form.email) newError.email = "Email required";
    if (!form.message) newError.message = "Message required";

    setError(newError);

    if (Object.keys(newError).length === 0) {
      alert("Message Sent ");
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <footer className="text-white mt-5" style={{ backgroundColor: "#ff7a00" }}>

      <div className="container py-5">
        <div className="row">
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold">🛍️ ShopEasy</h5>
            <p style={{ fontSize: "14px" }}>
              Best shopping destination for fashion, electronics & more.
            </p>
          </div>
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold">Quick Links</h6>
            <ul className="list-unstyled">
              {menus.map((item, index) => (
                <li key={index} className="mb-1">
                  <Link
                    to={item.href}
                    className="text-white text-decoration-none"
                    style={{ fontSize: "14px" }}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold">Follow Us</h6>

            <div className="d-flex gap-3 mt-2">
              <FaFacebook size={22} style={{ cursor: "pointer" }} />
              <FaInstagram size={22} style={{ cursor: "pointer" }} />
              <FaTwitter size={22} style={{ cursor: "pointer" }} />
              <FaLinkedin size={22} style={{ cursor: "pointer" }} />
            </div>

            <p className="mt-3" style={{ fontSize: "13px" }}>
              Follow us on social media for latest updates & offers 🔥
            </p>
          </div>

      
          <div className="col-md-3 mb-4">
            <h6 className="fw-bold">Contact Us</h6>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                className={`form-control mb-2 ${error.name ? "is-invalid" : ""}`}
                value={form.name}
                onChange={handleChange}
              />
              {error.name && <div className="invalid-feedback">{error.name}</div>}

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                className={`form-control mb-2 ${error.email ? "is-invalid" : ""}`}
                value={form.email}
                onChange={handleChange}
              />
              {error.email && <div className="invalid-feedback">{error.email}</div>}

              <textarea
                name="message"
                placeholder="Message"
                rows="2"
                className={`form-control mb-2 ${error.message ? "is-invalid" : ""}`}
                value={form.message}
                onChange={handleChange}
              ></textarea>
              {error.message && <div className="invalid-feedback">{error.message}</div>}

              <button className="btn btn-dark w-100">
                Send
              </button>

            </form>
          </div>

        </div>
      </div>

  
      <div
        className="text-center py-3"
        style={{ backgroundColor: "#e66a00", fontSize: "14px" }}
      >
        © 2026 ShopEasy | All Rights Reserved
      </div>

    </footer>
  );
};

export default Footer;
