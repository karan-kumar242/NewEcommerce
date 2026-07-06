import { useState } from "react";
import firebaseAppConfig from "../util/firebase-config";
import { signInWithEmailAndPassword,getAuth,updateProfile } from "firebase/auth";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link ,useNavigate} from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import MyLayout from './MyLayout'
import { FaTimes } from "react-icons/fa";


const auth=getAuth(firebaseAppConfig );

 const SignIn = () => {
     const navigate=useNavigate()
     const [show, setShow] = useState(false);
     const [loader,setLoader]=useState(false);
     const [error,setError]=useState(null);
     const [formValue,setFormValue]=useState({
        email:"",
        password:""
    })
    const lockin = async (e)=>{
      try{
         e.preventDefault();
         setLoader(true);
        await signInWithEmailAndPassword(auth,formValue.email,formValue.password);
        navigate("/")
      }
      catch(err){
         setError(err.message);
      }
      finally{
      setLoader(false);
    }
        
    }
    const handleChange=(e)=>{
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
                      <img src="https://img.magnific.com/free-vector/access-control-system-abstract-concept_335657-3180.jpg?semt=ais_hybrid&w=740&q=80" style={{
                        height:"450px"
                      }}/>
                      
                    </div>
                  </div>

                  
                  <div className="col-12 col-lg-6 mb-4">
                    <div className="card p-4 shadow rounded">

                      <h3 className="text-center mb-4 fw-bold">Sign In</h3>
                       <p className='text-center'>Enter Your Profile Details to Login</p>
                      <form onSubmit={lockin}>
                       

                    
                        <div className="mb-3">
                          <label className="fw-semibold">Email</label>
                          <input
                            onChange={handleChange}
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
                    onChange={handleChange}
                    type={show ? "text" : "password"}
                    className="form-control"
                    name="password"
                    placeholder="Enter password"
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
                                    Login
                                  </button>
                                )
                }

                      </form>
                       <div style={{marginTop:"10px"}}>
                          Don't have an account ?<Link to="/log">Registered Now</Link>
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
export default SignIn
