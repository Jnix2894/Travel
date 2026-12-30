import { useState } from 'react';
import { Heart } from 'lucide-react';
import { formatWon } from '../utils/date.js';

export default function PlaceCard({ place, dayCount, onAdd, isFavorite, onToggleFavorite }) {
  const [day, setDay] = useState(0);
  // 사진 주소가 없거나 사진을 못 불러오면 기존 아이콘을 보여 줍니다.
  const [photoFailed, setPhotoFailed] = useState(false);
  // 날짜가 줄어들면 선택값이 범위를 넘지 않도록 맞춥니다.
  const safeDay = Math.min(day, dayCount - 1);
  const Icon = place.icon;
  const showPhoto = place.image && !photoFailed;

  return (
    <article className="place-card">
      {showPhoto ? (
        <div className="place-image has-photo">
          <img src={place.image} alt={place.name} loading="lazy" onError={() => setPhotoFailed(true)} />
        </div>
      ) : (
        <div className="place-image" aria-hidden="true"><Icon size={48} strokeWidth={1.5} /></div>
      )}
      <button
        className={`fav-button${isFavorite ? ' on' : ''}`}
        onClick={() => onToggleFavorite(place.id)}
        aria-label={isFavorite ? '즐겨찾기 해제' : '즐겨찾기 추가'}
        aria-pressed={isFavorite}
      >
        <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
      </button>
      <div className="place-body">
        <span className="badge">{place.region} · {place.category}</span>
        <h3>{place.name}</h3>
        <p>{place.description}</p>
        <p className="cost">예상 경비 {formatWon(place.cost)}</p>
      </div>
      <div className="place-actions">
        <select value={safeDay} onChange={(e) => setDay(Number(e.target.value))} aria-label="추가할 날짜">
          {Array.from({ length: dayCount }, (_, i) => (
            <option key={i} value={i}>{i + 1}일차</option>
          ))}
        </select>
        <button onClick={() => onAdd(place.id, safeDay)}>추가</button>
      </div>
    </article>
  );
}
