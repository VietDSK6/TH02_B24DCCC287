import { useState } from 'react';
import axios from 'axios';
import type { WeatherResponse } from '../types';

const WeatherApp = () => {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!city.trim()) {
      setError('Vui lòng nhập tên thành phố.');
      return;
    }

    try {
      setLoading(true);
      setError('');
      setSearched(true);

      const response = await axios.get<WeatherResponse>(
        `https://wttr.in/${encodeURIComponent(city)}?format=j1`
      );

      setWeather(response.data);
      setError('');
    } catch (err) {
      setError('Không thể lấy thông tin thời tiết. Vui lòng thử lại với tên thành phố khác.');
      console.error('Error fetching weather:', err);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>Ứng dụng Thời tiết</h2>
      <div className="search-box">
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Nhập tên thành phố..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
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

      {loading && <div className="loading">Đang tải thông tin thời tiết...</div>}

      {error && <div className="error">{error}</div>}

      {!loading && searched && weather && (
        <div className="detail-container" style={{ maxWidth: '600px', margin: '2rem auto' }}>
          <h3 style={{ textAlign: 'center', color: '#2c3e50', marginBottom: '1.5rem' }}>
            Thời tiết tại {weather.nearest_area[0]?.areaName[0]?.value || city}
            {weather.nearest_area[0]?.country[0]?.value && 
              `, ${weather.nearest_area[0].country[0].value}`
            }
          </h3>
          
          {weather.current_condition[0] && (
            <div style={{ fontSize: '1.1rem' }}>
              <p style={{ marginBottom: '1rem' }}>
                <strong>Nhiệt độ:</strong> {weather.current_condition[0].temp_C}°C 
              </p>
              <p style={{ marginBottom: '1rem' }}>
                <strong>Độ ẩm:</strong> {weather.current_condition[0].humidity}%
              </p>
              <p style={{ marginBottom: '1rem' }}>
                <strong>Mô tả:</strong> {weather.current_condition[0].weatherDesc[0]?.value || 'N/A'}
              </p>
            </div>
          )}
        </div>
      )}

      {!loading && !searched && (
        <p style={{ textAlign: 'center', color: '#7f8c8d', marginTop: '2rem' }}>
          Nhập tên thành phố để xem thông tin thời tiết
        </p>
      )}
    </div>
  );
};

export default WeatherApp;
