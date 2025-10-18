import React, { useRef, useState } from 'react';

const Login = ({ onLogin, onSwitchToRegister }) => {
  const usernameRef = useRef();
  const passwordRef = useRef();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e) => {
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
      await onLogin(username, password);
    } catch (error) {
      alert('Login failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="forum-auth">
      <h2>Forum Login</h2>
      <form onSubmit={handleLogin} className="login-form">
        <input 
          type="text" 
          ref={usernameRef} 
          placeholder="Username" 
          required
        />
        <input 
          type="password" 
          ref={passwordRef} 
          placeholder="Password" 
          required
        />
        <button type="submit" disabled={isLoading} className="login-btn">
          {isLoading ? 'Logging in...' : 'Login'}
        </button>
        <p>
          Don't have an account? 
          <button 
            type="button"
            onClick={onSwitchToRegister} 
            className="switch-btn"
          >
            Register
          </button>
        </p>
      </form>
    </div>
  );
};

export default Login;