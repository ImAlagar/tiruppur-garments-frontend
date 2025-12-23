import React from 'react'
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
      const navigate = useNavigate();

  const handleLogin = async (data) => {
    const res = await login(data);

    if (res.data.data.user.role !== "ADMIN") {
      alert("Admin access only");
      return;
    }

    saveAuth(res.data.data);
    navigate("/admin/dashboard");
  };
  
  return (
    <div>AdminLogin</div>
  )
}

export default AdminLogin