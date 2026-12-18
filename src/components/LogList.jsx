import LogCard from './LogCard.jsx';

// 학습 기록 카드들을 격자로 늘어놓는다
// props: logs = 기록 배열
function LogList({ logs }) {
  return (
    <ul className="log-list">
      {logs.map((log) => (
        // key: React가 "어떤 카드가 어떤 기록인지" 구분하는 이름표 (겹치지 않는 값)
        <li key={log.id}>
          <LogCard log={log} />
        </li>
      ))}
    </ul>
  );
}

export default LogList;
