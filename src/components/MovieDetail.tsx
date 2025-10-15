import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import type { MovieDetail as MovieDetailType } from '../types';

const MovieDetail = () => {
  const { imdbID } = useParams<{ imdbID: string }>();
  const navigate = useNavigate();
  const [movie, setMovie] = useState<MovieDetailType | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMovieDetail = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `https://www.omdbapi.com/?apikey=thewdb&i=${imdbID}&plot=full`
        );

        if (response.data.Response === 'True') {
          setMovie(response.data);
          setError('');
        } else {
          setError('Không tìm thấy thông tin phim.');
        }
      } catch (err) {
        setError('Không thể tải thông tin phim. Vui lòng thử lại sau.');
        console.error('Error fetching movie detail:', err);
      } finally {
        setLoading(false);
      }
    };

    if (imdbID) {
      fetchMovieDetail();
    }
  }, [imdbID]);

  if (loading) {
    return <div className="loading">Đang tải dữ liệu...</div>;
  }

  if (error) {
    return (
      <div>
        <button className="back-button" onClick={() => navigate('/movies')}>
          ← Quay lại
        </button>
        <div className="error">{error}</div>
      </div>
    );
  }

  if (!movie) {
    return (
      <div>
        <button className="back-button" onClick={() => navigate('/movies')}>
          ← Quay lại
        </button>
        <div className="error">Không tìm thấy thông tin phim.</div>
      </div>
    );
  }

  return (
    <div>
      <button className="back-button" onClick={() => navigate('/movies')}>
        ← Quay lại
      </button>
      <div className="detail-container">
        <div className="detail-grid">
          <div>
            <img
              src={
                movie.Poster !== 'N/A'
                  ? movie.Poster
                  : 'https://via.placeholder.com/300x450?text=No+Poster'
              }
              alt={movie.Title}
              style={{ width: '100%', borderRadius: '8px' }}
            />
          </div>
          <div>
            <h2>{movie.Title}</h2>
            <p>
              <strong>Năm phát hành:</strong> {movie.Year}
            </p>
            <p>
              <strong>Thể loại:</strong> {movie.Genre}
            </p>
            <p>
              <strong>Đạo diễn:</strong> {movie.Director}
            </p>
            <p>
              <strong>Diễn viên:</strong> {movie.Actors}
            </p>
            <p>
              <strong>Thời lượng:</strong> {movie.Runtime}
            </p>
            <p>
              <strong>Ngôn ngữ:</strong> {movie.Language}
            </p>
            <p>
              <strong>Quốc gia:</strong> {movie.Country}
            </p>
            <p>
              <strong>Xếp hạng:</strong> {movie.Rated}
            </p>
            <p>
              <strong>IMDb Rating:</strong> {movie.imdbRating}/10 ({movie.imdbVotes} votes)
            </p>
            {movie.Metascore !== 'N/A' && (
              <p>
                <strong>Metascore:</strong> {movie.Metascore}/100
              </p>
            )}
            {movie.Awards !== 'N/A' && (
              <p>
                <strong>Giải thưởng:</strong> {movie.Awards}
              </p>
            )}
            {movie.BoxOffice !== 'N/A' && (
              <p>
                <strong>Doanh thu:</strong> {movie.BoxOffice}
              </p>
            )}
            <div style={{ marginTop: '1rem' }}>
              <strong>Nội dung:</strong>
              <p style={{ marginTop: '0.5rem', lineHeight: '1.6' }}>
                {movie.Plot}
              </p>
            </div>
            {movie.Ratings && movie.Ratings.length > 0 && (
              <div style={{ marginTop: '1rem' }}>
                <strong>Đánh giá:</strong>
                {movie.Ratings.map((rating, index) => (
                  <p key={index} style={{ marginLeft: '1rem' }}>
                    {rating.Source}: {rating.Value}
                  </p>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
