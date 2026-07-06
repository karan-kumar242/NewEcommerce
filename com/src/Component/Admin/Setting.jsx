import React, { useState } from "react";
import Swal from "sweetalert2";

const Setting = () => {
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [address, setAddress] = useState("");
  const [password, setPassword] = useState({
    oldPass: "",
    newPass: "",
  });

  const handleProfile = () => {
    if (!profile.name || !profile.email || !profile.phone) {
      Swal.fire("Error!", "All Profile fields are required", "error");
    } else {
      Swal.fire("Success!", "Profile Updated Successfully", "success");
    }
  };

  
  const handleAddress = () => {
    if (!address) {
      Swal.fire("Error!", "Address is required", "error");
    } else {
      Swal.fire("Saved!", "Address Saved Successfully", "success");
    }
  };

  
  const handlePassword = () => {
    if (!password.oldPass || !password.newPass) {
      Swal.fire("Error!", "All Password fields are required", "error");
    } else {
      Swal.fire("Updated!", "Password Changed Successfully", "success");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">⚙️ Account Settings</h2>

      <div className="row">
        
        <div className="col-md-6">
          <div className="card p-3 mb-4 shadow-sm">
            <h5>👤 Profile Info</h5>
            <input
              type="text"
              className="form-control mb-2"
              placeholder="Full Name"
              onChange={(e) =>
                setProfile({ ...profile, name: e.target.value })
              }
            />
            <input
              type="email"
              className="form-control mb-2"
              placeholder="Email"
              onChange={(e) =>
                setProfile({ ...profile, email: e.target.value })
              }
            />
            <input
              type="tel"
              className="form-control mb-2"
              placeholder="Phone"
              onChange={(e) =>
                setProfile({ ...profile, phone: e.target.value })
              }
            />
            <button onClick={handleProfile} className="btn btn-primary w-100">
              Update Profile
            </button>
          </div>
        </div>

      
        <div className="col-md-6">
          <div className="card p-3 mb-4 shadow-sm">
            <h5>📍 Address</h5>
            <textarea
              className="form-control mb-2"
              placeholder="Enter Address"
              onChange={(e) => setAddress(e.target.value)}
            ></textarea>
            <button onClick={handleAddress} className="btn btn-success w-100">
              Save Address
            </button>
          </div>
        </div>

      
        <div className="col-md-6">
          <div className="card p-3 mb-4 shadow-sm">
            <h5>🔒 Change Password</h5>
            <input
              type="password"
              className="form-control mb-2"
              placeholder="Old Password"
              onChange={(e) =>
                setPassword({ ...password, oldPass: e.target.value })
              }
            />
            <input
              type="password"
              className="form-control mb-2"
              placeholder="New Password"
              onChange={(e) =>
                setPassword({ ...password, newPass: e.target.value })
              }
            />
            <button onClick={handlePassword} className="btn btn-warning w-100">
              Update Password
            </button>
          </div>
        </div>

      
        <div className="col-md-6">
          <div className="card p-3 mb-4 shadow-sm">
            <h5>🔔 Notifications</h5>
            <div className="form-check">
              <input className="form-check-input" type="checkbox" />
              <label className="form-check-label">
                Email Notifications
              </label>
            </div>
            <div className="form-check">
              <input className="form-check-input" type="checkbox" />
              <label className="form-check-label">
                SMS Alerts
              </label>
            </div>
            <button
              onClick={() =>
                Swal.fire("Saved!", "Preferences Updated", "success")
              }
              className="btn btn-dark mt-3 w-100"
            >
              Save Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Setting;