import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../css/Login.css';
import GlassCard from '../components/glasscard';
import Input from '../components/input';
import Button from '../components/button';

const Login = ({ setUserData }) => {
  const [form, setForm] = useState({ name: '', phone: '' });
  const navigate = useNavigate();

  //사용자입력
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };
//로그인 조건(전화번호)
  const handleLogin = () => {
    const purePhone = form.phone.replace(/[^0-9]/g, "");
    
    if (purePhone.length !== 11) {
      alert("Please enter PHONE NUMBER. (전화번호를 입력해 주세요)");
      return;
    }

    setUserData(form);
    navigate('/write');
  };

  return (
    <div className="login-container">
      <GlassCard>
        <h1 className="login-title">Login</h1>
        
        <div className="login-input-group">
          <Input 
            name="phone"
            placeholder="Phone Number" 
            onChange={handleChange}
          />
          <Input 
            name="name"
            placeholder="Name" 
            onChange={handleChange}
          />
        </div>
        <Button onClick={handleLogin}>
          Sign in
        </Button>

        <p className="login-footer">Let's Send</p>
      </GlassCard>
    </div>
  );
};

export default Login;