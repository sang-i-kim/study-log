// 이해도를 별로 보여 주는 작은 컴포넌트
// props: value(점수), max(만점, 기본 5)
function Rating({ value, max = 5 }) {
  const filled = Math.max(0, Math.min(max, Math.round(Number(value) || 0)));

  return (
    <span className="rating" role="img" aria-label={`이해도 ${filled}점 (${max}점 만점)`}>
      {'★'.repeat(filled)}
      {'☆'.repeat(max - filled)}
    </span>
  );
}

export default Rating;
