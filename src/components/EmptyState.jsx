import { Link } from 'react-router';

// 데이터가 하나도 없을 때 화면
// props
//  - message     : 안내 문구
//  - actionLabel, actionTo : 둘 다 있으면 그 주소로 가는 버튼이 나타난다
function EmptyState({ message = '표시할 데이터가 없습니다.', actionLabel, actionTo }) {
  return (
    <div className="state-box">
      <p>{message}</p>
      {actionLabel && actionTo && (
        <Link to={actionTo} className="btn btn-primary">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}

export default EmptyState;
