import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import type { Movie, MovieSearchResponse } from '../types';

const MovieSearch = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);
  const navigate = useNavigate();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!searchTerm.trim()) {
      setError('Vui lòng nhập tên phim để tìm kiếm.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setSearched(true);
      
      const response = await axios.get<MovieSearchResponse>(
        `https://www.omdbapi.com/?apikey=thewdb&s=${encodeURIComponent(searchTerm)}`
      );

      if (response.data.Response === 'True') {
        setMovies(response.data.Search);
        setError('');
      } else {
        setMovies([]);
        setError('Không tìm thấy phim nào. Vui lòng thử lại với từ khóa khác.');
      }
    } catch (err) {
      setError('Không thể tìm kiếm phim. Vui lòng thử lại sau.');
      console.error('Error searching movies:', err);
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleMovieClick = (imdbID: string) => {
    navigate(`/movie/${imdbID}`);
  };

  return (
    <div>
      <h2>Tìm kiếm Phim</h2>
      <div className="search-box">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Nhập tên phim..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            type="submit"
            className="back-button"
            style={{ marginTop: '1rem', width: '100%', maxWidth: '500px' }}
          >
            Tìm kiếm
          </button>
        </form>
      </div>

      {loading && <div className="loading">Đang tìm kiếm...</div>}

      {error && <div className="error">{error}</div>}

      {!loading && searched && movies.length > 0 && (
        <>
          <p style={{ textAlign: 'center', color: '#7f8c8d' }}>
            Tìm thấy {movies.length} phim
          </p>
          <div className="grid">
            {movies.map((movie) => (
              <div
                key={movie.imdbID}
                className="card"
                onClick={() => handleMovieClick(movie.imdbID)}
              >
                <img
                  src={
                    movie.Poster !== 'N/A'
                      ? movie.Poster
                      : 'https://via.placeholder.com/300x450?text=No+Poster'
                  }
                  alt={movie.Title}
                  className="movie-poster"
                />
                <h3>{movie.Title}</h3>
                <p>
                  <strong>Năm:</strong> {movie.Year}
                </p>
                <p>
                  <strong>Loại:</strong> {movie.Type}
                </p>
              </div>
            ))}
          </div>
        </>
      )}

      {!loading && !searched && (
        <p style={{ textAlign: 'center', color: '#7f8c8d', marginTop: '2rem' }}>
          Nhập tên phim để bắt đầu tìm kiếm
        </p>
      )}
    </div>
  );
};

export default MovieSearch;
