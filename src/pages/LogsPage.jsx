import { Link } from 'react-router';

// 목록 페이지 (5단계에서 진짜 데이터로 채웁니다)
function LogsPage() {
  return (
    <section>
      <h1 className="page-title">학습 기록 목록</h1>
      <p>여기에 기록 목록이 나올 거예요.</p>
      {/* 임시 링크: 상세 페이지 주소가 바뀌는지 확인용 */}
      <p>
        <Link to="/logs/1">1번 기록 보기 (임시 링크)</Link>
      </p>
    </section>
  );
}

export default LogsPage;
