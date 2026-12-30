import DayPlan from './DayPlan.jsx';
import { places } from '../data/places.js';
import { addDays, formatWon } from '../utils/date.js';

const placeMap = Object.fromEntries(places.map((p) => [p.id, p]));

export default function Planner({ trip, setTrip }) {
  const total = trip.dayPlans
    .flat()
    .reduce((sum, id) => sum + (placeMap[id]?.cost ?? 0), 0);
  const hasBudget = trip.budget > 0;
  const overBudget = hasBudget && total > trip.budget;

  const updateField = (field, value) =>
    setTrip((prev) => ({ ...prev, [field]: value }));

  const addDay = () =>
    setTrip((prev) => ({ ...prev, dayPlans: [...prev.dayPlans, []] }));

  const removeLastDay = () => {
    const last = trip.dayPlans[trip.dayPlans.length - 1];
    if (last.length > 0 && !window.confirm('마지막 날의 일정도 함께 지워집니다. 계속할까요?')) return;
    setTrip((prev) => ({ ...prev, dayPlans: prev.dayPlans.slice(0, -1) }));
  };

  const removeFromDay = (dayIndex, placeId) =>
    setTrip((prev) => ({
      ...prev,
      dayPlans: prev.dayPlans.map((ids, i) =>
        i === dayIndex ? ids.filter((id) => id !== placeId) : ids,
      ),
    }));

  return (
    <section className="planner">
      <div className="panel">
        <input
          className="title-input"
          value={trip.title}
          onChange={(e) => updateField('title', e.target.value)}
          aria-label="여행 제목"
        />

        <div className="settings-row">
          <label>
            시작 날짜
            <input
              type="date"
              value={trip.startDate}
              onChange={(e) => updateField('startDate', e.target.value)}
            />
          </label>
          <label>
            예산(원)
            <input
              type="number"
              min="0"
              step="10000"
              value={trip.budget}
              onChange={(e) => updateField('budget', Math.max(0, Number(e.target.value) || 0))}
            />
          </label>
        </div>

        <div className="summary">
          <span>총 예상 경비 <strong>{formatWon(total)}</strong></span>
          {hasBudget && (
            <span className={overBudget ? 'warn' : ''}>
              {overBudget
                ? `예산 ${formatWon(total - trip.budget)} 초과`
                : `남은 예산 ${formatWon(trip.budget - total)}`}
            </span>
          )}
        </div>

        <div className="day-buttons">
          <button className="ghost" onClick={addDay}>날짜 추가</button>
          <button className="ghost" onClick={removeLastDay} disabled={trip.dayPlans.length <= 1}>
            마지막 날 삭제
          </button>
        </div>
      </div>

      {trip.dayPlans.map((ids, i) => (
        <DayPlan
          key={i}
          title={`${i + 1}일차`}
          date={addDays(trip.startDate, i)}
          places={ids.map((id) => placeMap[id]).filter(Boolean)}
          onRemove={(placeId) => removeFromDay(i, placeId)}
        />
      ))}
    </section>
  );
}
