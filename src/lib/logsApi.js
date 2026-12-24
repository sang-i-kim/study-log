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

// 학습 기록 한 개 (주소의 :id 값으로 찾는다)
// 찾는 기록이 없으면 null을 돌려준다 (에러가 아니라 "없음"이다)
export async function fetchLog(id) {
  // 주소에 /logs/abc 처럼 숫자가 아닌 값이 들어오면 요청을 보내지 않고 "없음" 처리
  const idText = String(id);
  const numericId = Number(idText);
  if (!/^\d+$/.test(idText) || !Number.isSafeInteger(numericId) || numericId <= 0) {
    return null;
  }

  const { data, error } = await supabase
    .from('study_logs')
    .select(LOG_COLUMNS)
    .eq('id', numericId)  // id가 이 숫자인 것만
    .maybeSingle();       // 0개 또는 1개를 기대한다 (0개면 data가 null)

  if (error) {
    throw error;
  }
  return data;
}

// 학습 기록 만들기 (등록)
// 성공하면 "만들어진 기록"을 돌려준다 (새 id가 들어 있다)
// user_id는 보내지 않는다 → 서버가 로그인한 사람의 id를 자동으로 채운다
export async function createLog(payload) {
  const { data, error } = await supabase
    .from('study_logs')
    .insert(payload)
    .select(LOG_COLUMNS) // 만들어진 줄을 돌려받는다
    .single();           // 정확히 1개를 기대한다

  if (error) {
    throw error;
  }
  return data;
}

// 학습 기록 고치기 (수정)
// 성공하면 "고쳐진 기록"을 돌려준다
// 고쳐진 줄이 0개면(없는 글이거나, 내 글이 아니라서 서버 규칙이 막았거나) 에러로 알려준다
export async function updateLog(id, payload) {
  const { data, error } = await supabase
    .from('study_logs')
    .update(payload)
    .eq('id', id)          // id가 이 번호인 줄만
    .select(LOG_COLUMNS)   // 고쳐진 줄을 돌려받는다
    .maybeSingle();        // 0개 또는 1개를 기대한다 (0개면 data가 null)

  if (error) {
    throw error;
  }
  if (data === null) {
    // 규칙에 막힌 수정은 "에러"가 아니라 "고쳐진 줄이 0개"로 돌아온다
    const notUpdated = new Error('수정된 기록이 없어요');
    notUpdated.code = 'NOT_UPDATED';
    throw notUpdated;
  }
  return data;
}

// 쓰기(등록/수정/삭제)가 실패했을 때 보여 줄 한국어 문구
export function getLogErrorMessage(error) {
  const message = String(error?.message ?? '');

  if (error?.code === 'NOT_UPDATED') {
    return '수정하지 못했어요. 이미 지워졌거나, 내가 쓴 글이 아닐 수 있어요.';
  }
  if (error?.code === '42501') {
    return '이 작업을 할 권한이 없어요. 로그인 상태와 내가 쓴 글이 맞는지 확인해 주세요.';
  }
  if (error?.code === 'PGRST301' || /JWT/i.test(message)) {
    return '로그인이 만료되었어요. 다시 로그인한 뒤에 시도해 주세요.';
  }
  if (error?.code === '23514' || error?.code === '22P02' || error?.code === '23502') {
    return '입력한 내용을 서버가 받아들이지 못했어요. 내용을 다시 확인해 주세요.';
  }
  return '저장하지 못했어요. 인터넷 연결을 확인하고 다시 시도해 주세요.';
}
