import { useEffect, useState } from 'react';
import { Menu } from 'lucide-react';
import logoUrl from './assets/logos/logo-2-pin.svg';
import PlaceCard from './components/PlaceCard.jsx';
import Planner from './components/Planner.jsx';
import BottomNav from './components/BottomNav.jsx';
import SideMenu from './components/SideMenu.jsx';
import SearchPage from './pages/SearchPage.jsx';
import TripsPage from './pages/TripsPage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';
import BudgetPage from './pages/BudgetPage.jsx';
import MapPage from './pages/MapPage.jsx';
import MemoPage from './pages/MemoPage.jsx';
import { places } from './data/places.js';
import { loadTrip, saveTrip } from './utils/storage.js';
import './styles.css';

export default function App() {
  const [trip, setTrip] = useState(loadTrip);
  // 하단 메뉴에서 고른 화면. 지금은 홈만 실제 내용이 있습니다.
  const [tab, setTab] = useState('home');
  // 모바일 햄버거 메뉴가 열려 있는지
  const [menuOpen, setMenuOpen] = useState(false);
  // 메뉴에서 고른 지역. null 이면 전체 관광지를 보여 줍니다.
  const [region, setRegion] = useState(null);
  const shownPlaces = region ? places.filter((p) => p.region === region) : places;
  // 즐겨찾기 보기일 때만 목록을 바꿉니다.
  const favoriteIds = trip.favorites ?? [];
  const favoritePlaces = places.filter((p) => favoriteIds.includes(p.id));
  const [showFavorites, setShowFavorites] = useState(false);

  // 일정이 바뀔 때마다 LocalStorage 에 저장합니다.
  useEffect(() => {
    saveTrip(trip);
  }, [trip]);

  // 화면 테마를 <html> 에 적용합니다. '시스템'이면 OS 설정(밝기)을 따릅니다.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const apply = () => {
      const choice = trip.theme ?? 'system';
      const isLight = choice === 'light' || (choice === 'system' && media.matches);
      document.documentElement.dataset.theme = isLight ? 'light' : 'dark';
    };
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [trip.theme]);

  // 같은 날짜에 같은 관광지는 두 번 넣지 않습니다.
  const addPlace = (placeId, dayIndex) =>
    setTrip((prev) => ({
      ...prev,
      dayPlans: prev.dayPlans.map((ids, i) =>
        i === dayIndex && !ids.includes(placeId) ? [...ids, placeId] : ids,
      ),
    }));

  // 즐겨찾기를 켜고 끄니다.
  const toggleFavorite = (placeId) =>
    setTrip((prev) => {
      const list = prev.favorites ?? [];
      return {
        ...prev,
        favorites: list.includes(placeId) ? list.filter((id) => id !== placeId) : [...list, placeId],
      };
    });

  // 새 여행: 확인을 받은 뒤 일정만 비우고 제목·예산 등은 그대로 둡니다.
  const startNewTrip = () => {
    if (!window.confirm('지금 일정을 모두 지울까요? 되돌릴 수 없어요.')) return;
    setTrip((prev) => ({ ...prev, dayPlans: prev.dayPlans.map(() => []) }));
    setTab('home');
    setMenuOpen(false);
  };

  return (
    <>
      <header className="app-header">
        <h1>
          <img className="logo-img" src={logoUrl} alt="" aria-hidden="true" />
          여행 플래너
        </h1>
        <p>관광지를 골라 날짜별 일정과 예상 경비를 짜 보세요</p>
        <BottomNav current={tab} onChange={setTab} />
        <button className="menu-button" onClick={() => setMenuOpen(true)} aria-label="메뉴 열기">
          <Menu size={24} />
        </button>
      </header>

      <SideMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        current={tab}
        onChange={(id) => {
          setTab(id);
          setMenuOpen(false);
        }}
        onFavoritesClick={() => {
          setShowFavorites(true);
          setRegion(null);
          setTab('home');
          setMenuOpen(false);
        }}
        onNewTrip={startNewTrip}
        region={region}
        onRegionChange={(r) => {
          setShowFavorites(false);
          setRegion(r === region ? null : r);
          setTab('home');
          setMenuOpen(false);
        }}
        theme={trip.theme ?? 'system'}
        onThemeChange={(value) => setTrip((prev) => ({ ...prev, theme: value }))}
      />

      {tab === 'search' && (
        <main className="layout single">
          <SearchPage trip={trip} onAdd={addPlace} />
        </main>
      )}

      {tab === 'trips' && (
        <main className="layout single">
          <TripsPage trip={trip} />
        </main>
      )}

      {tab === 'settings' && (
        <main className="layout single">
          <SettingsPage trip={trip} setTrip={setTrip} />
        </main>
      )}

      {tab === 'budget' && (
        <main className="layout single">
          <BudgetPage trip={trip} />
        </main>
      )}

      {tab === 'map' && (
        <main className="layout single">
          <MapPage trip={trip} />
        </main>
      )}

      {tab === 'memo' && (
        <main className="layout single">
          <MemoPage trip={trip} setTrip={setTrip} />
        </main>
      )}

      {tab === 'home' && <main className="layout">
        <section>
          <div className="section-head">
            <h2 className="section-title">
              {showFavorites ? '즐겨찾기' : region ? `${region} 관광지` : '관광지 둘러보기'}
            </h2>
            {(region || showFavorites) && (
              <button className="ghost" onClick={() => { setRegion(null); setShowFavorites(false); }}>전체 보기</button>
            )}
          </div>
          {(showFavorites ? favoritePlaces : shownPlaces).length === 0 ? (
            <p className="empty">
              {showFavorites ? '아직 즐겨찾기한 관광지가 없어요. 카드의 하트를 눌러 보세요.' : `${region} 지역 관광지는 아직 없어요.`}
            </p>
          ) : (
            <div className="place-grid">
              {(showFavorites ? favoritePlaces : shownPlaces).map((place) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  dayCount={trip.dayPlans.length}
                  onAdd={addPlace}
                  isFavorite={favoriteIds.includes(place.id)}
                  onToggleFavorite={toggleFavorite}
                />
              ))}
            </div>
          )}
        </section>

        <Planner trip={trip} setTrip={setTrip} />
      </main>}

    </>
  );
}
