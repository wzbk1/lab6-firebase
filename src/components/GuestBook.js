import React, { useState, useEffect } from 'react';
import { getDatabase, ref, push, onValue, remove } from "firebase/database";
import { useAuth } from '../contexts/AuthContext';

function GuestBook() {
  const [entries, setEntries] = useState([]);
  const [nick, setNick] = useState('');
  const [message, setMessage] = useState('');
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('date');
  const { currentUser } = useAuth();

  useEffect(() => {
    const db = getDatabase();
    const entriesRef = ref(db, 'guestbook/entries');
    onValue(entriesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const list = Object.entries(data).map(([key, value]) => ({
          id: key,
          ...value
        }));
        setEntries(list);
      } else {
        setEntries([]);
      }
    });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nick || !message) return;
    const db = getDatabase();
    const entriesRef = ref(db, 'guestbook/entries');
    push(entriesRef, { nick, message, timestamp: Date.now() });
    setNick('');
    setMessage('');
  };

  const handleDelete = (id) => {
    const db = getDatabase();
    remove(ref(db, `guestbook/entries/${id}`));
  };

  const sorted = [...entries].sort((a, b) => {
    if (sortBy === 'date') return b.timestamp - a.timestamp;
    return a.nick.localeCompare(b.nick);
  });

  const totalPages = Math.ceil(sorted.length / pageSize);
  const paginated = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div className="container mt-4">
      <h2>Księga Gości</h2>

      <form onSubmit={handleSubmit} className="mb-4">
        <div className="mb-2">
          <input
            type="text"
            className="form-control"
            value={nick}
            onChange={(e) => setNick(e.target.value)}
            placeholder="Nick"
            required
          />
        </div>
        <div className="mb-2">
          <textarea
            className="form-control"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Wiadomość"
            rows={3}
            required
          />
        </div>
        <button type="submit" className="btn btn-success">Dodaj wpis</button>
      </form>

      <div className="d-flex gap-3 mb-3 align-items-center">
        <div>
          <label className="me-2">Sortuj:</label>
          <select className="form-select d-inline w-auto" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
            <option value="date">Data</option>
            <option value="nick">Nick</option>
          </select>
        </div>
        <div>
          <label className="me-2">Wpisów na stronę:</label>
          {[10, 20, 30].map(n => (
            <button
              key={n}
              className={`btn btn-sm me-1 ${pageSize === n ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => { setPageSize(n); setCurrentPage(1); }}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      {paginated.map((entry) => (
        <div key={entry.id} className="card mb-2 p-3">
          <div className="d-flex justify-content-between align-items-start">
            <div>
              <strong>{entry.nick}</strong>
              <span className="text-muted ms-2" style={{ fontSize: '0.8rem' }}>
                {new Date(entry.timestamp).toLocaleString()}
              </span>
              <p className="mb-0 mt-1">{entry.message}</p>
            </div>
            <button
              className="btn btn-danger btn-sm"
              onClick={() => handleDelete(entry.id)}
            >
              USUŃ
            </button>
          </div>
        </div>
      ))}

      <div className="d-flex gap-2 mt-3">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={`btn btn-sm ${currentPage === i + 1 ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

export default GuestBook;