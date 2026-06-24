import React from "react";

function SearchBar({ query, setQuery, searchMovies }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Enter movie name..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ padding: "10px", width: "250px" }}
      />
      <button
        onClick={searchMovies}
        style={{ padding: "10px 20px", marginLeft: "10px" }}
      >
        Search
      </button>
    </div>
  );
}

export default SearchBar;
