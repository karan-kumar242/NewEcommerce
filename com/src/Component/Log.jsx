import { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link,useNavigate } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import firebaseAppConfig from "../util/firebase-config";
import {getAuth,createUserWithEmailAndPassword,updateProfile} from "firebase/auth"
import { FaTimes } from "react-icons/fa";

const auth=getAuth(firebaseAppConfig);

const Log = () => {
  const navigate=useNavigate();
  const [show, setShow] = useState(false);
  const [error,setError]=useState(null);
  const [loader,setLoader]=useState(false);
  const [formValue, setFormValue] = useState({
    fullname: "",
    email: "",
    password: "",
    
});
  
  const signup= async (e)=>{
    
    try{
         e.preventDefault();
         setLoader(true);
       await createUserWithEmailAndPassword(auth,formValue.email,formValue.password);
      await updateProfile(auth.currentUser,{displayName:formValue.fullname});
        navigate('/')
    }
    catch(err){
       setError(err.message)
    }
    finally{
      setLoader(false);
    }
   
  }
  const handleOnChange=(e)=>{
    const input=e.target;
    const name=input.name;
    const value=input.value;
    setFormValue({
      ...formValue,
      [name]:value
    })
    setError(null)
  }
  return (
    <>
      
         <div className="container-fluid py-5">
              <div className="container">
                <div className="row align-items-center">

                  <div className="col-12 col-lg-6 mb-4">
                    <div className="card p-5 shadow text-center h-100 d-flex justify-content-center">
                      <img src="https://static.vecteezy.com/system/resources/thumbnails/003/689/228/small_2x/online-registration-or-sign-up-login-for-account-on-smartphone-app-user-interface-with-secure-password-mobile-application-for-ui-web-banner-access-cartoon-people-illustration-vector.jpg" style={{
                        height:"450px"
                      }}/>
                      
                    </div>
                  </div>

                  
                  <div className="col-12 col-lg-6 mb-4">
                    <div className="card p-4 shadow rounded">
                        
                      <h3 className="text-center mb-4 fw-bold">New User</h3>
                       <p className='text-center'>Create your account to get started</p>
                      <form onSubmit={signup}>
                        <div className="mb-3">
                          <label className="fw-semibold">Full Name</label>
                          <input
                            onChange={handleOnChange}
                            type="text"
                            name="fullname"
                            className="form-control"
                            placeholder="Enter your name"
                            required
                          />
                        </div>

                    
                        <div className="mb-3">
                          <label className="fw-semibold">Email</label>
                          <input
                            onChange={handleOnChange}
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="example@gmail.com"
                            required
                          />
                        </div>
                         
                            <div className="mb-3">
                <label className="fw-semibold">Password</label>

                <div style={{ position: "relative" }}>
                  
                  <input
                   onChange={handleOnChange}
                    type={show ? "text" : "password"}
                    name="password"
                    className="form-control"
                    placeholder="password must be six lenght"
                     minLength="6"
                    required
                  />

                
                  <span
                    onClick={() => setShow(!show)}
                    style={{
                      position: "absolute",
                      top: "50%",
                      right: "10px",
                      transform: "translateY(-50%)",
                      cursor: "pointer"
                    }}
                  >
                    {show ? <FaEyeSlash /> : <FaEye />}
                  </span>

             </div>
         </div>
                    
                        
                {
                  loader ? (
                    <button className="btn btn-primary w-100 mt-2" disabled>
                      <span className="spinner-border spinner-border-sm me-2"></span>
                      Loading...
                    </button>
                  ) : (
                    <button className="btn btn-primary w-100 mt-2">
                      SignUp
                    </button>
                  )
                }
                      
                        </form>
                       <div style={{marginTop:"10px"}}>
                          Already have Account ?<Link to="/sig">Sign In</Link>
                       </div>
                         {error && (
                        <div className="mt-3 bg-danger text-white p-3 rounded shadow-sm d-flex justify-content-between align-items-center">
                          
                          <p style={{ margin: 0, fontWeight: "500" }}>
                            {error}
                          </p>

                          <button
                            onClick={() => setError(null)}
                            style={{
                              background: "transparent",
                              border: "none",
                              color: "white",
                              fontSize: "18px",
                              cursor: "pointer"
                            }}
                          >
                            <FaTimes />
                          </button>

                              </div>
                            )}
                    </div>
                  </div>

                </div>
              </div>
            </div>
    
    </>
  )
}

export default Log