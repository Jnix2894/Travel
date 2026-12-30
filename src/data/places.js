import { Landmark, RadioTower, Mountain, Umbrella, Waves, Palette, House, Leaf } from 'lucide-react';

// 관광지 데이터. cost 는 입장료·식사 등을 합친 예상 경비(원)입니다.
// icon 은 lucide 선 아이콘 컴포넌트입니다. 이모지는 OS·브라우저마다 모양이 달라서 쓰지 않습니다.
export const places = [
  { id: 'gyeongbokgung', name: '경복궁', region: '서울', category: '역사', icon: Landmark, lat: 37.5796, lng: 126.977, cost: 3000,
    // 사진: 위키미디어 커먼즈 '경복궁 전경.jpg' (CC BY-SA 4.0, 작성자 이상곤)
    image: 'https://commons.wikimedia.org/wiki/Special:FilePath/경복궁 전경.jpg?width=600', description: '조선 왕조의 대표 궁궐. 수문장 교대식을 볼 수 있어요.' },
  { id: 'namsan', name: '남산서울타워', region: '서울', category: '전망', icon: RadioTower, lat: 37.5512, lng: 126.9882, cost: 16000, description: '서울 시내를 한눈에 내려다볼 수 있는 전망 명소.' },
  { id: 'seongsan', name: '성산일출봉', region: '제주', category: '자연', icon: Mountain, lat: 33.458, lng: 126.9425, cost: 5000, description: '바다 위로 떠오르는 해돋이로 유명한 화산 분화구.' },
  { id: 'hyeopjae', name: '협재해변', region: '제주', category: '해변', icon: Umbrella, lat: 33.3943, lng: 126.2396, cost: 0, description: '맑은 에메랄드빛 바다와 고운 모래사장이 있어요.' },
  { id: 'haeundae', name: '해운대 해수욕장', region: '부산', category: '해변', icon: Waves, lat: 35.1587, lng: 129.1604, cost: 0, description: '부산을 대표하는 넓은 해수욕장.' },
  { id: 'gamcheon', name: '감천문화마을', region: '부산', category: '문화', icon: Palette, lat: 35.0975, lng: 129.0104, cost: 0, description: '계단식 집들과 벽화가 가득한 골목 마을.' },
  { id: 'jeonju', name: '전주 한옥마을', region: '전주', category: '문화', icon: House, lat: 35.815, lng: 127.153, cost: 20000, description: '전통 한옥과 한지, 전주비빔밥을 즐길 수 있어요.' },
  { id: 'boseong', name: '보성 녹차밭', region: '전남', category: '자연', icon: Leaf, lat: 34.7735, lng: 127.244, cost: 4000, description: '계단식으로 펼쳐진 초록 차밭을 걸어볼 수 있어요.' },
];
