import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link, Navigate } from 'react-router-dom';
import { signOut } from 'firebase/auth';
import { auth } from './firebase';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Register from './components/Register';
import Login from './components/Login';
import GuestBook from './components/GuestBook';
import PrivateRoute from './components/PrivateRoute';
import Profile from './components/Profile';

function NavBar() {
  const { currentUser } = useAuth();
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
      <span className="navbar-brand">📖 App</span>
      <div className="d-flex gap-3">
        {!currentUser && <Link className="nav-link text-white" to="/register">Rejestracja</Link>}
        {!currentUser && <Link className="nav-link text-white" to="/login">Logowanie</Link>}
        {currentUser && <Link className="nav-link text-white" to="/guestbook">Księga gości</Link>}
        {currentUser && <Link className="nav-link text-white" to="/profile">Profil</Link>}
        {currentUser && (
          <button className="btn btn-outline-light btn-sm" onClick={() => signOut(auth)}>
            Wyloguj ({currentUser.email})
          </button>
        )}
      </div>
    </nav>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <NavBar />
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/guestbook" element={<PrivateRoute><GuestBook /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
          <Route path="/" element={<div className="container mt-5"><h3>Witaj! Zaloguj się lub zarejestruj.</h3></div>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;