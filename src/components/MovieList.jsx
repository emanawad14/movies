import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import MovieCard from "./MovieCard";
import MovieForm from "./MovieForm";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

import { faStar } from '@fortawesome/free-solid-svg-icons';

  import {  faTrash } from '@fortawesome/free-solid-svg-icons';
function MovieList() {
  const [movies, setMovies] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:3000/movies")
      .then(res => setMovies(res.data));
  }, []);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/movies/${id}`);
    setMovies(prev => prev.filter(m => m.id !== id));
  };

  const handleEdit = (movie) => {
    setSelectedMovie(movie);
    setShowForm(true);
  };

  const handleAdd = (newMovie) => {
    setMovies(prev => [...prev, newMovie]);
  };

  const handleUpdate = (updatedMovie) => {
    setMovies(prev =>
      prev.map(m => (m.id === updatedMovie.id ? updatedMovie : m))
    );
  };

  const handleRemoveRatings = async () => {
    const updated = await Promise.all(
      movies.map(async (movie) => {
        const res = await axios.put(
          `http://localhost:3000/movies/${movie.id}`,
          { ...movie, rating: 0 }
        );
        return res.data;
      })
    );
    setMovies(updated);
  };


  const totalMovies = useMemo(() => movies.length, [movies]);

  const averageRating = useMemo(() => {
    if (movies.length === 0) return 0;
    const sum = movies.reduce((acc, m) => acc + (m.rating || 0), 0);
    return (sum / movies.length).toFixed(1);
  }, [movies]);

  return (
    <>
      <div style={styles.header}>
        <div style={styles.stats}>
          <div>
            <strong>Total Movies:</strong> {totalMovies}
          </div>
          <div>
            <strong>Average Rating:</strong>  <FontAwesomeIcon icon={faStar} size="1x" color="gold" /> {averageRating}
          </div>
        </div>

        <div style={styles.headerActions}>
          <button
            style={styles.secondaryBtn}
            onClick={handleRemoveRatings}
          >
             <FontAwesomeIcon 
        icon={faTrash} 
        color="red" 
        style={{ cursor: 'pointer' }}
        onClick={handleDelete}
      /> Remove Ratings
          </button>

          <button
            style={styles.primaryBtn}
            onClick={() => {
              setSelectedMovie(null);
              setShowForm(true);
            }}
          >
             Add Movie
          </button>
        </div>
      </div>

      {showForm && (
        <MovieForm
          onClose={() => setShowForm(false)}
          onAdd={handleAdd}
          onUpdate={handleUpdate}
          movie={selectedMovie}
        />
      )}

      <div style={styles.container}>
        {movies.map(movie => (
          <MovieCard
            key={movie.id}
            movie={movie}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />
        ))}
      </div>
    </>
  );
}






const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))",
    gap: "30px",
    padding: "40px"
  },
  addBtn: {
    backgroundColor: "#0ea5e9",
    color: "#fff",
    padding: "10px 16px",
    borderRadius: "8px",
    border: "none",
    cursor: "pointer",
    fontSize: "16px"
  }
,

  header: {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  padding: "20px 40px",
  margin: "20px",
  borderRadius: "16px",
  background:
    "linear-gradient(135deg, #020617, #020617cc)",
  color: "#fff",
  boxShadow: "0 20px 40px rgba(0,0,0,0.4)"
},

stats: {
  display: "flex",
  gap: "24px",
  fontSize: "18px"
},

headerActions: {
  display: "flex",
  gap: "12px"
},

primaryBtn: {
  background: "#0ea5e9",
  border: "none",
  padding: "10px 18px",
  borderRadius: "10px",
  color: "#fff",
  fontSize: "15px",
  cursor: "pointer"
},

secondaryBtn: {
  background: "#334155",
  border: "none",
  padding: "10px 18px",
  borderRadius: "10px",
  color: "#fff",
  fontSize: "15px",
  cursor: "pointer"
}

};

export default MovieList;
