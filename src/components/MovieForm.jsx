import { useEffect, useState } from "react";
import axios from "axios";

const allGenres = ["Drama", "Crime", "Action", "Comedy"];

function MovieForm({ onClose, onAdd, onUpdate, movie }) {
  const isEdit = Boolean(movie);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");
  const [genres, setGenres] = useState([]);
  const [inTheaters, setInTheaters] = useState(false);

  
  useEffect(() => {
    if (movie) {
      setName(movie.name);
      setDescription(movie.description);
      setImage(movie.image);
      setGenres(movie.genres || []);
      setInTheaters(movie.inTheaters || false);
    }
  }, [movie]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name || !image) {
      alert("Name & Image are required");
      return;
    }

    const movieData = {
      name,
      description,
      image,
      genres,
      inTheaters
    };

   
    if (isEdit) {
      const res = await axios.put(
        `http://localhost:3000/movies/${movie.id}`,
        { ...movie, ...movieData }
      );

      onUpdate(res.data);
    }
    
    else {
      const res = await axios.post(
        "http://localhost:3000/movies",
        { ...movieData, rating: 0 }
      );

      onAdd(res.data);
    }

    onClose();
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.page}>
        <h2 style={styles.title}>
          {isEdit ? "Edit Movie" : "Add New Movie"}
        </h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <div>
            <label>Name</label>
            <input
              style={styles.input}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label>Description</label>
            <textarea
              style={styles.textarea}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div>
            <label>Image URL</label>
            <input
              style={styles.input}
              value={image}
              onChange={(e) => setImage(e.target.value)}
            />
          </div>

          <div>
            <label>Genres</label>
            <select
              multiple
              style={styles.select}
              value={genres}
              onChange={(e) =>
                setGenres(
                  Array.from(e.target.selectedOptions, (o) => o.value)
                )
              }
            >
              {allGenres.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>

          <div style={styles.checkboxRow}>
            <input
              type="checkbox"
              checked={inTheaters}
              onChange={(e) => setInTheaters(e.target.checked)}
            />
            <span>In theaters</span>
          </div>

          <div style={styles.actions}>
            <button type="button" style={styles.cancel} onClick={onClose}>
              Cancel
            </button>
            <button type="submit" style={styles.submit}>
              {isEdit ? "Update Movie" : "Add Movie"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default MovieForm;




const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.85)",
    zIndex: 1000,
    overflowY: "auto"
  },

  page: {
    maxWidth: "600px",
    margin: "40px auto",
    background: "#0f172a",
    padding: "30px",
    borderRadius: "16px",
    color: "#fff"
  },

  title: {
    textAlign: "center",
    marginBottom: "20px"
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "16px"
  },

  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    outline: "none"
  },

  textarea: {
    width: "100%",
    height: "100px",
    padding: "10px",
    borderRadius: "8px",
    border: "none",
    resize: "none"
  },

  select: {
    width: "100%",
    height: "120px",
    borderRadius: "8px",
    padding: "8px"
  },

  hint: {
    fontSize: "12px",
    color: "#94a3b8"
  },

  checkboxRow: {
    display: "flex",
    alignItems: "center",
    gap: "8px"
  },

  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: "12px",
    marginTop: "20px"
  },

  cancel: {
    background: "#334155",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer"
  },

  submit: {
    background: "#0ea5e9",
    color: "#fff",
    border: "none",
    padding: "10px 16px",
    borderRadius: "8px",
    cursor: "pointer"
  }
};
