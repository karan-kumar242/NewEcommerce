import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import firebaseAppConfig from "../util/firebase-config";
import Footer from "./Footer";
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { FaSignOutAlt, FaShoppingCart } from "react-icons/fa";


const auth = getAuth(firebaseAppConfig);

const MyLayout = ({ children }) => {
  const [open, setOpen] = useState(false);
  const [session, setSession] = useState(null);
  const [account, setAccount] = useState(false);
  const [image, setImg] = useState(null);

  // 🔥 Auth listener
  useEffect(() => {
    onAuthStateChanged(auth, (user) => {
      setSession(user ? user : false);
    });
  }, []);

  // 🔥 Profile image
  useEffect(() => {
    const savedImage = localStorage.getItem("profileImage");
    if (savedImage) setImg(savedImage);
  }, []);

  const menus = [
    { label: "Home", href: "/" },
    { label: "Product", href: "/prodect" },
    { label: "Category", href: "/category" },
    { label: "Contact", href: "/contact" },
  ];

  // 🔥 Loading
  if (session === null) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }

  return (
    <>
  
      <nav className="navbar navbar-expand-lg navbar-light bg-white fixed-top shadow-sm">
        <div className="container">
          
      
          <Link className="navbar-brand fw-bold text-danger" to="/">
            <img
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQO7vrojH1BMVg76nCIPZLMj8kNLBYKekHXxg&s"
              style={{ height: "45px", width: "45px", borderRadius: "50%" }}
              alt="logo"
            />
            ShopEasy
          </Link>

      
          <button
  className="navbar-toggler"
  type="button"
  onClick={() => setOpen(!open)}
>
  <span className="navbar-toggler-icon"></span>
</button>
        
          <div className={`collapse navbar-collapse ${open ? "show" : ""}`}>
            <ul className="navbar-nav mx-auto">
              {menus.map((item, index) => (
                <li key={index} className="nav-item">
                  <Link className="nav-link fw-semibold" to={item.href}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

        
            <div className="d-flex align-items-center gap-3">

              
              {!session && (
                <>
                  <Link to="/log" className="btn btn-outline-danger">
                    Login
                  </Link>

                  <Link to="/sig" className="btn btn-success">
                    SignUp
                  </Link>
                </>
              )}

              
              {session && (
                <div className="position-relative">
                  
                  <img
                    src={image || "https://via.placeholder.com/150"}
                    style={{
                      width: "40px",
                      height: "40px",
                      borderRadius: "50%",
                      cursor: "pointer",
                    }}
                    alt="profile"
                    onClick={() => setAccount(!account)}
                  />

          
                  {account && (
                    <div
                      className="dropdown-menu show shadow"
                      style={{
                        top: "50px",
                        minWidth: "180px",
                         position: "absolute"
                      }}
                    >
                      <Link to="/profile" className="dropdown-item">
                        👤 Profile
                      </Link>

                      <Link to="/part" className="dropdown-item">
                        <FaShoppingCart className="me-2" />
                        Cart
                      </Link>

                      <Link to="/auth" className="dropdown-item">
                        🎯 Auth
                      </Link>

                      <div className="dropdown-divider"></div>

                      <button
                        className="dropdown-item text-danger"
                        onClick={() => signOut(auth)}
                      >
                        <FaSignOutAlt className="me-2" />
                        Logout
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      
      <main className="container" style={{ marginTop: "90px" }}>
        {children}
      </main>

    
      <Footer />
    </>
  );
};

export default MyLayout;