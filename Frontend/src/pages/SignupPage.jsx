// src/pages/SignupPage.jsx

import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const SignupPage = () => {
  const [formData, setFormData] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3000/api/auth/signup", formData);
      if (res.status === 201) {
        toast.success("Signup Successful! Please log in.");
        navigate("/login");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Signup Failed");
    }
  };

  return (
     <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="w-full max-w-md p-8 space-y-6 bg-white rounded-lg shadow-md">
        <h2 className="text-2xl font-bold text-center">Create an Account</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium">First Name</label>
            <input type="text" name="firstName" onChange={handleChange} required className="w-full px-3 py-2 mt-1 border rounded-md"/>
          </div>
          <div>
            <label className="block text-sm font-medium">Last Name</label>
            <input type="text" name="lastName" onChange={handleChange} required className="w-full px-3 py-2 mt-1 border rounded-md"/>
          </div>
          <div>
            <label className="block text-sm font-medium">Email</label>
            <input type="email" name="email" onChange={handleChange} required className="w-full px-3 py-2 mt-1 border rounded-md"/>
          </div>
          <div>
            <label className="block text-sm font-medium">Password</label>
            <input type="password" name="password" onChange={handleChange} required className="w-full px-3 py-2 mt-1 border rounded-md"/>
          </div>
          <button type="submit" className="w-full px-4 py-2 font-bold text-white bg-blue-600 rounded-md hover:bg-blue-700">Sign Up</button>
        </form>
      </div>
    </div>
  );
};

export default SignupPage;