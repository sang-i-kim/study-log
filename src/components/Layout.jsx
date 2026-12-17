import { Outlet } from 'react-router';
import NavBar from './NavBar.jsx';

// 메뉴에 보여 줄 링크 목록 (로그인 기능을 만들면 7단계에서 상황에 따라 바뀝니다)
const NAV_LINKS = [
  { to: '/', label: '홈', end: true },
  { to: '/logs', label: '학습 기록', end: true },
  { to: '/logs/new', label: '새 기록', end: true },
  { to: '/profile', label: '내 정보', end: true },
  { to: '/login', label: '로그인', end: true },
];

// 모든 페이지가 공유하는 겉모양: 위(NavBar) + 가운데(페이지) + 아래(푸터)
function Layout() {
  return (
    <div className="app">
      <NavBar links={NAV_LINKS} />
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
