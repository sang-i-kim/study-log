import { createClient } from '@supabase/supabase-js';

// .env 파일에 적어 둔 값을 읽는다 (Vite는 VITE_ 로 시작하는 이름만 읽을 수 있다)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabasePublishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

// 값이 없으면 "왜 안 되는지" 바로 알 수 있게 분명한 에러를 낸다
// (배포할 때 환경변수를 빠뜨리면 여기서 알려 준다)
if (!supabaseUrl || !supabasePublishableKey) {
  throw new Error(
    'Supabase 환경변수가 없어요. .env 파일에 VITE_SUPABASE_URL 과 VITE_SUPABASE_PUBLISHABLE_KEY 를 적었는지 확인하세요.'
  );
}

// 앱 어디서든 이 supabase 하나를 가져다 쓴다
export const supabase = createClient(supabaseUrl, supabasePublishableKey);