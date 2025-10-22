import { useEffect, useState } from 'react';
import axios from 'axios';
import type { NewsResponse, NewsArticle } from '../types';

const NewsList = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchNews = async () => {
      try {
        setLoading(true);
        const response = await axios.get<NewsResponse>(
          'https://api.spaceflightnewsapi.net/v4/articles?limit=10'
        );
        setArticles(response.data.results);
        setError('');
      } catch (err) {
        setError('Không thể tải tin tức. Vui lòng thử lại sau.');
        console.error('Error fetching news:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, []);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return <div className="loading">Đang tải tin tức...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div>
      <h2>Tin tức Vũ trụ</h2>
      <p style={{ textAlign: 'center', color: '#7f8c8d', marginBottom: '2rem' }}>
        {articles.length} bài viết mới nhất
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {articles.map((article) => (
          <div
            key={article.id}
            className="card"
            style={{
              cursor: 'default',
              padding: '1.5rem',
            }}
          >
            <div className="detail-grid" style={{ gap: '1.5rem' }}>
              <div>
                <img
                  src={article.image_url}
                  alt={article.title}
                  style={{
                    width: '100%',
                    height: '200px',
                    objectFit: 'cover',
                    borderRadius: '8px',
                  }}
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                  }}
                />
              </div>
              <div>
                <h3 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.3rem' }}>
                  {article.title}
                </h3>
                <p style={{ color: '#7f8c8d', fontSize: '0.9rem', marginBottom: '1rem' }}>
                  📰 {article.news_site} • 📅 {formatDate(article.published_at)}
                </p>
                <p
                  style={{
                    lineHeight: '1.6',
                    color: '#555',
                    marginBottom: '1rem',
                  }}
                >
                  {article.summary}
                </p>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="back-button"
                  style={{
                    display: 'inline-block',
                    textDecoration: 'none',
                    margin: 0,
                  }}
                >
                  Đọc bài viết gốc →
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsList;
