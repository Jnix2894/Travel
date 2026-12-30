// 여행 일정은 브라우저 LocalStorage 에 저장합니다.
const STORAGE_KEY = 'travel-planner-v1';

// dayPlans: 날짜별 관광지 id 목록. 예) [['gyeongbokgung'], ['namsan', 'jeonju']]
export const defaultTrip = {
  title: '나의 여행',
  startDate: '2027-01-10',
  budget: 100000,
  // theme: 'light' | 'dark' | 'system' (시스템 = OS 설정을 따름)
  theme: 'system',
  // favorites: 즐겨찾기한 관광지 id 목록
  favorites: [],
  // memos: 날짜 번호(0부터)별 메모. 예) { 0: '저녁 식당 예약 18시' }
  memos: {},
  dayPlans: [[], []],
};

export function loadTrip() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.dayPlans)) return saved;
  } catch {
    // 저장된 값이 깨져 있으면 기본값을 씁니다.
  }
  return defaultTrip;
}

export function saveTrip(trip) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(trip));
}
