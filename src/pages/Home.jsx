import { useState, useEffect, useRef } from 'react'
import MovieList from '../components/MovieList'

function Home() {
  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)
  const inputRef = useRef()

  const fetchMovies = async (query) => {
    setLoading(true)
    const API_KEY = import.meta.env.VITE_MOVIE_API_KEY

    try {
      const res = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
      )
      const data = await res.json()
      console.log(data)

      setMovies(data.Search || [])
    } catch (error) {
      console.error("Error fetching movies:", error)
    }

    setLoading(false)
  }

  useEffect(() => {
    fetchMovies("Avengers")
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    const query = inputRef.current.value.trim()
    if (query) fetchMovies(query)
  }

  return (
    <div className="home">
      <form onSubmit={handleSearch}>
        <input
          ref={inputRef}
          className="searchInput"
          placeholder="Search for a movie..."
        />
        <button type="submit">Search 🔎</button>
      </form>

      {loading ? <p>Loading...</p> : <MovieList movies={movies} />}
    </div>
  )
}

export default Home
