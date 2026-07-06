import { useEffect, useState } from "react";
import { FaBars } from "react-icons/fa";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { FaSignOutAlt } from "react-icons/fa";
import { Outlet } from 'react-router-dom'
import { FaTimes } from "react-icons/fa";
import { FaBox,FaShoppingCart } from "react-icons/fa";
import { FaCreditCard } from "react-icons/fa";
import { FaCog } from "react-icons/fa";
import { FaTachometerAlt } from "react-icons/fa";
import { FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
const Layout=()=>{
  //lecture no 27,28,29
   const [size,setSize]=useState(280);
   const[account,setAccount]=useState(false);
   const[mobile,setMobile]=useState(window.innerWidth<768);

    useEffect(() => {
    const handleResize = () => {
      setMobile(window.innerWidth < 768);
      if (window.innerWidth < 768) {
        setSize(0); 
      } else {
        setSize(280); 
      }
    };
    //mobile ke liye do baar div hoga 

    window.addEventListener("resize", handleResize);
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);
   const navigate = useNavigate();
 const menus = [
  {
    label:"Dash",
    icon:<FaTachometerAlt size={20} />,
    link:"/admin/dashboard"
  },
  {
    label:"Customer",
    icon:<FaUser size={20} />,
    link:"/admin/customer"
  },
  {
    label: "Product",
    icon: <FaBox size={18} />,   
    link: "/admin/product"
  },
  {
    label: "Order",
    icon: <FaShoppingCart size={18} />,
    link: "/admin/order"
  },
  {
    label:"Payment",
    icon:<FaCreditCard size={20} />,
    link:"/admin/payment"
  },
  {
    label:"Setting",
    icon:<FaCog size={20} />,
    link:"/admin/setting"
  }
];
    
  const handleLogout = () => {
 
  
  navigate("/"); 
};

  return(
    <>
    {/* <div>
      <aside className="w-[280px] bg-indigo-600 fixed top-0 left-0 h-full"></aside>
      <section className="bg-gray-100 h-screen"
       style={{
         marginLeft:"280"
       }}
      >
        <nav className="bg-white p-8 shadow-lg">
          <div className="flex gap-4 items-center">
             <button className="bg-grey-50 hover:bg-indigo-600 hover:text-white w-6 h-8"><FaBars size={30} /></button>
             <h1 className="text-md font-semibold">ShopCode</h1>
          </div>
        </nav>
      </section>
    </div> */}
       <div>
      <aside
        className="position-fixed top-0 start-0 h-100"
        style={{
          width: size,
           overflow: "hidden",
          transition: "0.3s",
          backgroundColor: "#7bc6ee",
          zIndex: 1000,
          
        }}
      >
            <div
              style={{
                padding: "25px",
                background: "linear-gradient(135deg, #7bc6ee, #4facfe)",
                borderRadius: "10px",
                color: "white",
                width: "100%",
                marginTop:"25px"
              }}
            >
              <h2
                style={{
                  fontSize: "30px",
                  fontWeight: "700",
                  marginBottom: "15px"
                }}
              >
                Dashboard
              </h2>

              {
                menus.map((item, index) => (
                  <Link
                    key={index}
                    to={item.link}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      textDecoration: "none",
                      color: "white",
                      padding: "10px",
                      borderRadius: "8px",
                      transition: "0.3s",
                      marginBottom: "8px"
                    }}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.background = "rgba(226, 0, 0, 0.84)")
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.background = "transparent")
                    }
                  >
                    {item.icon}
                    <span style={{ fontWeight: "500", fontSize: "20px" }}>
                      {item.label}
                    </span>
                  </Link>
                ))
              }
                <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 18px",
                  background: "linear-gradient(135deg, #ff4d4d, #cc0000)",
                  color: "#fff",
                  border: "none",
                  borderRadius: "8px",
                  fontSize: "20px",
                  fontWeight: "600",
                  cursor: "pointer",
                  transition: "0.3s",
                  boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
                }}
                onMouseOver={(e) => (e.target.style.transform = "scale(1.05)")}
                onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
              >
                <FaSignOutAlt size={18} /> Logout
              </button>
            </div>
      </aside>

      
      {mobile && size !== 0 && (
        <div
          onClick={() => setSize(0)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.3)",
            zIndex: 999
          }}
        
        ><FaTimes size={16} />gwjshgjhsu</div>
      )}

      
      <section
        className="vh-100"
        style={{
          marginLeft: mobile ? 0 : size,
          transition: "0.3s",
          backgroundColor: "#f3f4f6"
        }}
      >

  
        <nav
          className="bg-white shadow d-flex justify-content-between align-items-center px-3 px-md-4 py-3"
          style={{
             position: "sticky",
                top: 0,
                left: 0,
                zIndex: 1050
          }}
        >

          <div className="d-flex align-items-center gap-3">

            <button
              onClick={() => setSize(size === 280 ? 0 : 280)}
              className="btn btn-light"
            >
              <FaBars />
            </button>

            <h1 className="h5 m-0 fw-bold">
              ShopCode
            </h1>

          </div>

          {/* Right */}
          <div style={{ position: "relative" }}>

            <img
              onClick={() => setAccount(!account)}
              src="https://www.pngkey.com/png/full/263-2635979_admin-abuse.png"
              className="img-fluid"
              style={{ height: "40px", cursor: "pointer" }}
            />

            {
              account &&
              <div
                className="shadow-lg"
                style={{
                  position: "absolute",
                  top: 50,
                  right: 0,
                  background: "white",
                  padding: "10px",
                  width: "180px",
                  borderRadius: "8px"
                }}
              >
                <h6 className="m-0">Admin Account</h6>
                <small className="text-muted">Admin</small>

                <hr />

                  <button 
                        onClick={handleLogout}
                        className="btn btn-danger w-100 d-flex align-items-center gap-2"
                      >
                        <FaSignOutAlt />
                        Logout
                      </button>

              </div>
            }

          </div>

        </nav>
        
        {/* Content */}
        <div className="p-3 p-md-4">
          <Outlet />
        </div>

      </section>

    </div>
     
    </>
  )

}
export default Layout;