import { NavLink } from 'react-router';

// props: links = [{ to, label, end }, ...]
// 어떤 링크를 보여 줄지는 부모(Layout)가 정해서 props로 내려 준다
function NavBar({ links }) {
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
      </div>
    </header>
  );
}

export default NavBar;
