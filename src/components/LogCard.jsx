import { Link } from 'react-router';
import Rating from './Rating.jsx';
import { formatDate } from '../lib/formatDate.js';

// 학습 기록 한 장을 보여 주는 카드
// props: log = { id, title, category, content, understanding, studied_on, ... }
function LogCard({ log }) {
  const { id, title, category, content, understanding, studied_on } = log; // 구조분해
  const excerpt = content.length > 90 ? `${content.slice(0, 90)}…` : content;

  return (
    <article className="log-card">
      <span className="badge">{category}</span>
      <h2 className="log-card-title">
        {/* 제목 링크가 카드 전체를 덮어서, 카드 어디를 눌러도 상세로 간다 */}
        <Link to={`/logs/${id}`}>{title}</Link>
      </h2>
      <p className="log-card-excerpt">{excerpt}</p>
      <div className="log-card-footer">
        <Rating value={understanding} />
        <span>{formatDate(studied_on)}</span>
      </div>
    </article>
  );
}

export default LogCard;
