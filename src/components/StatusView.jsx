import Loading from './Loading.jsx';
import ErrorState from './ErrorState.jsx';
import EmptyState from './EmptyState.jsx';

// 로딩 / 에러 / 빈 상태를 "한 곳에서" 처리하는 공통 컴포넌트
// → 모든 데이터 페이지가 똑같은 방식으로 상태를 보여 준다
// props
//  - status  : 'loading' | 'error' | 'success'
//  - isEmpty : 성공했는데 데이터가 0개인지
//  - error, onRetry : 에러 문구와 다시 시도 함수
//  - loadingMessage, emptyMessage, emptyActionLabel, emptyActionTo : 문구를 바꾸고 싶을 때
//  - children : 정상일 때 보여 줄 진짜 내용
function StatusView({
  status,
  isEmpty = false,
  error = '',
  onRetry,
  loadingMessage,
  emptyMessage,
  emptyActionLabel,
  emptyActionTo,
  children,
}) {
  if (status === 'loading') {
    return <Loading message={loadingMessage} />;
  }

  if (status === 'error') {
    return <ErrorState message={error || undefined} onRetry={onRetry} />;
  }

  if (isEmpty) {
    return (
      <EmptyState
        message={emptyMessage}
        actionLabel={emptyActionLabel}
        actionTo={emptyActionTo}
      />
    );
  }

  return <>{children}</>;
}

export default StatusView;
