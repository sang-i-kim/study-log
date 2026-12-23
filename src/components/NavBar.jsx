import { NavLink } from 'react-router';
import Button from './Button.jsx';

// props
//  - links       : [{ to, label, end }, ...]  보여 줄 메뉴 목록 (부모가 정해서 내려 준다)
//  - userEmail   : 있으면 "로그인한 사람"의 이메일과 [로그아웃] 버튼을 보여 준다
//  - onSignOut   : [로그아웃]을 눌렀을 때 실행할 함수
function NavBar({ links, userEmail, onSignOut }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/" className="navbar-logo">
          학습 기록
        </NavLink>
        <nav aria-label="주 메뉴">
          <ul className="navbar-links">
            {links.map(({ to, label, end }) => (
              <li key={to}>
                {/* NavLink: 지금 주소와 같으면 isActive가 true → 강조 모양 */}
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {userEmail && (
          <div className="navbar-user">
            <span className="navbar-email" title={userEmail}>
              {userEmail}
            </span>
            <Button variant="outline" size="sm" onClick={onSignOut}>
              로그아웃
            </Button>
          </div>
        )}
      </div>
    </header>
  );
}

export default NavBar;
