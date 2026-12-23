import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import useAuth from '../hooks/useAuth.js';
import Button from '../components/Button.jsx';
import { formatDateTime } from '../lib/formatDate.js';

// 내 정보 페이지 (로그인한 사람만 올 수 있다: App.jsx의 ProtectedRoute가 막아 준다)
function ProfilePage() {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState('');

  const handleSignOut = async () => {
    setSigningOut(true);
    setError('');

    try {
      await signOut();
      navigate('/', { replace: true });
    } catch (err) {
      console.error(err);
      setError('로그아웃하지 못했어요. 잠시 뒤에 다시 시도해 주세요.');
      setSigningOut(false);
    }
  };

  return (
    <section className="profile-card">
      <h1 className="page-title">내 정보</h1>

      {error && (
        <p className="form-banner form-banner-error" role="alert">
          {error}
        </p>
      )}

      <dl className="profile-list">
        <div>
          <dt>이메일</dt>
          <dd>{user.email}</dd>
        </div>
        <div>
          <dt>가입한 시각</dt>
          <dd>{formatDateTime(user.created_at)}</dd>
        </div>
      </dl>

      <div className="button-row">
        <Link to="/logs/new" className="btn btn-primary">
          새 기록 쓰기
        </Link>
        <Button variant="outline" loading={signingOut} onClick={handleSignOut}>
          로그아웃
        </Button>
      </div>
    </section>
  );
}

export default ProfilePage;
