import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router';
import useAuth from '../hooks/useAuth.js';
import { getAuthErrorMessage } from '../lib/authApi.js';
import AuthForm from '../components/AuthForm.jsx';

function LoginPage() {
  const { user, loading, signIn } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  // 로그인이 필요한 페이지에서 쫓겨 왔다면 state.from 에 "원래 가려던 주소"가 들어 있다
  const redirectedFrom = location.state?.from;
  const from = redirectedFrom ?? '/logs';

  // 이미 로그인한 사람이 /login에 들어오면 바로 돌려보낸다
  if (!loading && user) {
    return <Navigate to={from} replace />;
  }

  const handleLogin = async ({ email, password }) => {
    setSubmitting(true);   // 제출 중 시작 → 버튼이 돈다
    setSubmitError('');

    try {
      await signIn(email.trim(), password);
      navigate(from, { replace: true }); // 로그인 성공 → 원래 가려던 곳으로
    } catch (error) {
      setSubmitError(getAuthErrorMessage(error)); // 실패 → 화면에 이유를 보여 준다
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="auth-card">
      <h1 className="page-title">로그인</h1>
      <AuthForm
        mode="login"
        onSubmit={handleLogin}
        submitting={submitting}
        submitError={submitError}
        info={redirectedFrom ? '로그인이 필요한 페이지예요. 로그인하면 원래 가려던 곳으로 이동해요.' : ''}
      />
      <p className="auth-switch">
        아직 계정이 없나요? <Link to="/signup">회원가입</Link>
      </p>
    </section>
  );
}

export default LoginPage;
