import { useState } from 'react';
import { useNavigate } from 'react-router';
import LogForm from '../components/LogForm.jsx';
import { createLog, getLogErrorMessage } from '../lib/logsApi.js';
import { getEmptyLogValues, toLogPayload } from '../lib/logFormUtils.js';

// 등록 페이지: 폼 → 제출 → 서버에 저장 → 성공하면 상세 페이지로 이동
// (로그인한 사람만 올 수 있다: App.jsx의 ProtectedRoute가 막아 준다)
function LogNewPage() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // 폼이 "검사를 통과했을 때" 호출한다
  const handleCreate = async (values) => {
    if (submitting) return; // 저장하는 중에 또 누르면 무시

    setSubmitting(true);    // 저장 중 시작 → 버튼이 돌고 입력칸이 잠긴다
    setSubmitError('');

    try {
      const created = await createLog(toLogPayload(values));
      navigate(`/logs/${created.id}`); // 성공 → 방금 쓴 기록의 상세 페이지로
    } catch (error) {
      console.error(error);
      setSubmitError(getLogErrorMessage(error)); // 실패 → 화면에 이유를 보여 준다 (입력한 내용은 그대로!)
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section>
      <h1 className="page-title">새 기록 쓰기</h1>
      <LogForm
        initialValues={getEmptyLogValues()}
        onSubmit={handleCreate}
        submitting={submitting}
        submitError={submitError}
        submitLabel="저장하기"
        cancelTo="/logs"
      />
    </section>
  );
}

export default LogNewPage;
