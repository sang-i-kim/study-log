// 불러오는 중 화면
// props: message (바꾸고 싶을 때만)
function Loading({ message = '불러오는 중...' }) {
  return (
    <div className="state-box" role="status">
      <span className="spinner" aria-hidden="true" />
      <p>{message}</p>
    </div>
  );
}

export default Loading;
