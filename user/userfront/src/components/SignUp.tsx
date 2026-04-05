// src/components/SignUp.tsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '@/api/users/auth/signup/registerUser';
import Logo from "./logo.png";

const SignUp: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await registerUser({ email, password, name: email.split('@')[0] });
      alert('Account created successfully!');
      navigate('/login');
    } catch (err: any) {
      const backendError = err.response?.data;
      if (backendError?.email) {
        setError(backendError.email[0]);
      } else if (backendError?.non_field_errors) {
        setError(backendError.non_field_errors[0]);
      } else {
        setError('Registration failed.');
      }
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
      Create Account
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
            placeholder="Create Password"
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
            Continue
          </button>
        </form>

        <p style={{ marginTop: '1rem', textAlign: 'center' }}>
          Already have an account?{' '}
          <button
            onClick={() => navigate('/login')}
            style={{ color: '#c05700', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
