import { useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';
import useAuth from '../hooks/useAuth.js';
import Loading from './Loading.jsx';

// "로그인한 사람만 들어올 수 있는 문"
// App.jsx에서 이 컴포넌트 안에 넣어 둔 페이지들은 로그인해야 볼 수 있다.
// props: redirectTo = 로그인하지 않았을 때 보낼 주소 (기본 '/login')
function ProtectedRoute({ redirectTo = '/login' }) {
  const { user, loading } = useAuth();
  const location = useLocation();

  // "이 문 앞에서 로그인한 적이 있는지"를 기억해 둔다
  // (로그인한 채로 있다가 로그아웃한 사람과, 처음부터 로그인 안 한 사람을 구분하려고)
  const [wasLoggedIn, setWasLoggedIn] = useState(false);
  if (user && !wasLoggedIn) {
    setWasLoggedIn(true);
  }

  // 1) 로그인했는지 아직 확인하는 중이면, 섣불리 쫓아내지 않고 기다린다
  if (loading) {
    return <Loading message="로그인 확인 중..." />;
  }

  if (!user) {
    // 2-a) 보고 있다가 로그아웃했다면 → 홈으로 (로그인하라고 재촉하지 않는다)
    if (wasLoggedIn) {
      return <Navigate to="/" replace />;
    }

    // 2-b) 처음부터 로그인하지 않았다면 → 로그인 페이지로 보낸다
    //      state.from 에 "원래 가려던 주소"를 적어 보내서, 로그인한 뒤에 돌아올 수 있게 한다
    return <Navigate to={redirectTo} replace state={{ from: location.pathname }} />;
  }

  // 3) 로그인했으면 통과: 안에 들어 있는 페이지를 보여 준다
  return <Outlet />;
}

export default ProtectedRoute;
