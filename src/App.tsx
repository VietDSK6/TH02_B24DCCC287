import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';
import WeatherApp from './components/WeatherApp';
import StudentList from './components/StudentList';
import StudentDetail from './components/StudentDetail';
import NewsList from './components/NewsList';

function App() {
  return (
    <Router>
      <div className="app">
        <nav className="navbar">
          <h1>TH02 - B24DCCC287</h1>
          <ul>
            <li>
              <Link to="/">Bài 1: Ứng dụng Thời tiết</Link>
            </li>
            <li>
              <Link to="/students">Bài 2: Danh sách Sinh viên</Link>
            </li>
            <li>
              <Link to="/news">Bài 3: Tin tức Vũ trụ</Link>
            </li>
          </ul>
        </nav>

        <div className="container">
          <Routes>
            <Route path="/" element={<WeatherApp />} />
            <Route path="/students" element={<StudentList />} />
            <Route path="/student/:studentId" element={<StudentDetail />} />
            <Route path="/news" element={<NewsList />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
