import { Outlet, useNavigate } from 'react-router';
import useAuth from '../hooks/useAuth.js';
import NavBar from './NavBar.jsx';

// 누구에게나 보이는 메뉴 / 로그인했을 때만 / 로그인 안 했을 때만
const COMMON_LINKS = [
  { to: '/', label: '홈', end: true },
  { to: '/logs', label: '학습 기록', end: true },
];
const LOGGED_IN_LINKS = [
  { to: '/logs/new', label: '새 기록', end: true },
  { to: '/profile', label: '내 정보', end: true },
];
const LOGGED_OUT_LINKS = [
  { to: '/login', label: '로그인', end: true },
  { to: '/signup', label: '회원가입', end: true },
];

// 모든 페이지가 공유하는 겉모양: 위(NavBar) + 가운데(페이지) + 아래(푸터)
function Layout() {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();

  // 로그인 상태에 따라 메뉴 목록이 바뀐다 (상태 → 화면)
  // 로그인 여부를 아직 확인하는 중(loading)에는 공통 메뉴만 보여서 깜빡임을 줄인다
  let links = COMMON_LINKS;
  if (!loading) {
    links = user ? [...COMMON_LINKS, ...LOGGED_IN_LINKS] : [...COMMON_LINKS, ...LOGGED_OUT_LINKS];
  }

  const handleSignOut = async () => {
    try {
      await signOut();
      navigate('/'); // 로그아웃하면 홈으로
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="app">
      <NavBar links={links} userEmail={user?.email} onSignOut={handleSignOut} />
      <main className="main">
        {/* Outlet: 지금 주소에 맞는 페이지가 이 자리에 들어옵니다 */}
        <Outlet />
      </main>
      <footer className="footer">
        <p>© 2026 학습 기록</p>
      </footer>
    </div>
  );
}

export default Layout;
