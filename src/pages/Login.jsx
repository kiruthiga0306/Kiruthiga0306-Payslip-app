import React from 'react';
import { useNavigate } from 'react-router-dom';
export default function Login(){
  const nav = useNavigate();
  return (
    <div className="login-hero">
      <div className="left-illustration">
        <img src="/images/login illustration.png" alt="hero" />
      </div>
      <div className="login-card">
        <h2> Hello, Welcome Back!</h2>
        <p style={{color:'#222',marginBottom:8}}>Login to continue</p>
        <div className="input-group">
        <img src="/images/user icon.png" className="input-icon" alt="" />
          <input placeholder="Username/Email" />
        </div>
        <div className="input-group">
        <img src="/images/password icon.png" className="input-icon" alt="" />
          <input placeholder="Password" type="password" />
        </div>
        <div className="remember-row">
        <img src="/images/radio button on icon.png" className="radio-icon" alt="" />
          <span>Remember me</span>
          <span className="forgot">Forgot Password?</span>
        </div>
        <div style={{marginTop:12}}>
          <button onClick={() => nav('/form')} className="btn-primary">Login</button>
        </div>
      </div>
    </div>
  );
}