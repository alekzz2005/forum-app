import React, { useRef, useState } from 'react';

const Register = ({ onRegister, onSwitchToLogin }) => {
  const usernameRef = useRef();
  const passwordRef = useRef();
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    const username = usernameRef.current.value;
    const password = passwordRef.current.value;

    if (!username || !password) {
      alert('Please enter both username and password');
      setIsLoading(false);
      return;
    }

    try {
      await onRegister(username, password);
    } catch (error) {
      alert('Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="forum-auth">
      <h2>Register New Account</h2>
      <form onSubmit={handleRegister} className="register-form">
        <input 
          type="text" 
          ref={usernameRef} 
          placeholder="Choose Username" 
          required
        />
        <input 
          type="password" 
          ref={passwordRef} 
          placeholder="Choose Password" 
          required
        />
        <button type="submit" disabled={isLoading} className="register-btn">
          {isLoading ? 'Registering...' : 'Register'}
        </button>
        <p>
          Already have an account? 
          <button 
            type="button"
            onClick={onSwitchToLogin} 
            className="switch-btn"
          >
            Login
          </button>
        </p>
      </form>
    </div>
  );
};

export default Register;