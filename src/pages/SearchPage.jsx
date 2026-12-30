import { useState } from 'react';
import { Search } from 'lucide-react';
import PlaceCard from '../components/PlaceCard.jsx';
import { places } from '../data/places.js';

// 이름, 지역, 분류로 관광지를 거르는 검색 화면입니다.
export default function SearchPage({ trip, onAdd }) {
  const [keyword, setKeyword] = useState('');
  const word = keyword.trim();

  const result = places.filter((p) =>
    [p.name, p.region, p.category].some((text) => text.includes(word)),
  );

  return (
    <section className="page">
      <h2 className="section-title">관광지 검색</h2>

      <label className="search-box">
        <Search size={18} aria-hidden="true" />
        <input
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          placeholder="관광지, 지역, 분류를 검색하세요"
          aria-label="관광지 검색"
        />
      </label>

      {result.length === 0 ? (
        <p className="empty">'{word}' 에 맞는 관광지가 없어요.</p>
      ) : (
        <div className="place-grid">
          {result.map((place) => (
            <PlaceCard
              key={place.id}
              place={place}
              dayCount={trip.dayPlans.length}
              onAdd={onAdd}
            />
          ))}
        </div>
      )}
    </section>
  );
}
