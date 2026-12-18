import { supabase } from './supabaseClient.js';

// "백엔드(Supabase)와 직접 대화하는 코드"를 한 파일에 모아 둔다.
// 훅과 페이지는 Supabase를 몰라도 이 함수들만 부르면 된다.
// 규칙: 성공하면 데이터를 돌려주고, 실패하면 에러를 던진다(throw) → 부르는 쪽에서 try/catch

// 목록과 상세에서 필요한 열
export const LOG_COLUMNS =
  'id, title, category, content, understanding, studied_on, user_id, created_at';

// 학습 기록 목록 (최신 기록이 위로)
export async function fetchLogs() {
  const { data, error } = await supabase
    .from('study_logs')
    .select(LOG_COLUMNS)
    .order('created_at', { ascending: false })
    .order('id', { ascending: false });

  if (error) {
    throw error;
  }
  return data;
}
