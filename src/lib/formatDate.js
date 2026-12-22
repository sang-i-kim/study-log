// '2026-12-10' → '2026년 12월 10일'
export function formatDate(dateString) {
  if (!dateString) {
    return '날짜 없음';
  }

  // T00:00:00을 붙여서 "내 시간대의 0시"로 읽는다 (하루가 밀리는 것을 막는다)
  const date = new Date(`${dateString}T00:00:00`);
  if (Number.isNaN(date.getTime())) {
    return dateString;
  }

  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// '2026-12-17T09:30:00+00:00' → '2026년 12월 17일 오후 6:30' (내 시간대로 바꿔서 보여 준다)
export function formatDateTime(isoString) {
  if (!isoString) {
    return '';
  }

  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    return isoString;
  }

  return date.toLocaleString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}
