import { Link, useParams } from 'react-router';
import useAuth from '../hooks/useAuth.js';
import useLog from '../hooks/useLog.js';
import StatusView from '../components/StatusView.jsx';
import LogDetail from '../components/LogDetail.jsx';

// 상세 페이지: 주소의 :id → 훅으로 불러오기 → StatusView → LogDetail
function LogDetailPage() {
  // 주소가 /logs/12 이면 id는 "12"
  const { id } = useParams();
  const { user } = useAuth();
  const { log, status, error, reload } = useLog(id);

  // 내가 쓴 글인가? 내 글일 때만 [수정하기]를 보여 준다
  const isOwner = Boolean(log && user && log.user_id === user.id);

  return (
    <section>
      <Link to="/logs" className="back-link">
        ← 목록으로
      </Link>

      <StatusView
        status={status}
        isEmpty={log === null}
        error={error}
        onRetry={reload}
        emptyMessage="해당 학습 기록을 찾을 수 없어요."
        emptyActionLabel="목록으로 가기"
        emptyActionTo="/logs"
      >
        {log && (
          <>
            <LogDetail log={log} />
            {isOwner && (
              <div className="button-row">
                <Link to={`/logs/${log.id}/edit`} className="btn btn-primary">
                  수정하기
                </Link>
              </div>
            )}
          </>
        )}
      </StatusView>
    </section>
  );
}

export default LogDetailPage;
