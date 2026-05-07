import React, { useState } from 'react';
import { Search } from 'lucide-react';

function SearchBar({ onSearch }) {
  const [query, setQuery] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (query.trim()) {
      onSearch(query);
    }
  }

  return (
    <form className="search-container" onSubmit={handleSubmit}>
      <input 
        type="text" 
        className="search-input" 
        placeholder="Rechercher une ville..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <button type="submit" className="search-btn">
        <Search size={20} />
      </button>
    </form>
  );
}

export default SearchBar;
