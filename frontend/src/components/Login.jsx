import React from 'react';
import {useForm} from "react-hook-form"
const Login = ({ isOpen, onClose, onSwitch }) => {
  // Agar modal open nahi hai toh kuch render mat karo
  if (!isOpen) return null;

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit=(data)=>{
    console.log("");
    console.log(data);
    alert("Signup Successful! Check Console.");
    onClose();
  }

  // Inline Styles for centering and overlay
  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0, 0, 0, 0.7)', // Dark background
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10000, // Sabse upar dikhega
  };

  const modalBoxStyle = {
    backgroundColor: 'white',
    padding: '40px',
    borderRadius: '12px',
    width: '400px',
    position: 'relative',
    boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
    color: '#333'
  };

  

  return (
    <div style={overlayStyle}>
      <div style={modalBoxStyle} className="modal-box">
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '15px', right: '15px', border: 'none', background: 'none', fontSize: '22px', cursor: 'pointer', color: '#333' }}
        >
          ✕
        </button>
        
        <h2 style={{ marginTop: 0, marginBottom: '20px' }}>Login</h2>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Email</label>
            <input 
              type="email" 
              {...register("email", { required: "Email is required" })}
              placeholder="Enter your email" 
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ccc', boxSizing: 'border-box' }} 
              required
            />
            {errors.email && <p style={{color: 'red'}}>{errors.email.message}</p>}
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={{ display: 'block', marginBottom: '5px', fontWeight: '500' }}>Password</label>
            <input 
              type="password" 
              {...register("password", { required: "Password is required" })}
              placeholder="Enter your password" 
              style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid #ccc', boxSizing: 'border-box' }} 
              required 

            />
            {errors.password && <p style={{color: 'red'}}>{errors.password.message}</p>}
           
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <button 
              className="pink-btn" 
              style={{ backgroundColor: '#E91E63', color: 'white', padding: '10px 30px', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '16px' }}
            >
              Login
            </button>
            <p style={{ fontSize: '14px', margin: 0 }}>
              Not registered? <span onClick={onSwitch} style={{ color: '#2196F3', cursor: 'pointer', fontWeight: 'bold' }}>Signup</span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;