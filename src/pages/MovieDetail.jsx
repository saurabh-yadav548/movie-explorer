import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'

function MovieDetail() {
  const { id } = useParams()
  const [movie, setMovie] = useState(null)

  useEffect(() => {
    async function getMovie() {
      const API_KEY = import.meta.env.VITE_MOVIE_API_KEY
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
      )
      const data = await res.json()
      setMovie(data)
    }
    getMovie()
  }, [id])

  // ✅ THIS MUST BE INSIDE THE FUNCTION
  if (!movie) {
    return <p className="loading-text">Loading...</p>
  }

  // ✅ Single return for JSX
  return (
    <div className="movie-detail">
      <div className="movie-detail-container">

        <div className="detail-poster">
          <img src={movie.Poster} alt={movie.Title} />
        </div>

        <div className="detail-info">
          <h2>{movie.Title}</h2>
          <p><strong>Genre:</strong> {movie.Genre}</p>
          <p><strong>Released:</strong> {movie.Released}</p>
          <p><strong>Plot:</strong> {movie.Plot}</p>
        </div>

      </div>
    </div>
  )
}

export default MovieDetail
