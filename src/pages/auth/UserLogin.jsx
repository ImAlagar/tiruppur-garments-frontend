import React from 'react'
import { useNavigate } from 'react-router-dom';

const UserLogin = () => {
     const navigate = useNavigate()


    const handleLogin = async (data) => {
    const res = await login(data);

    if (res.data.data.user.role !== "CUSTOMER") {
      alert("Invalid user login");
      return;
    }

    saveAuth(res.data.data);
    navigate("/");
  };


  return (
    <div>UserLogin</div>
  )
}

export default UserLogin