import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Payment = () => {

  const model = {
    image: "",
    fullname: "",
    email: "",
    mobileno: "",
    amount: "",
    date: ""
  };

  const [open, setOpen] = useState(false);
  const [paymentModal, setPaymentModal] = useState(model);

  const [payments, setPayments] = useState([
   
  ]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setPaymentModal({
      ...paymentModal,
      [name]: value
    });
  };

  
  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPaymentModal({
        ...paymentModal,
        image: URL.createObjectURL(file)
      });
    }
  };

  
  const handleSubmit = (e) => {
    e.preventDefault();

    const newPayment = {
      image: paymentModal.image || "https://i.pravatar.cc/40",
      customerName: paymentModal.fullname,
      email: paymentModal.email,
      mobile: paymentModal.mobileno,
      amount: paymentModal.amount,
      date: paymentModal.date
    };

    setPayments([...payments, newPayment]);

    setOpen(false);
    setPaymentModal(model); 
  };

  return (
    <div className="container-fluid">

      <div className="mb-3">
        <h3 className="fw-bold">Payment</h3>
        <button onClick={() => setOpen(true)} className="btn btn-primary">
          Add Payment
        </button>
      </div>

      
      {open && (
        <div style={{
          position: "fixed",
          top: 0, left: 0,
          width: "100%",
          height: "100vh",
          backgroundColor: "rgba(0,0,0,0.5)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center"
        }}>
          <div style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "10px",
            width: "400px"
          }}>

            <button onClick={() => setOpen(false)} className="btn btn-danger float-end">
              Close
            </button>

            <h4 className="text-center mb-3">Customer Details</h4>

          
            <form onSubmit={handleSubmit}>
              <input type="file" name="image" onChange={handleImage} className="form-control mb-2" />

              <input type="text" name="fullname" value={paymentModal.fullname}
                onChange={handleChange} className="form-control mb-2" placeholder="Name" />

              <input type="tel" name="mobileno" value={paymentModal.mobileno}
                onChange={handleChange} className="form-control mb-2" placeholder="Mobile" />

              <input type="email" name="email" value={paymentModal.email}
                onChange={handleChange} className="form-control mb-2" placeholder="Email" />

              <input type="number" name="amount" value={paymentModal.amount}
                onChange={handleChange} className="form-control mb-2" placeholder="Amount" />

              <input type="date" name="date" value={paymentModal.date}
                onChange={handleChange} className="form-control mb-3" />

              <button type="submit" className="btn btn-success w-100">
                Submit
              </button>
            </form>

          </div>
        </div>
      )}

      
      <div className="table-responsive">
        <table className="table table-bordered table-hover align-middle">

          <thead className="table-dark">
            <tr>
              <th>Customer</th>
              <th>Email</th>
              <th>Mobile</th>
              <th>Amount</th>
              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {payments.map((item, index) => (
              <tr key={index}>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <img src={item.image} alt=""
                      style={{ width: 40, height: 40, borderRadius: "50%" }} />
                    <div>
                      <div>{item.customerName}</div>
                      <small>{item.email}</small>
                    </div>
                  </div>
                </td>
                <td>{item.email}</td>
                <td>{item.mobile}</td>
                <td>₹{item.amount}</td>
                <td>{item.date}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default Payment;