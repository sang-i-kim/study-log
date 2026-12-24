import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import useAuth from '../hooks/useAuth.js';
import useLog from '../hooks/useLog.js';
import StatusView from '../components/StatusView.jsx';
import EmptyState from '../components/EmptyState.jsx';
import LogForm from '../components/LogForm.jsx';
import { updateLog, getLogErrorMessage } from '../lib/logsApi.js';
import { toFormValues, toLogPayload } from '../lib/logFormUtils.js';

// 수정 페이지: 기존 기록을 불러와서 → 폼에 채우고 → 고쳐서 저장
// (로그인한 사람만 올 수 있다: App.jsx의 ProtectedRoute가 막아 준다)
function LogEditPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const { log, status, error, reload } = useLog(id); // 6단계의 훅을 그대로 재사용!

  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // 내가 쓴 글인가? (화면에서의 안내용. 진짜 막는 것은 서버의 보안 규칙이다)
  const isOwner = Boolean(log && user && log.user_id === user.id);

  const handleUpdate = async (values) => {
    if (submitting) return;

    setSubmitting(true);
    setSubmitError('');

    try {
      await updateLog(log.id, toLogPayload(values));
      navigate(`/logs/${log.id}`); // 성공 → 고친 기록의 상세 페이지로
    } catch (err) {
      console.error(err);
      setSubmitError(getLogErrorMessage(err)); // 실패 → 이유 표시 (고친 내용은 그대로)
    } finally {
      setSubmitting(false);
    }
  };

  // 기록을 불러온 뒤에 보여 줄 내용: 내 글이면 폼, 아니면 안내
  let content = null;
  if (log && !isOwner) {
    content = (
      <EmptyState
        message="내가 쓴 글만 수정할 수 있어요."
        actionLabel="기록 보러 가기"
        actionTo={`/logs/${log.id}`}
      />
    );
  } else if (log) {
    content = (
      <LogForm
        key={log.id} /* 다른 기록으로 바뀌면 폼을 새로 만든다 */
        initialValues={toFormValues(log)}
        onSubmit={handleUpdate}
        submitting={submitting}
        submitError={submitError}
        submitLabel="수정하기"
        cancelTo={`/logs/${log.id}`}
      />
    );
  }

  return (
    <section>
      <h1 className="page-title">기록 수정</h1>
      <StatusView
        status={status}
        isEmpty={log === null}
        error={error}
        onRetry={reload}
        emptyMessage="해당 학습 기록을 찾을 수 없어요."
        emptyActionLabel="목록으로 가기"
        emptyActionTo="/logs"
      >
        {content}
      </StatusView>
    </section>
  );
}

export default LogEditPage;
