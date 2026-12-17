import { Link } from 'react-router';

function HomePage() {
  return (
    <section>
      <h1 className="page-title">학습 기록</h1>
      <p>공부하면서 배운 내용을 기록하고, 다시 찾아보는 사이트예요.</p>
      <div className="button-row">
        <Link to="/logs" className="btn btn-primary">
          기록 보러 가기
        </Link>
        <Link to="/logs/new" className="btn btn-outline">
          새 기록 쓰기
        </Link>
      </div>
    </section>
  );
}

export default HomePage;
