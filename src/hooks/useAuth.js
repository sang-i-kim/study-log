import { useContext } from 'react';
import { AuthContext } from '../context/authContext.js';

// 공용 상자(AuthContext)에서 로그인 정보를 꺼내는 훅
// const { user, loading, signIn, signUp, signOut } = useAuth();
function useAuth() {
  const context = useContext(AuthContext);

  if (context === null) {
    throw new Error('useAuth는 AuthProvider 안에서만 쓸 수 있어요.');
  }
  return context;
}

export default useAuth;
