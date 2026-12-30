import { addDays, formatDay } from '../utils/date.js';

// 날짜마다 짧은 메모를 남깁니다. 입력할 때마다 App 이 LocalStorage 에 저장합니다.
export default function MemoPage({ trip, setTrip }) {
  const memos = trip.memos ?? {};

  const updateMemo = (dayIndex, text) =>
    setTrip((prev) => ({
      ...prev,
      memos: { ...(prev.memos ?? {}), [dayIndex]: text },
    }));

  return (
    <section className="page">
      <h2 className="section-title">메모장</h2>
      {trip.dayPlans.map((_, i) => (
        <article className="panel" key={i}>
          <h3>
            {i + 1}일차 <span className="muted">{formatDay(addDays(trip.startDate, i))}</span>
          </h3>
          <textarea
            rows={4}
            value={memos[i] ?? ''}
            placeholder="식당 예약 시간, 교통편 등을 적어 보세요"
            onChange={(e) => updateMemo(i, e.target.value)}
            aria-label={`${i + 1}일차 메모`}
          />
        </article>
      ))}
    </section>
  );
}
