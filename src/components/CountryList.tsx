import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import type { Country } from '../types';

const CountryList = () => {
  const [countries, setCountries] = useState<Country[]>([]);
  const [filteredCountries, setFilteredCountries] = useState<Country[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        setLoading(true);
        const response = await axios.get<Country[]>(
          'https://restcountries.com/v3.1/all?fields=name,flags,population,region,cca3'
        );
        setCountries(response.data);
        setFilteredCountries(response.data);
        setError('');
      } catch (err) {
        setError('Không thể tải dữ liệu quốc gia. Vui lòng thử lại sau.');
        console.error('Error fetching countries:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCountries();
  }, []);

  useEffect(() => {
    const filtered = countries.filter((country) =>
      country.name.common.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCountries(filtered);
  }, [searchTerm, countries]);

  const handleCountryClick = (countryName: string) => {
    navigate(`/country/${encodeURIComponent(countryName)}`);
  };

  if (loading) {
    return <div className="loading">Đang tải dữ liệu...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div>
      <h2>Tra cứu Quốc gia</h2>
      <div className="search-box">
        <input
          type="text"
          placeholder="Tìm kiếm quốc gia..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div className="grid">
        {filteredCountries.map((country) => (
          <div
            key={country.name.common}
            className="card"
            onClick={() => handleCountryClick(country.name.common)}
          >
            <img
              src={country.flags.svg || country.flags.png}
              alt={country.flags.alt || `Flag of ${country.name.common}`}
            />
            <h3>{country.name.common}</h3>
            <p>
              <strong>Dân số:</strong>{' '}
              {country.population.toLocaleString('vi-VN')}
            </p>
            <p>
              <strong>Khu vực:</strong> {country.region}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountryList;
