import { supabase } from './supabaseClient.js';

// 로그인/회원가입 등 "Supabase 인증과 직접 대화하는 코드"를 모아 둔 파일
// 규칙은 logsApi.js와 같다: 성공하면 값을 돌려주고, 실패하면 에러를 던진다(throw)

// 회원가입
// 돌려주는 data.session 이 있으면 → 가입과 동시에 로그인된 상태
// data.session 이 없으면        → 이메일 확인이 필요한 설정이라는 뜻
export async function signUpWithEmail(email, password) {
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) {
    throw error;
  }
  return data;
}

// 로그인
export async function signInWithEmail(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    throw error;
  }
  return data;
}

// 로그아웃
export async function signOutUser() {
  const { error } = await supabase.auth.signOut();
  if (error) {
    throw error;
  }
}

// Supabase가 주는 영어 에러를 사람이 읽기 쉬운 한국어로 바꾼다
const AUTH_ERROR_MESSAGES = {
  invalid_credentials: '이메일 또는 비밀번호가 맞지 않아요.',
  user_already_exists: '이미 가입된 이메일이에요. 로그인해 주세요.',
  email_exists: '이미 가입된 이메일이에요. 로그인해 주세요.',
  weak_password: '비밀번호가 너무 약해요. 6자 이상으로 만들어 주세요.',
  email_not_confirmed: '이메일 확인이 아직 끝나지 않았어요. 받은 편지함을 확인해 주세요.',
  email_address_invalid: '사용할 수 없는 이메일 주소예요. 다른 주소로 시도해 주세요.',
  over_email_send_rate_limit: '메일을 너무 자주 보냈어요. 잠시 뒤에 다시 시도해 주세요.',
  over_request_rate_limit: '요청이 너무 많아요. 잠시 뒤에 다시 시도해 주세요.',
  signup_disabled: '지금은 회원가입을 할 수 없어요.',
  validation_failed: '입력한 내용을 다시 확인해 주세요.',
};

export function getAuthErrorMessage(error) {
  const byCode = AUTH_ERROR_MESSAGES[error?.code];
  if (byCode) {
    return byCode;
  }

  // 오래된 응답에는 code가 없을 수 있어서, 문장으로도 한 번 더 확인한다
  const message = String(error?.message ?? '');
  if (message.includes('Invalid login credentials')) {
    return AUTH_ERROR_MESSAGES.invalid_credentials;
  }
  if (message.includes('already registered')) {
    return AUTH_ERROR_MESSAGES.user_already_exists;
  }

  return '문제가 생겼어요. 인터넷 연결을 확인하고 다시 시도해 주세요.';
}
