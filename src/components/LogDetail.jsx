import Rating from './Rating.jsx';
import { formatDate, formatDateTime } from '../lib/formatDate.js';

// 학습 기록 한 개를 자세히 보여 주는 컴포넌트 (모양만 담당)
// props: log = { title, category, content, understanding, studied_on, created_at }
function LogDetail({ log }) {
  const { title, category, content, understanding, studied_on, created_at } = log;

  return (
    <article className="log-detail">
      <span className="badge">{category}</span>
      <h1 className="log-detail-title">{title}</h1>

      <dl className="log-detail-meta">
        <div>
          <dt>이해도</dt>
          <dd>
            <Rating value={understanding} />
          </dd>
        </div>
        <div>
          <dt>공부한 날</dt>
          <dd>{formatDate(studied_on)}</dd>
        </div>
        <div>
          <dt>작성한 시각</dt>
          <dd>{formatDateTime(created_at)}</dd>
        </div>
      </dl>

      {/* React는 {} 안의 글자를 자동으로 안전하게 처리한다 (< > 가 있어도 태그로 실행되지 않음) */}
      <p className="log-detail-content">{content}</p>
    </article>
  );
}

export default LogDetail;
