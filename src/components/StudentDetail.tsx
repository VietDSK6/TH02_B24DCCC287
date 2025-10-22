import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import type { Student } from '../types';

const StudentDetail = () => {
  const { studentId } = useParams<{ studentId: string }>();
  const navigate = useNavigate();
  const [student, setStudent] = useState<Student | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStudentDetail = async () => {
      try {
        setLoading(true);
        const response = await axios.get<Student>(
          `https://jsonplaceholder.typicode.com/users/${studentId}`
        );
        setStudent(response.data);
        setError('');
      } catch (err) {
        setError('Không thể tải thông tin sinh viên. Vui lòng thử lại sau.');
        console.error('Error fetching student detail:', err);
      } finally {
        setLoading(false);
      }
    };

    if (studentId) {
      fetchStudentDetail();
    }
  }, [studentId]);

  if (loading) {
    return <div className="loading">Đang tải dữ liệu...</div>;
  }

  if (error) {
    return (
      <div>
        <button className="back-button" onClick={() => navigate('/students')}>
          ← Quay lại
        </button>
        <div className="error">{error}</div>
      </div>
    );
  }

  if (!student) {
    return (
      <div>
        <button className="back-button" onClick={() => navigate('/students')}>
          ← Quay lại
        </button>
        <div className="error">Không tìm thấy thông tin sinh viên.</div>
      </div>
    );
  }

  return (
    <div>
      <button className="back-button" onClick={() => navigate('/students')}>
        ← Quay lại
      </button>
      <div className="detail-container">
        <div className="detail-grid">
          <div>
            <div
              style={{
                width: '100%',
                aspectRatio: '1',
                background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <span
                style={{
                  fontSize: '8rem',
                  color: 'white',
                  fontWeight: 'bold',
                }}
              >
                {student.name.charAt(0)}
              </span>
            </div>
          </div>
          <div>
            <h2 style={{ textAlign: 'left' }}>{student.name}</h2>
            <p>
              <strong>Username:</strong> {student.username}
            </p>
            <p>
              <strong>Email:</strong> {student.email}
            </p>
            <p>
              <strong>Điện thoại:</strong> {student.phone}
            </p>
            <p>
              <strong>Website:</strong>{' '}
              <a
                href={`http://${student.website}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#3498db' }}
              >
                {student.website}
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetail;
