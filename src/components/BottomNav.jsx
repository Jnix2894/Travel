import { Home, Search, User, Settings } from 'lucide-react';

// 메뉴 4개. PC에서는 헤더 오른쪽 가로 메뉴, 모바일에서는 화면 아래 고정 메뉴로 CSS가 바꿉니다.
const items = [
  { id: 'home', label: '홈', Icon: Home },
  { id: 'search', label: '검색', Icon: Search },
  { id: 'trips', label: '내 여행', Icon: User },
  { id: 'settings', label: '설정', Icon: Settings },
];

export default function BottomNav({ current, onChange }) {
  return (
    <nav className="bottom-nav" aria-label="하단 메뉴">
      {items.map(({ id, label, Icon }) => (
        <button
          key={id}
          className={`nav-item${current === id ? ' active' : ''}`}
          onClick={() => onChange(id)}
          aria-current={current === id ? 'page' : undefined}
        >
          <Icon size={22} />
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
