// src/pages/DashboardPage.jsx

import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

const DashboardPage = () => {
  const { token } = useAuth();
  const [userData, setUserData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const res = await axios.get("http://localhost:3000/api/user/me");
        setUserData(res.data.data.user);
      } catch (err) {
        setError("Failed to fetch user data. Please try logging in again.");
      }
    };
    if (token) {
      fetchUserData();
    }
  }, [token]);

  return (
    <div className="container mx-auto mt-10 p-5">
      <h1 className="text-3xl font-bold mb-5">Dashboard</h1>
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-semibold mb-3">Welcome!</h2>
        {error && <p className="text-red-500">{error}</p>}
        {userData ? (
          <div>
            <p><strong>First Name:</strong> {userData.firstName}</p>
            <p><strong>Last Name:</strong> {userData.lastName}</p>
            <p><strong>Email:</strong> {userData.email}</p>
          </div>
        ) : (
          !error && <p>Loading user data...</p>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;