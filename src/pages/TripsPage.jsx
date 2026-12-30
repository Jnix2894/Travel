import { places } from '../data/places.js';
import { addDays, formatDay, formatWon } from '../utils/date.js';

const placeMap = Object.fromEntries(places.map((p) => [p.id, p]));

// 저장된 여행 일정을 한눈에 보여 주는 화면입니다. 수정은 홈에서 합니다.
export default function TripsPage({ trip }) {
  const total = trip.dayPlans
    .flat()
    .reduce((sum, id) => sum + (placeMap[id]?.cost ?? 0), 0);
  const count = trip.dayPlans.flat().length;

  return (
    <section className="page">
      <h2 className="section-title">내 여행</h2>

      <article className="panel trip-summary">
        <h3>{trip.title}</h3>
        <p>시작 {formatDay(trip.startDate)} · {trip.dayPlans.length}일</p>
        <p>관광지 {count}곳 · 총 예상 경비 <strong className="cost">{formatWon(total)}</strong></p>
      </article>

      {trip.dayPlans.map((ids, i) => (
        <article className="day-card" key={i}>
          <header>
            <h3>{i + 1}일차</h3>
            <span>{formatDay(addDays(trip.startDate, i))}</span>
          </header>
          {ids.length === 0 ? (
            <p className="empty">일정이 없어요.</p>
          ) : (
            <ul>
              {ids.map((id) => placeMap[id]).filter(Boolean).map((p) => (
                <li key={p.id}>
                  <span className="plan-name"><p.icon size={16} aria-hidden="true" />{p.name}</span>
                  <span>{formatWon(p.cost)}</span>
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
    </section>
  );
}
