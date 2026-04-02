import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {

  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [details, setDetails] = useState([])

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Save customer in localStorage
    localStorage.setItem("customer", JSON.stringify(form));
    localStorage.setItem("customer", JSON.stringify(details));
    window.dispatchEvent(new Event("login"));

    // Redirect to home
    navigate("/");
  };

  return (
    <div className="container mt-5">
      <div className="col-md-4 mx-auto card p-4 shadow">

        <h3 className="text-center mb-3">Customer Login</h3>

        <form onSubmit={handleSubmit}>

   <input  type="text"  name="name"  placeholder="Enter Name"  className="form-control mb-2"  onChange={handleChange}  required/>

  <input type="email"  name="email"  placeholder="Enter Email"  className="form-control mb-2"  onChange={handleChange}  required/>

 <input type="password" name="password"   placeholder="Enter Password"   className="form-control mb-3"   onChange={handleChange}   required />

          <button className="btn btn-success w-100">
            Login
          </button>

        </form>

      </div>
    </div>
  );
};

export default LoginPage;