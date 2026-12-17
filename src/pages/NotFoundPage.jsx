import { Link } from 'react-router';

// 없는 주소로 들어왔을 때 보이는 페이지
function NotFoundPage() {
  return (
    <section>
      <h1 className="page-title">페이지를 찾을 수 없어요</h1>
      <p>주소가 잘못되었거나, 없어진 페이지예요.</p>
      <Link to="/" className="btn btn-primary">
        홈으로 돌아가기
      </Link>
    </section>
  );
}

export default NotFoundPage;
