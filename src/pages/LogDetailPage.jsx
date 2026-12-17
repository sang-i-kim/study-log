import { Link, useParams } from 'react-router';

// 상세 페이지 (6단계에서 진짜 데이터로 채웁니다)
function LogDetailPage() {
  // 주소의 :id 자리에 들어온 값을 꺼낸다. /logs/12 이면 id는 "12"
  const { id } = useParams();

  return (
    <section>
      <h1 className="page-title">학습 기록 상세</h1>
      <p>
        지금 보고 있는 기록 번호: <strong>{id}</strong>
      </p>
      <div className="button-row">
        <Link to="/logs" className="btn btn-outline">
          목록으로
        </Link>
        <Link to={`/logs/${id}/edit`} className="btn btn-primary">
          수정하기
        </Link>
      </div>
    </section>
  );
}

export default LogDetailPage;
