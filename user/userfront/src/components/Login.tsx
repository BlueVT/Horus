// src/components/Login.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '@/api/users/auth/login/loginUser';
import Logo from "./logo.png";

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const { access, refresh } = await loginUser(email, password);
      localStorage.setItem('accessToken', access);
      localStorage.setItem('refreshToken', refresh);
      navigate('/feed');
    } catch (err: any) {
      setError('Login failed. Check your email and password.');
    }
  };

  return (
    <div
  style={{
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',  
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8D6B7',
    padding: '2rem',
  }}
>
  {/* Logo */}
  <img
    src={Logo}
    alt="App Logo"
    style={{
      width: '140px',
      marginBottom: '1.5rem',
      transition: 'transform 0.3s ease',  
      cursor: 'pointer', 
    }}
    onMouseOver={(e) => (e.currentTarget.style.transform = 'scale(1.05)')}
    onMouseOut={(e) => (e.currentTarget.style.transform = 'scale(1)')}
  />

  {/* White box */}
  <div
    style={{
      width: '100%',
      maxWidth: '500px',
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '12px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
    }}
  >
    <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem', textAlign: 'center' }}>
      Welcome Back
    </h2>


        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{
              padding: '0.75rem',
              fontSize: '1rem',
              borderRadius: '6px',
              border: '1px solid #ccc',
            }}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              padding: '0.75rem',
              fontSize: '1rem',
              borderRadius: '6px',
              border: '1px solid #ccc',
            }}
          />

          {error && (
            <p style={{ color: 'red', marginTop: '-0.5rem', fontSize: '0.9rem' }}>{error}</p>
          )}

          <button
            type="submit"
            style={{
              backgroundColor: 'black',
              color: 'white',
              padding: '0.75rem',
              fontSize: '1rem',
              borderRadius: '6px',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Log In
          </button>
        </form>

        <p style={{ marginTop: '0.5rem', textAlign: 'center' }}>
  <button
    onClick={() => navigate('/forgot-password')}
    style={{
      color: '#007bff',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontSize: '0.9rem',
      textDecoration: 'underline',
    }}
  >
    Forgot password?
  </button>
</p>

        <p style={{ marginTop: '1rem', textAlign: 'center' }}>
          Don’t have an account?{' '}
          <button
            onClick={() => navigate('/signup')}
            style={{
              color: '#c05700',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 'bold',
            }}
          >
            Sign Up
          </button>
        </p>
      </div>
    </div>
  );
};

export default Login;
