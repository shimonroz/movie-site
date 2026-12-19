import { useState } from "react";
import "./MovieCard.css";

function renderStars(current, onStarClick) {
  const result = [];
  for (let i = 1; i <= 5; i++) {
    result.push(
      <button key={i} className="movie-card__star" onClick={() => onStarClick(i)}>
        {i <= current ? "★" : "☆"}
      </button>
    );
  }
  return result;
}

function MovieCard({ title, year, duration, genre, rating, poster, available }) {
  const [liked, setLiked] = useState(false);
  const [myRating, setMyRating] = useState(0);

  function handleLike() {
    setLiked(!liked);
  }

  function handleStarClick(star) {
    setMyRating(star === myRating ? 0 : star);
  }

  return (
    <article className="movie-card">
      <div className="movie-card__poster">
        <img src={poster} alt={title} />
        {available &&<span className="movie-card__badge">זמין לצפייה</span>}
        <button className="movie-card__like" onClick={handleLike}>
          {liked ? "♥" : "♡"}
        </button>
      </div>
      <div className="movie-card__body">
        <h3 className="movie-card__title">{title}</h3>
        <p className="movie-card__meta">
          {year} · {duration} דק׳
        </p>
        <div className="movie-card__footer">
          <span className="movie-card__genre">{genre}</span>
          <span className="movie-card__rating">★ {rating}</span>
        </div>
        <div className="movie-card__my-rating">
          <span className="movie-card__my-rating-label">הדירוג שלי:</span>
          {renderStars(myRating, handleStarClick)}
        </div>
      </div>
    </article>
  );
}

export default MovieCard;