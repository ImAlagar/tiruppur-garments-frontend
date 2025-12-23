import React from 'react'
import { useNavigate } from 'react-router-dom';

const WholesalerLogin = () => {

  const navigate = useNavigate();

  const handleLogin = async (data) => {
    const res = await login(data);

    if (res.data.requiresOTP) {
      // show OTP UI
      return;
    }

    if (res.data.data.user.role !== "WHOLESALER") {
      alert("Wholesaler access only");
      return;
    }

    saveAuth(res.data.data);
    navigate("/wholesaler/dashboard");
  };

  return (
    <div>WholesalerLogin</div>
  )
}

export default WholesalerLogin