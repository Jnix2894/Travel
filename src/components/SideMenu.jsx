import {
  Home, Search, User, Settings, ChevronRight, X, Heart, Plus,
  Landmark, Waves, Palmtree, Castle, Coffee, House, Anchor, Sun, Moon, Monitor,
  Wallet, MapPin, NotebookPen,
} from 'lucide-react';

// 즐겨찾기 아래에 있는 기능 메뉴입니다.
const toolItems = [
  { id: 'budget', label: '예산 현황', Icon: Wallet },
  { id: 'map', label: '지도 보기', Icon: MapPin },
  { id: 'memo', label: '메모장', Icon: NotebookPen },
];

// 햄버거 버튼을 누르면 오른쪽에서 열리는 메뉴입니다. PC·모바일 모두 사용합니다.
const items = [
  { id: 'home', label: '홈', Icon: Home },
  { id: 'search', label: '검색', Icon: Search },
  { id: 'trips', label: '내 여행', Icon: User },
  { id: 'settings', label: '설정', Icon: Settings },
];

// 사진의 아래쪽 항목입니다. 아직 기능은 없고 화면 모양만 맞춰 둡니다.
const regions = [
  { label: '서울', Icon: Landmark },
  { label: '부산', Icon: Waves },
  { label: '제주', Icon: Palmtree },
  { label: '경주', Icon: Castle },
  { label: '강릉', Icon: Coffee },
  { label: '전주', Icon: House },
  { label: '여수', Icon: Anchor },
];

const themes = [
  { value: 'light', label: '밝게', Icon: Sun },
  { value: 'dark', label: '어둡게', Icon: Moon },
  { value: 'system', label: '시스템', Icon: Monitor },
];

export default function SideMenu({
  open, onClose, current, onChange, onFavoritesClick, onNewTrip,
  region, onRegionChange, theme, onThemeChange,
}) {
  return (
    <>
      <div className={`side-overlay${open ? ' open' : ''}`} onClick={onClose} aria-hidden="true" />
      <aside className={`side-menu${open ? ' open' : ''}`} aria-hidden={!open}>
        <div className="side-header">
          <strong>여행 플래너</strong>
          <button className="side-close" onClick={onClose} aria-label="메뉴 닫기">
            <X size={22} />
          </button>
        </div>

        <nav>
          {items.map(({ id, label, Icon }) => (
            <button
              key={id}
              className={`side-item${current === id ? ' active' : ''}`}
              onClick={() => onChange(id)}
              aria-current={current === id ? 'page' : undefined}
            >
              <Icon size={20} />
              <span>{label}</span>
              <ChevronRight size={18} className="side-arrow" />
            </button>
          ))}
          <button className="side-item" onClick={onFavoritesClick}>
            <Heart size={20} />
            <span>즐겨찾기</span>
            <ChevronRight size={18} className="side-arrow" />
          </button>
          {toolItems.map(({ id, label, Icon }) => (
            <button
              key={id}
              className={`side-item${current === id ? ' active' : ''}`}
              onClick={() => onChange(id)}
              aria-current={current === id ? 'page' : undefined}
            >
              <Icon size={20} />
              <span>{label}</span>
              <ChevronRight size={18} className="side-arrow" />
            </button>
          ))}
        </nav>

        <div className="side-body">
          <button className="side-new" onClick={onNewTrip}>
            <Plus size={18} /> 새 여행 만들기
          </button>

          <p className="side-label">지역 바로가기</p>
          <div className="side-chips">
            {regions.map(({ label, Icon }) => (
              <button
                key={label}
                className={`side-chip${region === label ? ' active' : ''}`}
                onClick={() => onRegionChange(label)}
              >
                <Icon size={14} /> {label}
              </button>
            ))}
          </div>

          <p className="side-label">화면 테마</p>
          <div className="side-themes">
            {themes.map(({ value, label, Icon }) => (
              <button
                key={value}
                className={`side-theme${theme === value ? ' active' : ''}`}
                onClick={() => onThemeChange(value)}
              >
                <Icon size={16} /> {label}
              </button>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
