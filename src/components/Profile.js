import React, { useState } from 'react';
import { updateProfile } from 'firebase/auth';
import { auth } from '../firebase';
import { useAuth } from '../contexts/AuthContext';

function Profile() {
  const { currentUser } = useAuth();
  const [displayName, setDisplayName] = useState(currentUser?.displayName || '');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleUpdate = (e) => {
    e.preventDefault();
    updateProfile(auth.currentUser, { displayName })
      .then(() => setSuccess('Profil zaktualizowany!'))
      .catch((err) => setError('Błąd: ' + err.message));
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '400px' }}>
      <h2>Profil</h2>
      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-danger">{error}</div>}
      <p><strong>Email:</strong> {currentUser?.email}</p>
      <form onSubmit={handleUpdate}>
        <div className="mb-3">
          <label className="form-label">Imię i nazwisko</label>
          <input
            type="text"
            className="form-control"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            placeholder="Imię i nazwisko"
          />
        </div>
        <button type="submit" className="btn btn-primary w-100">Zapisz</button>
      </form>
    </div>
  );
}

export default Profile;