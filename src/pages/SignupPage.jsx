import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import useAuth from '../hooks/useAuth.js';
import { getAuthErrorMessage } from '../lib/authApi.js';
import AuthForm from '../components/AuthForm.jsx';

function SignupPage() {
  const { user, loading, signUp } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [notice, setNotice] = useState('');

  // 이미 로그인한 사람은 가입 화면이 필요 없다
  if (!loading && user) {
    return <Navigate to="/logs" replace />;
  }

  const handleSignup = async ({ email, password }) => {
    setSubmitting(true);
    setSubmitError('');
    setNotice('');

    try {
      const data = await signUp(email.trim(), password);

      if (data.user && data.user.identities?.length === 0) {
        // 이메일 확인이 켜져 있을 때, 이미 있는 이메일로 가입하면 이렇게 돌아온다
        setSubmitError(getAuthErrorMessage({ code: 'user_already_exists' }));
      } else if (data.session) {
        navigate('/logs', { replace: true }); // 가입과 동시에 로그인됨
      } else {
        setNotice('확인 메일을 보냈어요. 메일의 링크를 누른 뒤에 로그인해 주세요.');
      }
    } catch (error) {
      setSubmitError(getAuthErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="auth-card">
      <h1 className="page-title">회원가입</h1>
      <AuthForm
        mode="signup"
        onSubmit={handleSignup}
        submitting={submitting}
        submitError={submitError}
        notice={notice}
      />
      <p className="auth-switch">
        이미 계정이 있나요? <Link to="/login">로그인</Link>
      </p>
    </section>
  );
}

export default SignupPage;
