import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase';
import { Link } from 'react-router-dom';

function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    createUserWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        setSuccess('Użytkownik zarejestrowany: ' + userCredential.user.email);
      })
      .catch((error) => {
        if (error.code === 'auth/email-already-in-use') setError('Ten email jest już zajęty.');
        else if (error.code === 'auth/invalid-email') setError('Nieprawidłowy adres email.');
        else if (error.code === 'auth/weak-password') setError('Hasło musi mieć min. 6 znaków.');
        else setError('Błąd rejestracji: ' + error.message);
      });
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h2 className="mb-4">Rejestracja</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      <form onSubmit={handleRegister}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Hasło</label>
          <input
            type="password"
            className="form-control"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Hasło (min. 6 znaków)"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">Zarejestruj</button>
      </form>
      <p className="mt-3 text-center">
        Masz już konto? <Link to="/login">Zaloguj się</Link>
      </p>
    </div>
  );
}

export default Register;