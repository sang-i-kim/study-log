import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient.js';
import { signInWithEmail, signUpWithEmail, signOutUser } from '../lib/authApi.js';
import { AuthContext } from './authContext.js';

// 전역 상태: "지금 누가 로그인해 있는지"를 앱 전체가 함께 안다
// 감싸 준 모든 컴포넌트가 useAuth()로 { user, loading, signUp, signIn, signOut }을 꺼내 쓸 수 있다
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);      // 로그인한 사용자 (없으면 null)
  const [loading, setLoading] = useState(true); // 로그인 여부를 아직 확인 중인지

  useEffect(() => {
    // Supabase에게 "로그인 상태가 바뀔 때마다 알려 줘"라고 부탁한다
    // - 앱이 처음 켜질 때(저장된 로그인 정보 확인), 로그인할 때, 로그아웃할 때 호출된다
    const { data } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
      setLoading(false);
    });

    // 정리: 화면이 사라질 때 "그만 알려 줘"라고 취소한다
    return () => {
      data.subscription.unsubscribe();
    };
  }, []);

  const value = {
    user,
    loading,
    signUp: signUpWithEmail,
    signIn: signInWithEmail,
    signOut: signOutUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export default AuthProvider;
