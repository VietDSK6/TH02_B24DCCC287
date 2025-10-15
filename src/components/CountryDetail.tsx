import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import type { Country } from '../types';

const CountryDetail = () => {
  const { countryName } = useParams<{ countryName: string }>();
  const navigate = useNavigate();
  const [country, setCountry] = useState<Country | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchCountryDetail = async () => {
      try {
        setLoading(true);
        const response = await axios.get<Country[]>(
          `https://restcountries.com/v3.1/name/${countryName}?fullText=true&fields=name,flags,population,region,capital,area,currencies,languages`
        );
        setCountry(response.data[0]);
        setError('');
      } catch (err) {
        setError('Không thể tải thông tin quốc gia. Vui lòng thử lại sau.');
        console.error('Error fetching country detail:', err);
      } finally {
        setLoading(false);
      }
    };

    if (countryName) {
      fetchCountryDetail();
    }
  }, [countryName]);

  if (loading) {
    return <div className="loading">Đang tải dữ liệu...</div>;
  }

  if (error) {
    return (
      <div>
        <button className="back-button" onClick={() => navigate('/')}>
          ← Quay lại
        </button>
        <div className="error">{error}</div>
      </div>
    );
  }

  

  if (!country) {
    return (
      <div>
        <button className="back-button" onClick={() => navigate('/')}>
          ← Quay lại
        </button>
        <div className="error">Không tìm thấy thông tin quốc gia.</div>
      </div>
    );
  }

  return (
    <div>
      <button className="back-button" onClick={() => navigate('/')}>
        ← Quay lại
      </button>
      <div className="detail-container">
        <div className="detail-grid">
          <div>
            <img
              src={country.flags.svg || country.flags.png}
              alt={country.flags.alt || `Flag of ${country.name.common}`}
              style={{ width: '100%', borderRadius: '8px' }}
            />
          </div>
          <div>
            <h2 style={{ textAlign: 'left' }}>{country.name.common}</h2>
            <p>
              <strong>Tên chính thức:</strong> {country.name.official}
            </p>
            <p>
              <strong>Dân số:</strong> {country.population.toLocaleString('vi-VN')}
            </p>
            <p>
              <strong>Thủ đô:</strong> {country.capital}
            </p>
            <p>
              <strong>Khu vực:</strong> {country.region}
            </p>
            <p>
              <strong>Diện tích:</strong> {country.area?.toLocaleString('vi-VN')} km²
            </p>
            <p>
              <strong>Tiền tệ:</strong>{' '}
              {country.currencies
                ? Object.values(country.currencies)
                    .map((cur) => `${cur.name} (${cur.symbol})`)
                    .join(', ')
                : 'N/A'}  
            </p>
            <p>
              <strong>Ngôn ngữ:</strong>{' '}
              {country.languages
                ? Object.values(country.languages).join(', ')
                : 'N/A'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CountryDetail;
