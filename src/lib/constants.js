// 여러 파일이 함께 쓰는 "고정된 값"을 한 곳에 모아 둔다

// 분류 (select 선택지)
export const CATEGORY_OPTIONS = [
  { value: 'Docker', label: 'Docker' },
  { value: 'Git/GitHub', label: 'Git/GitHub' },
  { value: 'Python', label: 'Python' },
  { value: 'HTML/CSS', label: 'HTML/CSS' },
  { value: 'JavaScript', label: 'JavaScript' },
  { value: 'React', label: 'React' },
  { value: '기타', label: '기타' },
];

// 이해도 (select 선택지, 값은 글자 '1'~'5')
export const UNDERSTANDING_OPTIONS = [
  { value: '1', label: '1점 · 아직 어려워요' },
  { value: '2', label: '2점 · 조금 알겠어요' },
  { value: '3', label: '3점 · 보통이에요' },
  { value: '4', label: '4점 · 잘 이해했어요' },
  { value: '5', label: '5점 · 남에게 설명할 수 있어요' },
];

// 입력 길이 규칙
export const TITLE_MAX_LENGTH = 100;
export const CONTENT_MIN_LENGTH = 10;
export const CONTENT_MAX_LENGTH = 2000;
