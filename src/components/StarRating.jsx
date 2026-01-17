function StarRating({ rating, onRate }) {
  return (
    <div>
      {[1, 2, 3, 4, 5].map(star => (
        <span
          key={star}
          onClick={() => onRate(star)}
          style={{
            cursor: "pointer",
            color: star <= rating ? "#facc15" : "#d1d5db",
            fontSize: "18px"
          }}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default StarRating;
