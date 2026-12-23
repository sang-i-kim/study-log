import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import AuthProvider from './context/AuthProvider.jsx';
import './styles/global.css';

// BrowserRouter : 주소가 바뀔 때 화면을 바꿔 주는 "라우터"
// AuthProvider  : 로그인 정보를 앱 전체가 함께 쓰게 해 주는 "공용 상자"
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
