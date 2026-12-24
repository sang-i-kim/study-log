import { CONTENT_MAX_LENGTH, CONTENT_MIN_LENGTH, TITLE_MAX_LENGTH } from './constants.js';

// 오늘 날짜를 '2026-12-21' 모양으로 (내 시간대 기준)
export function getTodayString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// 새 기록을 쓸 때의 처음 입력값
export function getEmptyLogValues() {
  return {
    title: '',
    category: '',
    content: '',
    understanding: '',
    studied_on: getTodayString(),
  };
}

// 입력값을 검사해서 "에러가 있는 칸"만 담아 돌려준다 (문제가 없으면 {})
export function validateLogForm(values) {
  const errors = {};
  const title = values.title.trim();
  const content = values.content.trim();

  if (title === '') {
    errors.title = '제목을 입력해 주세요.';
  } else if (title.length > TITLE_MAX_LENGTH) {
    errors.title = `제목은 ${TITLE_MAX_LENGTH}글자 이하로 써 주세요.`;
  }

  if (values.category === '') {
    errors.category = '분류를 선택해 주세요.';
  }

  if (values.understanding === '') {
    errors.understanding = '이해도를 선택해 주세요.';
  }

  if (values.studied_on === '') {
    errors.studied_on = '공부한 날을 선택해 주세요.';
  }

  if (content === '') {
    errors.content = '배운 내용을 입력해 주세요.';
  } else if (content.length < CONTENT_MIN_LENGTH) {
    errors.content = `내용은 ${CONTENT_MIN_LENGTH}글자 이상 써 주세요.`;
  } else if (content.length > CONTENT_MAX_LENGTH) {
    errors.content = `내용은 ${CONTENT_MAX_LENGTH}글자 이하로 써 주세요.`;
  }

  return errors;
}

// 폼 입력값 → 서버로 보낼 데이터
// (user_id는 일부러 보내지 않는다. 서버가 "로그인한 사람"으로 알아서 채운다)
export function toLogPayload(values) {
  return {
    title: values.title.trim(),
    category: values.category,
    content: values.content.trim(),
    understanding: Number(values.understanding), // select의 값은 글자라서 숫자로 바꾼다
    studied_on: values.studied_on,
  };
}

// 서버에서 받은 기록 → 폼에 채울 입력값 (수정 화면에서 쓴다)
// 폼의 입력값은 모두 "글자"여야 해서, 숫자인 이해도를 글자로 바꾼다
export function toFormValues(log) {
  return {
    title: log.title,
    category: log.category,
    content: log.content,
    understanding: String(log.understanding),
    studied_on: log.studied_on ?? getTodayString(),
  };
}
