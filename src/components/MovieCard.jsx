import { useState } from "react";
import axios from "axios";
import StarRating from "./StarRating";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
  import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';
import { faStar } from '@fortawesome/free-solid-svg-icons';
function MovieCard({ movie, onDelete, onEdit }) {
  const [rating, setRating] = useState(movie.rating);

  


   const handleEdit = () => {
    alert('Edit clicked!');
  };

  const handleDelete = () => {
    alert('Delete clicked!');
  };

  const handleRate = async (newRating) => {
    setRating(newRating);
    await axios.put(`http://localhost:3000/movies/${movie.id}`, {
      ...movie,
      rating: newRating
    });
  };

  return (
    <div style={styles.card}>
      <div style={styles.imageWrapper}>
        <img src={movie.image} alt={movie.name} style={styles.image} />
        <div style={styles.overlay}> <FontAwesomeIcon icon={faStar} size="1x" color="gold" /> {rating}</div>
      </div>

      <div style={styles.content}>
        <h3>{movie.name}</h3>

        <div style={styles.genres}>
          {movie.genres.map((g, i) => (
            <span key={i} style={styles.genre}>{g}</span>
          ))}
        </div>

        <p style={styles.desc}>{movie.description}</p>

       
        <div style={styles.ratingRow}>
          <div>
            <span>Rating ({rating}/5)</span>
            <StarRating rating={rating} onRate={handleRate} />
          </div>

          <div style={styles.actions}>
            <button
              style={styles.editBtn}
              onClick={() => onEdit(movie)}
            >
               <FontAwesomeIcon 
        icon={faEdit} 
        color="blue" 
        style={{ cursor: 'pointer' }}
        onClick={handleEdit}
      />
            </button>

            <button
              style={styles.deleteBtn}
              onClick={() => onDelete(movie.id)}
            >
               <FontAwesomeIcon 
        icon={faTrash} 
        color="red" 
        style={{ cursor: 'pointer' }}
        onClick={handleDelete}
      />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
const styles = {
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.15)"
  },
  imageWrapper: {
    position: "relative"
  },
  image: {
    width: "100%",
    height: "380px",
    objectFit: "cover"
  },
  overlay: {
    position: "absolute",
    top: "12px",
    right: "12px",
    backgroundColor: "#ddd",
    color: "#000",
    padding: "6px 10px",
     width:"20px",
     display:"flex",
     justifyContent:"between",
     alignItems:"center",
      gapa:"3",
    height:"20px",
    borderRadius: "50%",
    fontWeight: "bold"
  },
  content: {
    padding: "16px"
  },
  genres: {
    display: "flex",
    gap: "6px",
    marginBottom: "8px"
  },
  genre: {
    backgroundColor: "#4f46e5",
    color: "#fff",
    padding: "2px 8px",
    borderRadius: "12px",
    fontSize: "12px"
  },
  desc: {
    fontSize: "14px",
    color: "#555",
    marginBottom: "12px"
  },
  ratingRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between"
  },
  actions: {
    display: "flex",
    gap: "8px"
  },
  editBtn: {
    background: "#0ea5e9",
    border: "none",
    color: "#fff",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer"
  },
  deleteBtn: {
    background: "#ddd",
    border: "none",
    color: "#fff",
    padding: "6px 10px",
    borderRadius: "6px",
    cursor: "pointer"
  }
};
