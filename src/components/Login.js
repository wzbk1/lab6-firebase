import React, { useState } from 'react';
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from '../firebase';
import { Link, useNavigate } from 'react-router-dom';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    signInWithEmailAndPassword(auth, email, password)
      .then((userCredential) => {
        setSuccess('Użytkownik zalogowany: ' + userCredential.user.email);
        setTimeout(() => navigate('/guestbook'), 1000);
      })
      .catch((error) => {
        if (error.code === 'auth/user-not-found') setError('Nie znaleziono użytkownika.');
        else if (error.code === 'auth/wrong-password') setError('Nieprawidłowe hasło.');
        else if (error.code === 'auth/invalid-email') setError('Nieprawidłowy adres email.');
        else if (error.code === 'auth/invalid-credential') setError('Nieprawidłowy email lub hasło.');
        else setError('Błąd logowania: ' + error.message);
      });
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h2 className="mb-4">Logowanie</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {success && <div className="alert alert-success">{success}</div>}
      <form onSubmit={handleLogin}>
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
            placeholder="Hasło"
            required
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">Zaloguj</button>
      </form>
      <p className="mt-3 text-center">
        Nie masz konta? <Link to="/register">Zarejestruj się</Link>
      </p>
    </div>
  );
}

export default Login;