import React, { useState, useEffect } from "react";
import { FaPlus, FaTimes, FaPlusCircle, FaTrash, FaEdit } from "react-icons/fa";
import firebaseAppConfig from "../../util/firebase-config";
import {
  getFirestore,
  addDoc,
  collection,
  getDocs,
} from "firebase/firestore";
import {
  getStorage,
  ref,
  uploadBytes,
  getDownloadURL,
} from "firebase/storage";
import Swal from "sweetalert2";

const db = getFirestore(firebaseAppConfig);
const storage = getStorage(firebaseAppConfig);

const Product = () => {
  const model = {
    title: "",
    price: "",
    description: "",
    discount: "",
    image: "",
  };

  const [products, setProducts] = useState([]);
  const [productForm, setProductForm] = useState(model);
  const [productModal, setProductModal] = useState(false);
  const [editIndex, setEditIndex] = useState(null);

  
  const fetchProducts = async () => {
    const snapshot = await getDocs(collection(db, "products"));
    const temp = [];
    snapshot.forEach((doc) => {
      temp.push(doc.data());
    });
    setProducts(temp);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  
  const handleProductForm = (e) => {
    const { name, value } = e.target;
    setProductForm({
      ...productForm,
      [name]: value,
    });
  };

  
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    try {
      const storageRef = ref(
        storage,
        "products/" + Date.now() + file.name
      );
      await uploadBytes(storageRef, file);

      const url = await getDownloadURL(storageRef);

      setProductForm({
        ...productForm,
        image: url,
      });

      Swal.fire("Success", "Image uploaded!", "success");
    } catch (err) {
      Swal.fire("Error", err.message, "error");
    }
  };
  const createProduct = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "products"), productForm);

      setProductForm(model);
      setProductModal(false);
      fetchProducts();

      Swal.fire("Success", "Product Added!", "success");
    } catch (err) {
      Swal.fire("Error", err.message, "error");
    }
  };

  
  const deleteProduct = (index) => {
    const updated = products.filter((_, i) => i !== index);
    setProducts(updated);
  };

  
  const editProduct = (index) => {
    setProductForm(products[index]);
    setEditIndex(index);
    setProductModal(true);
  };

  return (
    <div className="container mt-4">
      
      <div className="d-flex justify-content-between mb-3">
        <h3>Products</h3>
        <button
          className="btn btn-primary"
          onClick={() => setProductModal(true)}
        >
          <FaPlus /> Add Product
        </button>
      </div>

      
      <div className="row">
        {products.map((item, index) => (
          <div className="col-md-3 mb-4" key={index}>
            <div className="card shadow-sm">
              <img
                src={item.image || "https://via.placeholder.com/150"}
                className="card-img-top"
                alt="product"
                style={{ height: "180px", objectFit: "cover" }}
              />

              <div className="card-body">
                <h6>{item.title}</h6>
                <p className="small text-muted">{item.description}</p>

                <div className="d-flex justify-content-between">
                  <span>₹{item.price}</span>
                  <span className="text-danger">
                    {item.discount}% OFF
                  </span>
                </div>

                <div className="mt-2 d-flex gap-2">
                  <button
                    className="btn btn-sm btn-info"
                    onClick={() => editProduct(index)}
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => deleteProduct(index)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      
      {productModal && (
        <div className="position-fixed top-0 start-0 w-100 vh-100 bg-dark bg-opacity-75 d-flex justify-content-center align-items-center">
          <div className="card w-50">
            <div className="card-header d-flex justify-content-between">
              <h5>Add Product</h5>
              <FaTimes
                style={{ cursor: "pointer" }}
                onClick={() => setProductModal(false)}
              />
            </div>

            <div className="card-body">
              <form onSubmit={createProduct}>
                <input
                  type="file"
                  className="form-control mb-2"
                  onChange={handleImageChange}
                />

                <input
                  type="text"
                  name="title"
                  className="form-control mb-2"
                  placeholder="Title"
                  value={productForm.title}
                  onChange={handleProductForm}
                />

                <input
                  type="number"
                  name="price"
                  className="form-control mb-2"
                  placeholder="Price"
                  value={productForm.price}
                  onChange={handleProductForm}
                />

                <input
                  type="number"
                  name="discount"
                  className="form-control mb-2"
                  placeholder="Discount"
                  value={productForm.discount}
                  onChange={handleProductForm}
                />

                <textarea
                  name="description"
                  className="form-control mb-2"
                  placeholder="Description"
                  value={productForm.description}
                  onChange={handleProductForm}
                />

                <button className="btn btn-success w-100">
                  <FaPlusCircle /> Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Product;