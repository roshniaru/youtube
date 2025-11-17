import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (event) => {
    event.preventDefault();
    const correctPassword = "12345";

    if (password === correctPassword) {
    
      localStorage.setItem('userEmail', email.trim());
      navigate('/home');
    } else {
      alert("Invalid email or password");
    }
  }

  return (
    <div className='loginbox'>
      <form className='loginform' onSubmit={handleSubmit}>
        <label>
          Email
          <input
            type='email'
            placeholder='username@gmail.com'
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>

        <label>
          Password
          <input
            type="password"
            placeholder='Enter your password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>

        <button type='submit'>Sign in</button>
      </form>
    </div>
  );
}
