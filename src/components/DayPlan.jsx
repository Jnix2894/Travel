import { formatDay, formatWon } from '../utils/date.js';

export default function DayPlan({ title, date, places, onRemove }) {
  const subtotal = places.reduce((sum, p) => sum + p.cost, 0);

  return (
    <article className="day-card">
      <header>
        <h3>{title}</h3>
        <span>{formatDay(date)}</span>
      </header>

      {places.length === 0 ? (
        <p className="empty">아직 일정이 없어요. 관광지 카드에서 추가해 보세요.</p>
      ) : (
        <ul>
          {places.map((p) => (
            <li key={p.id}>
              <span className="plan-name"><p.icon size={16} aria-hidden="true" />{p.name}</span>
              <span>
                {formatWon(p.cost)}
                <button onClick={() => onRemove(p.id)} aria-label={`${p.name} 삭제`}>삭제</button>
              </span>
            </li>
          ))}
        </ul>
      )}

      <footer>하루 예상 경비 {formatWon(subtotal)}</footer>
    </article>
  );
}
