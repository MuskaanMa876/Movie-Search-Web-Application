import React, { useState } from "react";

const API_KEY = "799b9aa3";

function App() {
  const [query, setQuery] = useState("");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchMovies = async () => {
    if (!query) return;
    setLoading(true);
    setError("");
    setMovies([]);

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`
      );
      const data = await response.json();
      if (data.Response === "True") {
        setMovies(data.Search);
      } else {
        setError(data.Error || "❌ No movies found. Try another keyword.");
      }
    } catch (err) {
      setError("⚠ Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1517602302552-471fe67acf66?auto=format&fit=crop&w=1740&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      {/* Search Section */}
      <div
        style={{
          textAlign: "center",
          backgroundColor: "rgba(0,0,0,0.6)",
          padding: "30px",
          borderRadius: "15px",
          width: "90%",
          maxWidth: "600px",
          marginBottom: "30px",
        }}
      >
        <h1
          style={{
            fontSize: "2.5rem",
            fontWeight: "bold",
            color: "white",
            marginBottom: "20px",
          }}
        >
          🎬 Movie Info App
        </h1>

        <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && searchMovies()}
            placeholder="Search for a movie..."
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              width: "70%",
              outline: "none",
              fontSize: "1rem",
            }}
          />
          <button
            onClick={searchMovies}
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#1D4ED8",
              color: "white",
              cursor: "pointer",
              fontSize: "1rem",
            }}
          >
            Search
          </button>
        </div>

        {loading && <p style={{ color: "white", marginTop: "15px" }}>⏳ Loading...</p>}
        {error && <p style={{ color: "red", marginTop: "15px" }}>{error}</p>}
      </div>

      {/* Movies Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "20px",
          width: "100%",
          maxWidth: "1200px",
          marginBottom: "50px",
          overflowY: "auto",
          paddingBottom: "50px",
        }}
      >
        {movies.map((movie) => (
          <div
            key={movie.imdbID}
            style={{
              backgroundColor: "white",
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)",
              transition: "transform 0.2s",
            }}
          >
            <img
              src={
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/300x450?text=No+Image"
              }
              alt={movie.Title}
              style={{ width: "100%", height: "300px", objectFit: "cover" }}
            />
            <div style={{ padding: "10px" }}>
              <h2 style={{ fontWeight: "bold", fontSize: "1.1rem" }}>{movie.Title}</h2>
              <p style={{ color: "#555" }}>📅 {movie.Year}</p>
              <p style={{ color: "#777" }}>🎥 {movie.Type}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
