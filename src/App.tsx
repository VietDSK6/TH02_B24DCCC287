import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import CountryList from './components/CountryList';
import CountryDetail from './components/CountryDetail';
import CurrencyConverter from './components/CurrencyConverter';
import MovieSearch from './components/MovieSearch';
import MovieDetail from './components/MovieDetail';

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <h1>TH02 - B24DCCC287</h1>
          <ul>
            <li>
              <Link to="/">Bài 1: Tra cứu Quốc gia</Link>
            </li>
            <li>
              <Link to="/currency">Bài 2: Quy đổi Tiền tệ</Link>
            </li>
            <li>
              <Link to="/movies">Bài 3: Tìm kiếm Phim</Link>
            </li>
          </ul>
        </nav>

        <div className="container">
          <Routes>
            <Route path="/" element={<CountryList />} />
            <Route path="/country/:countryName" element={<CountryDetail />} />
            <Route path="/currency" element={<CurrencyConverter />} />
            <Route path="/movies" element={<MovieSearch />} />
            <Route path="/movie/:imdbID" element={<MovieDetail />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
