import { Routes, Route } from 'react-router';
import Layout from './components/Layout.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import HomePage from './pages/HomePage.jsx';
import LogsPage from './pages/LogsPage.jsx';
import LogDetailPage from './pages/LogDetailPage.jsx';
import LogNewPage from './pages/LogNewPage.jsx';
import LogEditPage from './pages/LogEditPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

// 주소(path)와 페이지(element)를 짝지어 놓은 "지도"
function App() {
  return (
    <Routes>
      {/* Layout 안에 모든 페이지가 들어간다 (공통 헤더/푸터) */}
      <Route element={<Layout />}>
        {/* 누구나 볼 수 있는 페이지 */}
        <Route path="/" element={<HomePage />} />
        <Route path="/logs" element={<LogsPage />} />
        <Route path="/logs/:id" element={<LogDetailPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* 로그인한 사람만 볼 수 있는 페이지 (ProtectedRoute 문을 통과해야 한다) */}
        <Route element={<ProtectedRoute />}>
          <Route path="/logs/new" element={<LogNewPage />} />
          <Route path="/logs/:id/edit" element={<LogEditPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>

        {/* 위의 어떤 주소와도 맞지 않으면 Not Found */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
