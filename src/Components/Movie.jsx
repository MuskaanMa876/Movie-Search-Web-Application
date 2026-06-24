import React, { useState } from "react";

function Movie() {
  const [movie, setMovie] = useState(null);
  const [search, setSearch] = useState("");

  const API_KEY = "your_api_key_here"; // replace with your OMDb API key

  const fetchMovie = async () => {
    const response = await fetch(`https://www.omdbapi.com/?t=${search}&apikey=${API_KEY}`);
    const data = await response.json();
    setMovie(data);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>🎬 Movie Info App</h2>
      
      {/* Input box to search movie */}
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Enter movie name"
        style={{ padding: "8px", width: "250px", marginRight: "10px" }}
      />
      <button onClick={fetchMovie}>Search</button>

      {/* Show movie info */}
      {movie && movie.Response !== "False" ? (
        <div style={{ marginTop: "20px" }}>
          <h3>{movie.Title} ({movie.Year})</h3>
          <img src={movie.Poster} alt={movie.Title} style={{ width: "200px" }} />
          <p><b>Genre:</b> {movie.Genre}</p>
          <p><b>Actors:</b> {movie.Actors}</p>
          <p><b>Plot:</b> {movie.Plot}</p>
          <p><b>IMDB Rating:</b> {movie.imdbRating}</p>
        </div>
      ) : (
        movie && <p>❌ Movie not found!</p>
      )}
    </div>
  );
}

export default Movie;
