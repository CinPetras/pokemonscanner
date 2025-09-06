import React, { useState } from 'react';

function App() {
  const [query, setQuery] = useState('');
  const [card, setCard] = useState(null);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    try {
      const res = await fetch(`/api/recognize?name=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error('API request failed');
      const data = await res.json();
      setCard(data);
      setError(null);
    } catch (err) {
      setError(err.message);
      setCard(null);
    }
  };

  return (
    <div style={{ fontFamily: 'sans-serif', padding: '20px' }}>
      <h1>Pokémon Card Scanner</h1>
      <input
        type="text"
        placeholder="Enter card name"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button onClick={handleSearch}>Check Price</button>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {card && (
        <div style={{ marginTop: '20px' }}>
          <h2>{card.name}</h2>
          <img src={card.imageUrl} alt={card.name} width="200" />
          <p>Price: ${card.price}</p>
        </div>
      )}
    </div>
  );
}

export default App;