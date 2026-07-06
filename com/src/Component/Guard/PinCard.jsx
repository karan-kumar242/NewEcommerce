import { useEffect,useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import firebaseAppConfig from "../../util/firebase-config"
import { getAuth,onAuthStateChanged } from "firebase/auth"

const auth=getAuth(firebaseAppConfig);

const PinCard = () => {
    const[session,setSession]=useState(null);
    useEffect(()=>{
        onAuthStateChanged(auth,(user)=>{
          if(user){
             setSession(user)
          }
          else{
             setSession(false);
          }
        })
    },[])

    if(session==null){
      return   <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary"></div>
      </div>
    }
    if(session){
      return  <Navigate to="/"/>
    }

  return <Outlet/>
    
  
}

export default PinCard