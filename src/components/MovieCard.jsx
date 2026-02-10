import { Link } from "react-router-dom";

function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <img
        src={movie.Poster !== "N/A" ? movie.Poster : "/no-image.png"}
        alt={movie.Title}
      />

      <div className="movie-info">
        <h3 title={movie.Title}>{movie.Title}</h3>
        <p>{movie.Year}</p>

        <Link to={`/movie/${movie.imdbID}`} className="details-btn">
          View Details
        </Link>
      </div>
    </div>
  );
}

export default MovieCard;
