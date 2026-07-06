import { useState,useEffect } from "react";
import MyLayout from "./MyLayout";
import firebaseAppConfig from "../util/firebase-config";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged,getAuth, updateProfile } from "firebase/auth";
import "bootstrap/dist/css/bootstrap.min.css";
import Swal from "sweetalert2"
import { FaMapMarkerAlt } from "react-icons/fa";
import {getFirestore,collection,addDoc,query, getDocs} from "firebase/firestore"
const auth=getAuth(firebaseAppConfig)
const db=getFirestore(firebaseAppConfig)
const Profile = () => {
   const navigate=useNavigate();
  const [image, setImg] = useState(null);
  const[session,setSession]=useState(null);
  const [isAddress,setIsAddress]=useState(false);
  const[formValue,setFormValue]=useState({
        fullname:(session && session.displayName)? session.displayName:"",
        email:"",
        mobile:""
        
  })
  const [addressFormValue,setAddressFormValue]= useState({
         area:"",
        city:"",
        state:"",
        country:"",
        pincode:"",
        userId:""
  })
  useEffect(()=>{
    onAuthStateChanged(auth,(user)=>{
      if(user){
        setSession(user);
      }
      else{
        setSession(false);
          navigate("/log");
      }
    })
  })

  useEffect(() => {
  const req = async () => {
    if (session) {
      // form update
      setFormValue(prev => ({
        ...prev,
        fullname: session.displayName || "",
        mobile: session.phoneNumber || ""
      }));

    
      setAddressFormValue(prev => ({
        ...prev,
        userId: session.uid
      }));

    
       const col=collection(db,"addresses")
       const q=query(col, where("userId","==",session.uid))
       const snapshot=getDocs(q)
       snapshot.forEach((doc)=>{
         doc.data();
       })
    }
  };

  req();
}, [session]);

  const handleFormValue=(e)=>{
      const input=e.target;
      const name=input.name;
      const value=input.value;
      setFormValue({
        ...formValue,
        [name]:value
      })
  }
  useEffect(() => {
  const savedImage = localStorage.getItem("profileImage");
  if (savedImage) {
    setImg(savedImage);
  }
}, []);

//  const handleImage = (e) => {
//    const file = e.target.files[0];

//    if (file) {
//     const imageUrl = URL.createObjectURL(file);
//     setImg(imageUrl);
//     localStorage.setItem("profileImage", imageUrl);
//   }
// };
const handleImage = (e) => {
  const file = e.target.files[0];

  if (file) {
    const reader = new FileReader();

    reader.onloadend = () => {
      setImg(reader.result);
      localStorage.setItem("profileImage", reader.result);
    };

    reader.readAsDataURL(file);
  }
};
  const handleAddressFormVal=(e)=>{
       const input=e.target
       const name=input.name
       const value=input.value
       setAddressFormValue({
            ...addressFormValue,
            [name]:value
       })

  }
   if (session === null) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary"></div>
      </div>
    );
  }
   const saveProfileInfo= async (e)=>{
      e.preventDefault();
    
      await updateProfile(auth.currentUser,{
        displayName:formValue.fullname,
        phoneNumber:Number(formValue.mobile)
      })
      new Swal({
        icon:"success",
        title:"Profile saved"
      })
      
   }
   const saveAddress= async (e)=>{
    try{
       e.preventDefault();
     const x= await addDoc(collection(db,"addresses"),addressFormValue)
     console.log(x);
     new Swal({
        icon:"success",
        title:"Address saved"
      })
    }
    catch(err){
      new Swal({
        icon:"error",
        title:"Failed",
        text:err.message
      })
    }
      
   }
 const updateAddress = async (e) => {
          try {
            e.preventDefault();

            Swal.fire({
              icon: "success",
              title: "Updated",
              text: "Address updated successfully!",
            });

          } catch (err) {
            Swal.fire({
              icon: "error",
              title: "Failed",
              text: err.message,
            });
          }
        };
  return (
    <MyLayout>
      <div className="container my-5">

        <div className="card shadow p-4 mx-auto" style={{ maxWidth: "800px" }}>
          
          {/* Heading */}
          <h2 className="fw-bold mb-3">👤 Profile</h2>
          <hr />

        
          <div className="text-center mb-4">
            <img
              src={image || "https://via.placeholder.com/150"}
              className="rounded-circle mb-3"
              style={{ width: "120px", height: "120px", objectFit: "cover" }}
              alt="profile"
            />

            <input
              type="file"
              className="form-control"
              accept="image/*"
              onChange={handleImage}
            />
          </div>

        
          <form onSubmit={saveProfileInfo}>
            <div className="row">

              
              <div className="col-12 col-md-6 mb-3">
                <label className="form-label">Full Name</label>
                <input 
                 onChange={handleFormValue}
                 name="fullname"
                type="text" className="form-control" placeholder="Enter full name" 
                 value={formValue.fullname}
                />
            
              </div>

          
              <div className="col-12 col-md-6 mb-3">
                <label className="form-label">Email</label>
                <input 
                readOnly
                disabled
                 onChange={handleFormValue}
                name="email"
                type="email" className="form-control" placeholder="Enter email" 
                value={session.email}
                />
              </div>

              
              <div className="col-12 col-md-6 mb-3">
                <label className="form-label">Mobile</label>
                <input 
                 onChange={handleFormValue}
                name="mobile"
                type="text" className="form-control" placeholder="Enter mobile number" 
                 value={formValue.mobile}
                />
              </div>

            


            </div>

          
            <div className="text-center mt-3">
              <button className="btn btn-primary px-5">
                Save Profile
              </button>
            </div>

          </form>
        </div>
      </div>

      <div className="container my-5">

        <div className="card shadow p-4 mx-auto" style={{ maxWidth: "800px" }}>
          
          {/* Heading */}
          <h2 className="fw-bold mb-3"> <FaMapMarkerAlt />Dilavery Address</h2>
          <hr />

        
        

        
          <form onSubmit={saveAddress}>
            <div className="row">

              <div className="col-12 mb-3">
                <label
                 
                className="form-label">Area / Street / Village</label>
                <input 
                  onChange={handleAddressFormVal}
                  required
                 name="area"
                type="text" className="form-control" placeholder="Enter address" 
                
                />
              </div>

              
              <div className="col-12 col-md-4 mb-3">
                <label className="form-label">City</label>
                <input 
                 onChange={handleAddressFormVal}
                 required
                name="city"
                type="text" className="form-control"
                
                 />
              </div>

        
              <div className="col-12 col-md-4 mb-3">
                <label className="form-label">State</label>
                <input
                  onChange={handleAddressFormVal}
                  required
                 name="state" 
                type="text" className="form-control"
                 
                 />
              </div>

              
              <div className="col-12 col-md-4 mb-3">
                <label className="form-label">Country</label>
                <input 
                required
                 onChange={handleAddressFormVal}
                name="country"
                type="text" className="form-control" 
                 
                />
              </div>

            
              <div className="col-12 col-md-6 mb-3">
                <label className="form-label">Pincode</label>
                <input 
                required
                 onChange={handleAddressFormVal}
                 name="pincode"
                type="text" className="form-control" 
                 
                />
              </div>


       {/* //firebase=authentication ,stroage, database text date. real time database video calling , firestore database fire store database live chat database
       //Server side language. node js , php,larvel, java, python */}

            </div>

          
            <div className="text-center mt-3 "style={{
               gap:"2px"
            }}>
            
                 <button className="btn btn-primary px-5 mx-2">
                Save 
              </button>
               
             
              
            </div>

          </form>
        </div>
      </div>
    </MyLayout>
  );
};

export default Profile;