
import React from 'react';
import {useForm} from "react-hook-form"

import { useNavigate } from 'react-router-dom';

const Signup = ({ isOpen, onClose, onSwitch }) => {
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm();

  // Agar open nahi hai toh kuch render mat karo
  if (!isOpen) return null;

   const onSubmit=(data)=>{
      console.log("");
      console.log(data);
      alert("Signup Successful! Check Console.");
      onClose();
    }
  

  // Inline Styles taaki CSS file ki zaroorat na pade
  const overlayStyle = {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    display: 'flex',
    justifyContent: 'center',
    alignitems: 'center',
    zIndex: 10000, // Sabse upar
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

  const handleClose = () => {
    onClose();      // Modal band karega
    navigate("/");  // Home par le jayega (Routing fix)
  };

  return (
    <div style={overlayStyle}>
      <div style={modalBoxStyle} className="modal-box">
        <button 
          onClick={handleClose}
          style={{ position: 'absolute', top: '15px', right: '15px', border: 'none', background: 'none', fontSize: '20px', cursor: 'pointer' }}
        >
          ✕
        </button>
        
        <h2 style={{marginTop: 0}}>Signup</h2>
        
        <form onSubmit={handleSubmit(onSubmit)}>
          <div style={{marginBottom: '15px'}}>
            <label style={{display: 'block', marginBottom: '5px'}}>Full Name</label>
            <input {...register("fullname", { required: "Name is required" })} type="text" placeholder="Enter full name" style={{width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc'}} required />
              {errors.fullname && <span style={{color: 'red', fontSize: '12px'}}>{errors.fullname.message}</span>}
          </div>
        
          
          <div style={{marginBottom: '15px'}}>
            <label style={{display: 'block', marginBottom: '5px'}}>Email</label>
            <input {...register("email", { required: "Email is required" })} type="email" placeholder="Enter email" style={{width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc'}} required />
            {errors.email && <span style={{color: 'red', fontSize: '12px'}}>{errors.email.message}</span>}
          </div>

          <div style={{marginBottom: '20px'}}>
            <label style={{display: 'block', marginBottom: '5px'}}>Password</label>
            <input  {...register("password", { 
                required: "Password is required", 
                minLength: { value: 6, message: "Min length is 6" } 
              })} type="password" placeholder="Enter password" style={{width: '100%', padding: '10px', borderRadius: '5px', border: '1px solid #ccc'}} required />
              {errors.password && <span style={{color: 'red', fontSize: '12px'}}>{errors.password.message}</span>}
          </div>

          <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
            <button className="pink-btn" style={{backgroundColor: '#E91E63', color: 'white', padding: '10px 25px', border: 'none', borderRadius: '5px', cursor: 'pointer'}}>
              Signup
            </button>
            <p style={{fontSize: '14px'}}>
              Registered? <span onClick={onSwitch} style={{color: '#2196F3', cursor: 'pointer', fontWeight: 'bold'}}>Login</span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;