import { Link } from 'react-router';
import useLogs from '../hooks/useLogs.js';
import StatusView from '../components/StatusView.jsx';
import LogList from '../components/LogList.jsx';

// 목록 페이지: 데이터는 훅에서 받고, 상태 화면은 StatusView에 맡기고,
// 진짜 목록은 LogList에 맡긴다. 페이지는 "조립"만 한다.
function LogsPage() {
  const { logs, status, error, reload } = useLogs();

  return (
    <section>
      <div className="page-header">
        <h1 className="page-title">학습 기록</h1>
        <Link to="/logs/new" className="btn btn-primary">
          새 기록 쓰기
        </Link>
      </div>

      <StatusView
        status={status}
        isEmpty={logs.length === 0}
        error={error}
        onRetry={reload}
        emptyMessage="아직 학습 기록이 없어요."
        emptyActionLabel="첫 기록 쓰기"
        emptyActionTo="/logs/new"
      >
        <LogList logs={logs} />
      </StatusView>
    </section>
  );
}

export default LogsPage;
