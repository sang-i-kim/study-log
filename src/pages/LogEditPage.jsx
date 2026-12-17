import { useParams } from 'react-router';

// 수정 페이지 (10단계에서 폼을 만듭니다)
function LogEditPage() {
  const { id } = useParams();

  return (
    <section>
      <h1 className="page-title">기록 수정</h1>
      <p>
        수정할 기록 번호: <strong>{id}</strong>
      </p>
    </section>
  );
}

export default LogEditPage;
