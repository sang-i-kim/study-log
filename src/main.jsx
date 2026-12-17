import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router';
import App from './App.jsx';
import './styles/global.css';

// BrowserRouter: 주소창의 URL이 바뀔 때 화면을 바꿀 수 있게 해 주는 "라우터"를 앱 전체에 씌운다
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);
