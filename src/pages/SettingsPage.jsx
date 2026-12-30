import { Sun, Moon, Monitor } from 'lucide-react';
import { defaultTrip } from '../utils/storage.js';

const themes = [
  { value: 'light', label: '밝게', Icon: Sun },
  { value: 'dark', label: '어둡게', Icon: Moon },
  { value: 'system', label: '시스템', Icon: Monitor },
];

// 여행 기본 정보를 바꾸고, 일정을 처음 상태로 되돌리는 화면입니다.
export default function SettingsPage({ trip, setTrip }) {
  const updateField = (field, value) =>
    setTrip((prev) => ({ ...prev, [field]: value }));

  const resetTrip = () => {
    if (!window.confirm('모든 일정과 설정을 지울까요? 되돌릴 수 없어요.')) return;
    setTrip(defaultTrip);
  };

  return (
    <section className="page">
      <h2 className="section-title">설정</h2>

      <article className="panel">
        <label className="field">
          여행 제목
          <input
            value={trip.title}
            onChange={(e) => updateField('title', e.target.value)}
          />
        </label>
        <label className="field">
          시작 날짜
          <input
            type="date"
            value={trip.startDate}
            onChange={(e) => updateField('startDate', e.target.value)}
          />
        </label>
        <label className="field">
          예산(원)
          <input
            type="number"
            min="0"
            step="10000"
            value={trip.budget}
            onChange={(e) => updateField('budget', Math.max(0, Number(e.target.value) || 0))}
          />
        </label>
      </article>

      <article className="panel">
        <h3>화면 테마</h3>
        <div className="theme-options">
          {themes.map(({ value, label, Icon }) => (
            <button
              key={value}
              className={`theme-option${(trip.theme ?? 'system') === value ? ' active' : ''}`}
              onClick={() => updateField('theme', value)}
            >
              <Icon size={16} /> {label}
            </button>
          ))}
        </div>
        <p className="empty">시스템은 컴퓨터의 밝기 설정을 따라갑니다.</p>
      </article>

      <article className="panel">
        <h3>일정 초기화</h3>
        <p className="empty">저장된 일정과 설정을 모두 지우고 처음 상태로 되돌립니다.</p>
        <button className="danger" onClick={resetTrip}>전체 초기화</button>
      </article>
    </section>
  );
}
