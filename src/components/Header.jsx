import React, { useState } from 'react';
import './Header.css';

const Header = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSearch=()=>{
    if(query.trim()=="")return;
    onSearch(query);
  };
  return (
    <header className="header">
      <div className="left-section">
        {/* Logo */}
        <div className="logo">
          <span className="logo-icon">🍳</span>
          <h2>Recipe Finder</h2>
        </div>

        {/* Search Bar */}
        <div className="search-box">
          <input type="text" placeholder="Search recipes..." 
          value={query}
          onChange={(e)=> setQuery(e.target.value)}/>
          <button onClick={handleSearch}>Search</button>
        </div>
      </div>
    </header>
  );
};

export default Header;
