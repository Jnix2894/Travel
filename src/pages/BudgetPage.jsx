import { places } from '../data/places.js';
import { addDays, formatDay, formatWon } from '../utils/date.js';

const placeMap = Object.fromEntries(places.map((p) => [p.id, p]));

// 날짜별 예상 경비를 막대로 보여 주고, 예산과 비교합니다.
export default function BudgetPage({ trip }) {
  const dayTotals = trip.dayPlans.map((ids) =>
    ids.reduce((sum, id) => sum + (placeMap[id]?.cost ?? 0), 0),
  );
  const total = dayTotals.reduce((sum, n) => sum + n, 0);
  const hasBudget = trip.budget > 0;
  const overBudget = hasBudget && total > trip.budget;
  // 막대 길이의 기준: 예산이 있으면 예산, 없으면 가장 많이 쓴 날
  const scale = hasBudget ? trip.budget : Math.max(...dayTotals, 1);
  const percent = (n) => Math.min(100, (n / scale) * 100);

  return (
    <section className="page">
      <h2 className="section-title">예산 현황</h2>

      <article className="panel trip-summary">
        <p>예산 {hasBudget ? formatWon(trip.budget) : '설정 안 함'}</p>
        <p>총 예상 경비 <strong className="cost">{formatWon(total)}</strong></p>
        {hasBudget && (
          <p className={overBudget ? 'warn' : ''}>
            {overBudget
              ? `예산보다 ${formatWon(total - trip.budget)} 많아요`
              : `남은 예산 ${formatWon(trip.budget - total)}`}
          </p>
        )}
        {hasBudget && (
          <div className="bar">
            <span className={overBudget ? 'over' : ''} style={{ width: `${percent(total)}%` }} />
          </div>
        )}
      </article>

      {trip.dayPlans.map((_, i) => (
        <article className="panel" key={i}>
          <div className="bar-row">
            <span>{i + 1}일차 · {formatDay(addDays(trip.startDate, i))}</span>
            <strong className="cost">{formatWon(dayTotals[i])}</strong>
          </div>
          <div className="bar">
            <span style={{ width: `${percent(dayTotals[i])}%` }} />
          </div>
        </article>
      ))}
    </section>
  );
}
