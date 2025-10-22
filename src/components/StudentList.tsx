import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import type { Student } from '../types';

const StudentList = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        setLoading(true);
        const response = await axios.get<Student[]>(
          'https://jsonplaceholder.typicode.com/users'
        );
        setStudents(response.data);
        setError('');
      } catch (err) {
        setError('Không thể tải danh sách sinh viên. Vui lòng thử lại sau.');
        console.error('Error fetching students:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  const handleStudentClick = (studentId: number) => {
    navigate(`/student/${studentId}`);
  };

  if (loading) {
    return <div className="loading">Đang tải dữ liệu...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div>
      <h2>Danh sách Sinh viên</h2>
      <p style={{ textAlign: 'center', color: '#7f8c8d', marginBottom: '2rem' }}>
        Tổng số: {students.length} sinh viên
      </p>
      <div>
        {students.map((student) => (
          <div
            key={student.id}
            className="card"
            onClick={() => handleStudentClick(student.id)}
          >
            <h3>{student.name}</h3>
            <p>
              <strong>Email:</strong> {student.email}
            </p>
            <p>
              <strong>Username:</strong> {student.username}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentList;
