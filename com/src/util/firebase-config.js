
import { initializeApp } from "firebase/app";


const firebaseConfig = {
  apiKey: "AIzaSyBUeHE5k8v_RCMPdht0KqskdVm22SvVCus",
  authDomain: "shoop-70de4.firebaseapp.com",
  projectId: "shoop-70de4",
  storageBucket: "shoop-70de4.firebasestorage.app",
  messagingSenderId: "426981984744",
  appId: "1:426981984744:web:930e5178484ab0ad6ebc5d",
  measurementId: "G-1Y89KRC4KC"
};

const firebaseAppConfig = initializeApp(firebaseConfig);
export default firebaseAppConfig