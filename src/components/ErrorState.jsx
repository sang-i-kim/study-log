import Button from './Button.jsx';

// 실패 화면
// props
//  - message : 보여 줄 에러 문구
//  - onRetry : 있으면 [다시 시도] 버튼이 나타나고, 누르면 이 함수가 실행된다
function ErrorState({ message = '요청에 실패했습니다. 다시 시도하세요.', onRetry }) {
  return (
    <div className="state-box state-error" role="alert">
      <p className="state-title">문제가 생겼어요</p>
      <p>{message}</p>
      {onRetry && (
        <Button variant="outline" onClick={onRetry}>
          다시 시도
        </Button>
      )}
    </div>
  );
}

export default ErrorState;
