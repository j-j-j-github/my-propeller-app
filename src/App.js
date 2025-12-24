import logo from './logo.svg';
import './App.css';
import React, { useState } from 'react';
import { TextField, Button, Snackbar } from '@mui/material';
import { validateEmail, validatePassword } from './utils/validation';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header>
    </div>
  );

function LoginForm() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({ email: false, password: false });
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const isEmailValid = validateEmail(email);
    const isPasswordValid = validatePassword(password);

    setErrors({
      email: !isEmailValid,
      password: !isPasswordValid
    });

    if (isEmailValid && isPasswordValid) {
      setShowSuccess(true);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <TextField
        label="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        error={errors.email}
        helperText={errors.email ? "Please enter a valid email." : ""}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        error={errors.password}
        helperText={errors.password ? "Must be 8+ chars with Upper, Lower, Number, and Special char." : ""}
        fullWidth
        margin="normal"
      />
      <Button type="submit" variant="contained">Submit</Button>
      
      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
        message="Validation Passed!"
      />
    </form>
  );
}
}

export default App;
