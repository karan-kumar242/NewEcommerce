import { Routes, Route } from 'react-router-dom';
import './App.css';

import Admin from './Component/Admin/Layout';
import NotFound from './Component/NotFound';
import Product from './Component/Admin/Product';
import Order from './Component/Admin/Order';
import Dash from './Component/Admin/Dash';
import Customer from './Component/Admin/Customer';
import Payment from './Component/Admin/Payment';
import Setting from './Component/Admin/Setting';

import Auth from './Component/Auth';
import Home from './Component/Home';
import Prodect from './Component/Prodect';
import Catogery from './Component/Catogery';
import Log from './Component/Log';
import Contact from './Component/Contact';
import SignIn from './Component/SignIn';
import PinCard from './Component/Guard/PinCard';
import Part from "./Component/Part"
import Profile from './Component/Profile';

import Electronic from './Component/Electronic';
import Fashion from './Component/Fashion';
import Mobile from './Component/Mobile';
import Laptop from './Component/Laptop';
import Books from './Component/Books';
import HomeApplication from './Component/HomeApplication';
import Furniture from './Component/Furniture';
import Toys from './Component/Toys';
import Sports from './Component/Sports';
import Clothes from './Component/Clothes';

import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function App() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/" element={<Home/>}/>
      <Route path="/prodect" element={<Prodect/>}/>
      <Route path="/category" element={<Catogery/>}/>
      <Route path="/part" element={<Part/>}/>
      <Route path="/profile" element={<Profile/>}/>

      {/* Category Routes */}
      <Route path="/electronic" element={<Electronic/>}/>
      <Route path="/fashion" element={<Fashion/>}/>
      <Route path="/mobile" element={<Mobile/>}/>
      <Route path="/laptop" element={<Laptop/>}/>
      <Route path="/books" element={<Books/>}/>
      <Route path="/home-appliances" element={<HomeApplication/>}/>
      <Route path="/furniture" element={<Furniture/>}/>
      <Route path="/toys" element={<Toys/>}/>
      <Route path="/sports" element={<Sports/>}/>
      <Route path="/clothes" element={<Clothes/>}/>

      {/* Protected Routes */}
      <Route element={<PinCard/>}>
        <Route path="/log" element={<Log/>}/>
        <Route path="/sig" element={<SignIn/>}/>
      </Route>

      <Route path="/contact" element={<Contact/>}/>
      <Route path="/auth" element={<Auth />} />

      {/* Admin Nested Routes */}
      <Route path="/admin" element={<Admin />}>
        <Route index element={<Dash />} />
        <Route path="dashboard" element={<Dash />} />
        <Route path="product" element={<Product />} />
        <Route path="order" element={<Order />} />
        <Route path="customer" element={<Customer />} />
        <Route path="payment" element={<Payment />} />
        <Route path="setting" element={<Setting />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;