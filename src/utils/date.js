// 'YYYY-MM-DD' 문자열 + n일 을 같은 형식으로 돌려줍니다.
export function addDays(dateStr, n) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const date = new Date(y, m - 1, d + n);
  const yy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yy}-${mm}-${dd}`;
}

// 'YYYY-MM-DD' 를 '1/10 (토)' 형식으로 바꿉니다.
export function formatDay(dateStr) {
  const [y, m, d] = dateStr.split('-').map(Number);
  const weekday = ['일', '월', '화', '수', '목', '금', '토'][new Date(y, m - 1, d).getDay()];
  return `${m}/${d} (${weekday})`;
}

// 숫자를 '16,000원' 형식으로 바꿉니다. 0원은 '무료'로 표시합니다.
export function formatWon(n) {
  if (n === 0) return '무료';
  return `${n.toLocaleString('ko-KR')}원`;
}
