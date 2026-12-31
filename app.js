'use strict';
/* ────────────────────────────────────────────────
   앱을 추가하려면 APPS에 한 줄을 더 넣으면 돼요.
   zone  : 아래 ZONES의 id
   img   : img/apps/ 안의 그림 파일 이름(가로 640 × 세로 480)
   tags  : 카드에 붙는 짧은 설명(학년, 쓰는 방법)
   kind  : 'web'(기본) · 'copy'(구글 시트 사본) · 'pc'(프로그램) · 'site'(자료)
   shared: true면 '체험용' 표시가 붙어요.
   key   : 검색에만 쓰는 비슷한 말(없어도 돼요)
   ──────────────────────────────────────────────── */
const PAGES = 'https://ssoonson.github.io/';
const CF = '.romans082627.workers.dev/';

const ZONES = [
  { id: 'social', name: '무역항',        sub: '사회·역사',      color: '#c03d23', desc: '무역과 경제, 우리 역사를 게임으로 겪어 봐요.' },
  { id: 'eco',    name: '강과 산',       sub: '환경·생태',      color: '#22775a', desc: '낙동강 생물을 만나고 기후 변화를 생각해요.' },
  { id: 'math',   name: '숫자 농장',     sub: '수학',           color: '#985808', desc: '곱셈구구, 입체도형, 그래프를 손으로 익혀요.' },
  { id: 'book',   name: '책 마을',       sub: '국어·SW',        color: '#7a5fb8', desc: '맞춤법, 신문 만들기, 첫 코딩을 해요.' },
  { id: 'play',   name: '놀이마당',      sub: '교실 놀이',      color: '#b93457', desc: '문제를 풀며 달리고, 굽고, 몸으로 움직여요.' },
  { id: 'class',  name: '학교',          sub: '학급 운영',      color: '#b5402b', desc: '역할을 정하고, 문제를 뽑고, 작품을 나눠요.' },
  { id: 'mc',     name: '블록 공방',     sub: '마인크래프트',   color: '#3f66c4', desc: '사회정서 수업에 쓰는 월드와 활동지가 있어요.' },
  { id: 'office', name: '교무실',        sub: '선생님 PC 프로그램', color: '#2b6f86', desc: 'Windows 컴퓨터에 띄워 두고 쓰는 도구예요.' }
];

const APPS = [
  // 무역항
  { zone: 'social', img: 'tradegame', name: '교실 무역 탐험대', desc: '모둠마다 한 나라를 맡아 자원을 모으고 물건을 만들어 다른 나라와 사고팔아요.', tags: ['6학년 사회', '모둠끼리'], shared: true, url: 'https://trade-game-zeta.vercel.app/' },
  { zone: 'social', img: 'tradekorea', name: '무역의 시대', key: '고학년 경제 발전', desc: '1953년 부산항에서 시작해 시대마다 정책을 고르며 우리나라 경제를 이끌어요.', tags: ['이야기 게임', '혼자 하기'], url: PAGES + 'trade-korea-1953/' },
  { zone: 'social', img: 'trademap', name: '우리 반 무역 지도', desc: '조사한 수출·수입 품목을 세계 지도 위에 화살표로 이어요.', tags: ['조사 활동', '학급용 주소로 공동 작업'], shared: true, url: PAGES + 'worldtradingmap/' },
  { zone: 'social', img: 'climate', name: '기후 탐험대', desc: '네 곳의 기후 코어를 모으며 자연환경과 생활 모습을 연결해요.', tags: ['탐험 게임', '혼자 하기'], shared: true, url: PAGES + 'climategame/' },
  { zone: 'social', img: 'history', name: '피로 물든 계급장', key: '민주화', desc: '1979년부터 1987년까지를 따라가는 선택형 역사 이야기예요. 6학년 학생들이 쓴 이야기를 다듬었고, 국가 폭력과 죽음을 다뤄요.', tags: ['6학년 역사', '결말 7가지'], url: PAGES + 'simul_history_game/' },
  // 강과 산
  { zone: 'eco', img: 'ecoquest', name: '낙동강 생태 지킴이: 에코 퀘스트', key: '저학년 환경', desc: '낙동강과 대천천을 다니며 토종 생물은 보살피고 외래종은 가려내요.', tags: ['1~2학년', '탐험 게임'], url: 'https://nakdong-eco-quest' + CF },
  { zone: 'eco', img: 'river', name: '우리 동네 물길 탐험', key: '대천천 환경', desc: '학교 둘레 물길 7곳을 걸으며 생물 47종을 찾아 도감에 모아요.', tags: ['1~4학년', '도감·퀴즈·관찰일기'], url: PAGES + 'river_eco_map/' },
  { zone: 'eco', img: 'earth', name: '지구 온도 지키기', desc: '북극곰 보리와 생활 속 실천 미션을 하며 지구 열기를 낮춰요.', tags: ['전 학년', '미니게임'], shared: true, url: PAGES + 'earth_temp_game/' },
  { zone: 'eco', img: 'frayer', name: '기후 변화 프레이어 모델', desc: '기후 변화의 정의, 특징, 예시, 비예시를 적고 그림으로 저장해요.', tags: ['개념 정리', '혼자 하기'], url: PAGES + 'frayermodel/' },
  // 숫자 농장
  { zone: 'math', img: 'gugudan', name: '곱셈구구 두더지 잡기', key: '구구단 저학년', desc: '정답 팻말을 든 두더지를 콩! 잡아요. 연습할 단과 빠르기를 고를 수 있어요.', tags: ['2학년 수학', '혼자 하기'], url: PAGES + 'gugudan/' },
  { zone: 'math', img: 'snowball', name: '눈밭 굴리기 대작전', desc: '원기둥과 구를 굴려 키우며 반지름·높이·둘레·부피가 어떻게 바뀌는지 봐요.', tags: ['6학년 수학', '반 전체 함께'], url: 'https://snowball-roll' + CF, teacher: 'https://snowball-roll' + CF + 'teacher.html' },
  { zone: 'math', img: 'graph', name: '데이터 놀이터', desc: '두 값을 골라 점을 찍고 선으로 이어 나만의 그래프를 만들어요.', tags: ['그래프', '혼자 하기'], url: PAGES + 'graph1/' },
  // 책 마을
  { zone: 'book', img: 'spell', name: '바른말 탐험대', key: '받아쓰기', desc: '헷갈리는 맞춤법을 AI 선생님에게 묻고 문제를 풀어요.', tags: ['2~5학년 국어', 'AI 대화'], url: PAGES + 'spellchecker-agent/' },
  { zone: 'book', img: 'news', name: '우리들의 신문', desc: '모둠이 기사 한 꼭지씩 동시에 쓰고 A3 신문으로 뽑아요.', tags: ['신문 만들기', '모둠 실시간 편집'], url: PAGES + 'class_news/' },
  { zone: 'book', img: 'arrow', name: '화살표 길 찾기 코딩', key: '저학년 블록코딩', desc: '화살표 카드를 순서대로 놓아 강아지를 집까지 보내요. 선생님이 맵을 만들 수도 있어요.', tags: ['1~2학년 SW', '15단계'], url: PAGES + 'arrow-coding/' },
  // 놀이마당
  { zone: 'play', img: 'pose', name: '뼈대 맞추기 대작전', desc: '다가오는 벽의 구멍 모양대로 몸을 맞춰 통과해요. 카메라 영상은 태블릿 밖으로 나가지 않아요.', tags: ['모둠 태블릿 카메라', '교실 TV'], url: 'https://cameragame-physical' + CF, guide: 'https://cameragame-physical' + CF + 'guide.html' },
  { zone: 'play', img: 'bobsleigh', name: '한마음 봅슬레이', key: '썰매 겨울 동계 올림픽', desc: '모둠이 카메라 앞에서 함께 몸을 기울여 눈길을 내려가요. 갈림길 퀴즈도 고를 수 있고, 카메라 영상은 태블릿 밖으로 나가지 않아요.', tags: ['모둠 태블릿 카메라', '교실 TV'], url: 'https://hanmaeum-bobsleigh' + CF, teacher: 'https://hanmaeum-bobsleigh' + CF + 'tv' },
  { zone: 'play', img: 'bungeo', name: '붕어빵 타이쿤', key: '손 인식', desc: '한 명은 손동작으로 붕어빵을 굽고, 나머지는 문제를 풀어 재료를 모아요.', tags: ['모둠 태블릿 카메라', '교실 TV'], url: 'https://bungeoppang' + CF, guide: 'https://bungeoppang' + CF + 'guide.html' },
  { zone: 'play', img: 'quizrace', name: '퀴즈 레이스', key: '달리기', desc: '4지선다 문제를 맞힐 때마다 내 캐릭터가 3D 트랙을 달려요.', tags: ['학생 각자 기기', '단원 정리'], url: PAGES + 'quiz_race/', teacher: PAGES + 'quiz_race/teacher.html' },
  { zone: 'play', img: 'kong', name: '우리 반 콩콩 달리기', desc: '학생 명단으로 자동 달리기 경주를 열어요. 발표 순서와 모둠을 정할 때 좋아요.', tags: ['전자칠판', '순서 정하기'], noqr: true, url: PAGES + 'classroom_race/' },
  { zone: 'play', img: 'xmas', name: '크리스마스 트리 마을', key: '성탄 AR', desc: '손으로 만든 트리를 태블릿으로 찍으면 눈밭 마을에 심어져요.', tags: ['태블릿 카메라', '전자칠판'], shared: true, url: PAGES + 'christmas_ar/' },
  // 학교
  { zone: 'class', img: 'role', name: '1인 1역할 경매', key: '일인일역', desc: '이름으로 접속해 학급 역할을 경매해요. 5초 동안 새 호가가 없으면 낙찰돼요.', tags: ['역할 정하기', '반 전체 함께'], kind: 'copy', url: 'https://docs.google.com/spreadsheets/d/1ep6j7k-vt82O4G1z0Qz4x7p6_n_m3RCnUjtxzaZ8huI/copy' },
  { zone: 'class', img: 'quizdraw', name: '문제 랜덤 뽑기', desc: '학생이 QR이나 방 코드로 들어와 번호·별명으로 문제를 내요. 선생님은 무작위로 뽑고 복구키로 수업을 이어 가요.', tags: ['전 과목', '방 코드 참여', '혼자 체험 가능'], url: PAGES + 'readingquiz/' },
  { zone: 'class', img: 'canva', name: '우리 반 캔바 갤러리', desc: '캔바 작품 링크를 올리면 친구들이 크게 보고 댓글과 점수를 남겨요.', tags: ['작품 나누기', '반 전체 함께'], kind: 'copy', url: 'https://docs.google.com/spreadsheets/d/1a6ivSJQmSmY7LCEcLcSZ_VcPJUmLaYE_R1ShtpXj20M/copy' },
  // 블록 공방
  { zone: 'mc', img: 'mchappy', name: '행복 마을', key: '마크 SEL', desc: '감정을 블록으로 표현하고 마을을 함께 짓는 다섯 차시 수업의 월드, PPT, 활동지예요.', tags: ['사회정서 수업', '자료실'], kind: 'site', url: PAGES + 'mchappy/' },
  { zone: 'mc', img: 'mcsel', name: '마인크래프트로 배우는 사회정서학습', key: '마크 SEL', desc: '부산마인크래프트교육연구회 회원 10명이 만든 월드와 수업 자료를 내려받아요.', tags: ['12차시', '자료실'], kind: 'site', url: PAGES + 'mcsel/' },
  // 교무실
  { zone: 'office', img: 'desk', name: '데스크 플래너', key: '달력 캘린더', desc: '달력, 오늘 할 일, 다가오는 7일 일정을 바탕화면에 띄워 두는 위젯이에요. 지금은 소개만 볼 수 있어요.', tags: ['Windows', '일정 관리'], kind: 'pc', open: '소개 보기', url: PAGES + 'deskplanner_site/' },
  { zone: 'office', img: 'score', name: '모둠 점수판', desc: '수업 화면 오른쪽에 떠 있는 모둠 점수판이에요. PPT 쇼 위에도 보여요.', tags: ['Windows', '설치 없이 실행'], kind: 'pc', open: '내려받기 페이지', url: 'https://github.com/ssoonson/moduum-scoreboard/releases/latest' },
];

/* 그림 속 자리: [가로, 세로] 비율. sign은 이름표, at은 가까이 볼 때 가운데 */
const SPOTS = {
  social: { sign: [.840, .655], at: [.700, .745] },
  eco:    { sign: [.655, .195], at: [.690, .300] },
  math:   { sign: [.402, .692], at: [.425, .700] },
  book:   { sign: [.500, .068], at: [.490, .215] },
  play:   { sign: [.185, .500], at: [.275, .570] },
  class:  { sign: [.485, .335], at: [.500, .445] },
  mc:     { sign: [.280, .215], at: [.295, .345] },
  office: { sign: [.790, .350], at: [.780, .465] }
};

{
const $ = id => document.getElementById(id);
const WARN = '개인 연습이에요. 실명은 쓰지 마세요. 다른 기기와 기록을 공유하지 않아요.';
const lessons = {
  "tradegame": {
    "grades": "56",
    "subject": "사회",
    "activity": "모둠",
    "minutes": 40,
    "devices": "PC 태블릿",
    "steps": [
      "모둠마다 나라를 맡고 생산에 필요한 자원을 한 가지 정해요.",
      "부족한 자원은 다른 나라에 요청하고 물건을 만들어 거래해요.",
      "거래 전후의 자원을 비교하고 무역이 필요한 이유를 발표해요."
    ]
  },
  "tradekorea": {
    "grades": "56",
    "subject": "사회",
    "activity": "개인",
    "minutes": 80,
    "devices": "PC 태블릿",
    "steps": [
      "1차시는 1953년부터 16번째 정책까지 결정해요.",
      "2차시는 나머지 16개 정책을 선택하며 수출과 국민 생활을 비교해요.",
      "보고서 TXT를 저장해 제출해요. 교사는 게임 점수와 함께 선택 이유를 확인하세요."
    ]
  },
  "trademap": {
    "grades": "56",
    "subject": "사회",
    "activity": "개인",
    "minutes": 20,
    "devices": "PC 태블릿",
    "steps": [
      "예시에서 수출국과 수입국을 찾아 화살표 방향을 확인해요.",
      "기록하기에서 두 나라와 조사한 품목을 입력해요. 조사자 칸은 별명으로 작성해요.",
      "목록에서 방향과 단위를 확인하고 보내기에서 기록을 내보내요."
    ]
  },
  "climate": {
    "grades": "56",
    "subject": "사회",
    "activity": "개인",
    "minutes": 20,
    "devices": "PC 태블릿",
    "steps": [
      "지역의 기온과 강수량을 예상하고 별명으로 탐험을 시작하세요.",
      "기후 코어를 모으며 집과 옷차림이 달라지는 이유를 찾아요.",
      "두 지역을 비교하고 개인 연습 결과를 파일로 저장하세요."
    ]
  },
  "history": {
    "grades": "6",
    "subject": "사회",
    "activity": "개인",
    "minutes": 40,
    "devices": "PC 태블릿",
    "steps": [
      "5·18 민주화운동과 국가 폭력에 관한 내용이 나와요. 읽기 전에 교사가 먼저 확인하세요.",
      "선택한 장면과 그렇게 결정한 이유를 한 가지씩 메모해요.",
      "역사의 기록에서 실제 사건을 찾아 창작한 인물 및 결말과 구분해요."
    ]
  },
  "ecoquest": {
    "grades": "12",
    "subject": "통합 과학",
    "activity": "개인",
    "minutes": 20,
    "devices": "PC 태블릿",
    "steps": [
      "별명을 정하고 첫 구역에서 생물 한 종을 찾아요.",
      "생물 카드의 서식지와 특징을 읽고 보호 방법을 골라요.",
      "야외에서는 생물을 잡거나 옮기지 않고 관찰한 특징을 그림으로 남겨요."
    ]
  },
  "river": {
    "grades": "1234",
    "subject": "과학 통합",
    "activity": "개인",
    "minutes": 20,
    "devices": "PC 태블릿",
    "steps": [
      "지도에서 관찰할 장소를 한 곳 정해요. 흔적까지 걸어가 주위를 살펴요.",
      "한 장소를 자세히 보려면 산책길을, 여러 장소를 잇고 싶으면 물길 전체 탐험을 골라요.",
      "도감에서 발견한 생물을 확인하고 관찰일기에 장소와 특징을 적어요. 저장 위치를 확인하세요."
    ]
  },
  "earth": {
    "grades": "123456",
    "subject": "과학 통합",
    "activity": "개인",
    "minutes": 15,
    "devices": "PC 태블릿",
    "steps": [
      "번호나 모둠 별명으로 시작해요. 1~2학년은 읽기 도움을 포함해 20~25분을 권장해요.",
      "하루씩 미션을 수행하고 선택에 따라 열기가 어떻게 변하는지 살펴요.",
      "마지막 기록을 확인하고 우리 교실에서 실천할 행동 하나를 정해요."
    ]
  },
  "frayer": {
    "grades": "3456",
    "subject": "과학 사회",
    "activity": "개인",
    "minutes": 20,
    "devices": "PC 태블릿",
    "steps": [
      "기후 변화의 뜻을 자기 말로 적어요. 번호나 별명은 선택 사항이에요.",
      "특징과 예시, 비예시를 구분해요. 하루의 날씨와 긴 기간의 변화를 비교해요.",
      "네 칸을 모두 채우고 이미지로 저장해요. 같은 탭에서 새로고침해도 이어 쓸 수 있어요."
    ]
  },
  "gugudan": {
    "grades": "23",
    "subject": "수학",
    "activity": "개인",
    "minutes": 10,
    "devices": "PC 태블릿",
    "steps": [
      "연습할 단과 속도를 정해요. 처음에는 느긋하게 시작해요.",
      "정답 팻말을 찾아 누르고 틀린 식을 소리 내어 읽어 봐요.",
      "결과 화면에서 틀린 문제를 다시 풀고 기록을 내려받아요."
    ]
  },
  "snowball": {
    "grades": "6",
    "subject": "수학",
    "activity": "학급",
    "minutes": 15,
    "devices": "PC 태블릿",
    "steps": [
      "첫 화면의 부피 실험에서 반지름을 두 배로 바꾸기 전 결과를 예상해요.",
      "교사가 방을 만들고 학생은 코드로 들어가 도형을 굴려요.",
      "높이를 고정한 원기둥과 구의 부피가 각각 몇 배가 되는지 실험과 비교해요."
    ]
  },
  "graph": {
    "grades": "3456",
    "subject": "수학",
    "activity": "개인",
    "minutes": 15,
    "devices": "PC 태블릿",
    "steps": [
      "가로축과 세로축에 어떤 값을 표시할지 정하고 범위를 맞춰요.",
      "점을 추가하고 선을 이어요. CSV는 x,y 두 열에 숫자를 넣어 준비하세요.",
      "그래프의 변화가 뜻하는 바를 한 문장으로 설명하고 PNG와 CSV를 저장해요."
    ]
  },
  "spell": {
    "grades": "2345",
    "subject": "국어",
    "activity": "개인",
    "minutes": 10,
    "devices": "PC 태블릿",
    "steps": [
      "혼자 풀기에서 학년을 고르고 10문제를 풀어요. 틀리면 힌트를 보고 다시 골라요.",
      "외부 AI 대화는 선택 사항이에요. 이름, 학교, 연락처를 입력하지 않아요.",
      "답변이 정확한지 국어사전이나 선생님과 확인하고 새 문장을 만들어요."
    ]
  },
  "news": {
    "grades": "3456",
    "subject": "국어",
    "activity": "모둠",
    "minutes": 40,
    "devices": "PC 태블릿",
    "steps": [
      "편집 담당을 정하고 모둠 연결 후 한 사람당 기사 한 꼭지를 맡아요.",
      "제목과 본문을 쓰고 사진 사용 허락을 확인해요. 연결이 끊기면 기사 파일도 저장하세요.",
      "인쇄 전에 지면, 이름, 잘린 문장을 확인하고 작업 파일과 최종 PNG를 보관하세요."
    ]
  },
  "arrow": {
    "grades": "12",
    "subject": "통합 정보",
    "activity": "개인",
    "minutes": 15,
    "devices": "PC 태블릿",
    "steps": [
      "바둑이에서 집까지 손가락으로 길을 그려요.",
      "1~8단계는 방향 카드를 순서대로 놓고 9단계부터 반복을 활용해요.",
      "막히면 한 칸씩 실행해 보고 어느 카드를 왜 고쳤는지 말해요."
    ]
  },
  "pose": {
    "grades": "123456",
    "subject": "체육",
    "activity": "모둠",
    "minutes": 10,
    "devices": "태블릿 카메라 전자칠판",
    "steps": [
      "책상과 가방을 치우고 양팔을 벌려도 서로 닿지 않게 서요.",
      "교사는 화면에 방 번호를 띄우고 모둠은 태블릿 연습에서 머리와 발끝 인식을 확인해요.",
      "한 번에 한 명씩 움직이고 힘들면 멈춰요. 사용 후 카메라 탭을 닫아요."
    ]
  },
  "bobsleigh": {
    "grades": "123456",
    "subject": "체육 전교과",
    "activity": "모둠",
    "minutes": 15,
    "devices": "태블릿 카메라 전자칠판",
    "steps": [
      "교사는 선생님 화면에서 방을 만들고 놀이(몸놀이·갈림길 퀴즈)와 난이도, 코스를 골라요.",
      "모둠은 TV의 QR로 들어가 탈 사람 수를 고르고, 모두의 윗몸이 카메라에 나오게 자리를 맞춰요.",
      "출발할 때 팔을 흔들어 밀고, 화살표 쪽으로 함께 몸을 기울여요. 옆 친구와 부딪히지 않게 간격을 두세요."
    ]
  },
  "bungeo": {
    "grades": "3456",
    "subject": "전교과",
    "activity": "모둠",
    "minutes": 10,
    "devices": "태블릿 카메라 전자칠판",
    "steps": [
      "교실 TV에서 방을 열고 모둠별 굽기 담당과 재료 담당을 정해요.",
      "2분간 재료를 모으고 3분간 구워요. 손 인식이 어려우면 터치로만 하기를 선택해요.",
      "마감 화면에서 많이 틀린 문제를 다시 풀고 CSV를 저장해요."
    ]
  },
  "quizrace": {
    "grades": "3456",
    "subject": "전교과",
    "activity": "학급",
    "minutes": 15,
    "devices": "PC 태블릿 전자칠판",
    "steps": [
      "교사가 문제집과 정답을 확인하고 방을 열어요.",
      "학생은 코드와 별명으로 들어가요. 화면이 느리면 2D로 참여해요.",
      "순위와 함께 많이 틀린 문제를 확인하고 풀이를 설명해요."
    ]
  },
  "kong": {
    "grades": "123456",
    "subject": "창체",
    "activity": "학급",
    "minutes": 5,
    "devices": "PC 전자칠판",
    "steps": [
      "명단은 번호나 별명으로 준비하고 참가 인원을 확인해요.",
      "그래픽이 느리면 2D를 선택하고 경주 시작을 눌러요.",
      "결승 순위를 발표 순서에 활용해요. 순위는 무작위로 정해져요."
    ]
  },
  "xmas": {
    "grades": "123456",
    "subject": "미술",
    "activity": "학급",
    "minutes": 20,
    "devices": "태블릿 카메라 전자칠판",
    "steps": [
      "체험은 같은 브라우저 안에서만 보여요. 교실 활동은 교사 화면에서 학급 방을 먼저 준비하세요.",
      "학생은 교사 화면에 표시된 QR로 참여하세요. 얼굴과 이름표를 빼고 작품만 촬영해요.",
      "별명으로 심고 친구의 표현 방법을 감상해요. 교사가 보관할 사진과 정리 시점을 확인해요."
    ]
  },
  "role": {
    "grades": "3456",
    "subject": "창체",
    "activity": "학급",
    "minutes": 20,
    "devices": "PC 태블릿",
    "steps": [
      "우리 반 역할과 책임, 시작 금액을 정해요.",
      "교사 사본에서 학생 번호와 역할을 설정하고 연습 입찰을 해요.",
      "낙찰된 역할과 담당자를 확인하고 남은 역할은 함께 협의해요."
    ]
  },
  "quizdraw": {
    "grades": "123456",
    "subject": "전교과",
    "activity": "학급",
    "minutes": 15,
    "devices": "PC 태블릿 전자칠판",
    "steps": [
      "교사가 방을 만들고 복구키를 따로 보관하세요. 학생에게는 QR만 보여 주세요.",
      "학생이 문제와 정답을 제출하면 과목을 골라 한 문제씩 뽑아요.",
      "정답을 공개하고 문제 목록에서 CSV를 내려받으세요."
    ]
  },
  "canva": {
    "grades": "3456",
    "subject": "미술 정보",
    "activity": "학급",
    "minutes": 20,
    "devices": "PC 태블릿",
    "steps": [
      "작품의 사진과 개인정보를 점검하고 학교에서 허용하는 보기 권한으로 링크를 준비해요.",
      "교사 사본에서 예시 작품 한 개를 등록하고 학생 화면에서 열리는지 확인해요.",
      "친구 작품의 장점을 구체적으로 댓글로 남겨요. 수업 뒤 링크 공개 범위를 다시 확인하세요."
    ]
  },
  "mchappy": {
    "grades": "3456",
    "subject": "창체 도덕",
    "activity": "모둠",
    "minutes": 40,
    "devices": "PC 태블릿",
    "steps": [
      "전체 12차시 중 행복 마을을 활용하는 3·7·10·11·12차시 자료예요.",
      "오늘의 학생 미션을 읽고 나의 감정 방, 공공시설 또는 쉼터를 만들어요.",
      "작품 사진과 선택한 이유를 활동지에 남겨요. 다음 차시를 위해 월드를 내보내세요."
    ]
  },
  "mcsel": {
    "grades": "123456",
    "subject": "창체 도덕",
    "activity": "모둠",
    "minutes": 40,
    "devices": "PC 태블릿",
    "steps": [
      "학년과 사회정서 역량을 고른 뒤 자료의 운영 방식을 확인해요.",
      "교사와 학생의 버전을 맞추고 월드 복사본에서 모둠 접속을 시험해요.",
      "작품 상세 화면에서 자료 폴더를 열어 필요한 월드와 활동지를 함께 받아요."
    ]
  },
  "desk": {
    "grades": "0",
    "subject": "교사",
    "activity": "교사",
    "minutes": 0,
    "devices": "Windows",
    "steps": [
      "기능 소개와 일정 관리 예시를 확인하세요.",
      "캘린더 동기화에 필요한 권한과 개인정보 처리방침을 확인하세요.",
      "현재 설치 파일을 제공하지 않는 소개 페이지입니다."
    ]
  },
  "score": {
    "grades": "0",
    "subject": "교사",
    "activity": "교사",
    "minutes": 0,
    "devices": "Windows 전자칠판",
    "steps": [
      "최신 버전 화면 아래 Assets를 펼쳐요.",
      "Source code 대신 Windows 휴대용 실행 파일을 골라요. 학교의 실행 정책을 확인하세요.",
      "화면 오른쪽 손잡이에 마우스를 올리고 PPT 쇼에서 점수 버튼을 시험해요."
    ]
  }
};
for (const a of APPS) {
  const l = a.lesson = lessons[a.img] || {grades:'',subject:'',activity:'',minutes:0,devices:'',steps:[]};
  const g = l.grades;
  l.group = g==='0' ? '교사용' : g==='123456' ? '전 학년' : g ? g[0]+(g.length>1?'~'+g.slice(-1):'')+'학년' : '';
  if (a.shared) {
    a.url += '?demo=1';
    a.open='연습하기';
  }
  switch (a.img) {
    case 'tradegame':
      a.url+='&c=demo'+crypto.getRandomValues(new Uint32Array(1))[0].toString(36);
      a.tip='연습은 선생님 탭에서 시작해요. 모둠끼리 거래할 때는 선생님이 따로 만든 학급 주소를 쓰세요.';
      break;
    case 'trademap': case 'climate': case 'earth':
      a.tip='수업 기록을 제출하려면 선생님이 따로 안내한 수업 주소로 접속하세요.'; break;
    case 'xmas':
      a.open='교사 체험'; a.qrUrl=a.url+'&mode=student';
      a.extra=['학생 체험',a.qrUrl];
      a.tip='여기서 여는 QR은 학생 화면 체험용이에요. 여러 기기로 함께하려면 학급 방에서 만든 QR을 사용하세요.'; break;
    case 'tradekorea': a.extra=['교사용 TXT 평가',a.url+'assessment.html']; break;
    case 'spell':
      a.url+='practice.html'; a.open='혼자 풀기'; a.tags=['맞춤법 60문장','AI 선택'];
      a.desc='헷갈리는 맞춤법을 혼자 연습해요. AI 대화는 안내를 읽고 선택할 수 있어요.'; break;
    case 'quizrace': case 'kong': a.extra=['2D로 열기',a.url+'?mode=2d']; break;
    case 'desk': a.open='일정 체험'; a.desc='바탕화면에 오늘 할 일과 일주일 일정을 보여 주는 Windows 위젯이에요. 웹에서 예시로 체험해요.';break;
    case 'quizdraw': a.desc='혼자 문제 뽑기를 연습하거나 방 코드로 참여해요. 여러 기기에서 함께하려면 Supabase 연결이 필요해요.'; break;
    case 'bungeo': a.tags=['손동작 또는 터치','교실 TV']; break;
  }
  if(l.group) {
    a.tags = a.tags.filter(t=>!/^([1-6](~[1-6])?학년|전 학년)( 사회| 수학| 국어| 역사| SW)?$/.test(t));
    a.tags.unshift(l.group);
  }
  if (l.minutes) a.tags.push('약 '+l.minutes+'분');
}
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const zoneOf = id => ZONES.find(z => z.id === id);
const inZone = id => APPS.filter(a => a.zone === id);
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const sheet = matchMedia('(max-width:899px) and (min-height:561px),(max-width:899px) and (orientation:portrait)'); // 패널이 아래에서 올라오는 화면

/* ── 앱 카드 ── */
function card(a) {
  const i = APPS.indexOf(a);
  const label = a.open || (a.kind === 'copy' ? '사본 만들기' : a.kind === 'site' ? '자료 보기' : '열기');
  const qr = !a.kind && !a.noqr;
  const z = zoneOf(a.zone);
  const tags = `<li class="zone">${esc(z.sub)}</li>` + a.tags.map(t => `<li>${esc(t)}</li>`).join('') + (a.shared ? '<li class="shared">체험용</li>' : '');
  const more = [a.extra, a.teacher && ['선생님 화면', a.teacher], a.guide && ['진행 설명서', a.guide]].filter(Boolean)
    .map(([t, u]) => `<a class="link" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`).join('');
  return `<article class="app" style="--c:${z.color}">
    <a class="pic" href="${esc(a.url)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="img/apps/${a.img}.webp" width="640" height="480" alt="" loading="lazy"></a>
    <div class="txt"><h3>${esc(a.name)}</h3><p>${esc(a.desc)}</p><ul class="tags">${tags}</ul>${a.shared ? `<p class="warn">${WARN}</p>` : ''}</div>
    <div class="acts"><a class="go" href="${esc(a.url)}" target="_blank" rel="noopener" aria-label="${esc(a.name)} ${label}">${label}</a>${qr ? `<button class="qr" type="button" data-qr="${i}" aria-label="${esc(a.name)} QR 크게 보기">${a.qrUrl?'학생 QR':'QR'}</button>` : ''}<button class="qr" type="button" data-how="${i}" aria-label="${esc(a.name)} 사용 안내">${a.kind==='copy'?'사본·배포 안내':a.kind==='pc'?'사용 안내':'수업 안내'}</button>${more}</div>
  </article>`;
}

/* ── 지도 카메라 ── */
const map = $('map'), stage = $('stage'), signs = $('signs'), panel = $('panel');
const SW = 1600, SH = 1000;
let cam = { x: SW / 2, y: SH / 2, s: 1 }, goal = null, cur = null, raf = 0;

signs.innerHTML = ZONES.map(z => `<a class="sign" href="#${z.id}" data-id="${z.id}" style="--c:${z.color}"><b>${z.name}</b><span>${z.sub}</span></a>`).join('');
const signEls = [...signs.children];

function home() {
  const w = map.clientWidth, h = map.clientHeight, narrow = w < 760 && h > w;
  // 섬이 화면에 다 들어오는 크기. 좁은 화면에서는 조금 크게 두고 옆으로 끌어서 본다
  const s = narrow ? Math.min(Math.max(w / 1330, .50), h / 1000) : Math.min(w / 1330, h / 985);
  return { x: narrow ? 800 : 792, y: narrow ? 470 : 468, s };
}
function closeUp(id) {
  const w = map.clientWidth, h = map.clientHeight, [ax, ay] = SPOTS[id].at;
  const side = !sheet.matches, pw = side ? panel.offsetWidth + 40 : 0, ph = side ? 0 : h * .60;
  const s = Math.max(home().s * 1.35, Math.min((w - pw) / 600, (h - ph) / 440));
  return { x: ax * SW + pw / 2 / s, y: ay * SH + ph / 2 / s, s };
}
function clampCam(c) {
  const hw = map.clientWidth / 2 / c.s;
  const lo = Math.min(130 + hw - 60, 800), hi = Math.max(1420 - hw + 60, 800);
  c.x = Math.min(Math.max(c.x, lo), hi);
  return c;
}
function draw() {
  const w = map.clientWidth, h = map.clientHeight;
  const tx = w / 2 - cam.x * cam.s, ty = h / 2 - cam.y * cam.s;
  stage.style.transform = `translate(${tx}px,${ty}px) scale(${cam.s})`;
  for (const el of signEls) {
    const [px, py] = SPOTS[el.dataset.id].sign;
    el.style.transform = `translate(${tx + px * SW * cam.s}px,${cur ? ty + py * SH * cam.s : Math.max(ty + py * SH * cam.s, el.offsetHeight + 8)}px) translate(-50%,-100%)`;
  }
}
function fly(to) {
  cancelAnimationFrame(raf);
  if (calm.matches) { cam = to; draw(); return; }
  const from = { ...cam }, t0 = performance.now(), dur = 750;
  goal = to;
  const step = t => {
    const k = Math.min(1, Math.max(0, (t - t0) / dur)), e = 1 - Math.pow(1 - k, 3);
    cam = { x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e, s: from.s * Math.pow(to.s / from.s, e) };
    draw();
    if (k < 1) raf = requestAnimationFrame(step); else goal = null;
  };
  raf = requestAnimationFrame(step);
}

/* ── 구역 열고 닫기 (주소의 # 뒤 이름을 따른다) ── */
let quiet = 0; // 구역을 열거나 닫은 직후의 겹친 누름은 무시
function openZone(id, focus) {
  quiet = performance.now() + 450;
  const z = zoneOf(id), i = ZONES.indexOf(z), n = ZONES.length;
  cur = id;
  panel.style.setProperty('--c', z.color);
  $('panel-name').textContent = z.name;
  $('panel-desc').textContent = z.desc;
  $('panel-apps').innerHTML = inZone(id).map(card).join('');
  $('panel-apps').scrollTop = 0;
  $('prev').textContent = '이전: ' + ZONES[(i + n - 1) % n].name;
  $('next').textContent = '다음: ' + ZONES[(i + 1) % n].name;
  panel.hidden = false;
  map.classList.add('close-up');
  signEls.forEach(el => el.toggleAttribute('aria-current', el.dataset.id === id));
  fly(closeUp(id));
  if (focus) $('panel-name').focus({ preventScroll: true });
}
function closeZone() {
  if (!cur) return;
  quiet = performance.now() + 450;
  const back = signEls.find(el => el.dataset.id === cur);
  cur = null;
  panel.hidden = true;
  map.classList.remove('close-up');
  signEls.forEach(el => el.removeAttribute('aria-current'));
  fly(home());
  back.focus({ preventScroll: true });
}
function route(first) {
  const id = location.hash.slice(1);
  if (zoneOf(id)) { map.scrollIntoView({ block: 'start', behavior: 'instant' }); openZone(id, !first); }
  else if (cur) closeZone();
}
const goHome = () => location.replace('#map'); // 닫은 구역이 뒤로 가기에 다시 열리지 않게
addEventListener('hashchange', () => route(false));
$('close').onclick = goHome;
const hop = d => { const i = ZONES.findIndex(z => z.id === cur); location.replace('#' + ZONES[(i + d + ZONES.length) % ZONES.length].id); };
$('prev').onclick = () => hop(-1);
$('next').onclick = () => hop(1);
addEventListener('keydown', e => {
  if (e.key === 'Escape' && cur && !$('qr').open && !$('how').open) goHome();
});

/* 끌어서 옆으로 보기 */
let drag = null, moved = false;
map.addEventListener('pointerdown', e => {
  moved = false;
  if (cur || e.button || e.target.closest('.panel,.tools,.zone-jump')) return;
  drag = { id: e.pointerId, x: e.clientX, cx: cam.x };
});
map.addEventListener('pointermove', e => {
  if (!drag || drag.id !== e.pointerId) return;
  const d = e.clientX - drag.x;
  if (!moved && Math.abs(d) < 8) return;
  if (!moved) { moved = true; cancelAnimationFrame(raf); map.setPointerCapture(e.pointerId); }
  cam = clampCam({ ...cam, x: drag.cx - d / cam.s }); draw();
});
const drop = () => { drag = null; setTimeout(() => { moved = false; }, 60); };
map.addEventListener('pointerup', drop);
map.addEventListener('pointercancel', drop);
map.addEventListener('click', e => {
  if (moved || (e.detail && performance.now() < quiet)) { e.preventDefault(); e.stopPropagation(); moved = false; return; }
  if (cur && !e.target.closest('.panel,.tools,.sign')) goHome();
}, true);
map.addEventListener('dragstart', e => e.preventDefault());

/* 키보드로 이름표에 갔을 때 화면 밖이면 보이게 */
signs.addEventListener('focusin', e => {
  if (cur || !e.target.matches(':focus-visible')) return;
  const r = e.target.getBoundingClientRect();
  if (r.left < 0 || r.right > map.clientWidth) fly(clampCam({ ...cam, x: SPOTS[e.target.dataset.id].sign[0] * SW }));
});

const ro = new ResizeObserver(() => { cancelAnimationFrame(raf); cam = cur ? closeUp(cur) : home(); draw(); });
ro.observe(map);

/* ── 낮과 밤 ── */
function setTime(t) {
  const night = t === 'night', img = $('night');
  if (night && !img.getAttribute('src')) img.src = innerWidth <= 700 ? 'img/island-night-s.webp' : 'img/island-night.webp';
  const on = () => { document.body.dataset.time = t; };
  if (night && !img.complete) { img.onload = on; img.onerror = on; } else on();
  $('time').textContent = night ? '낮 보기' : '밤 보기';
  try { localStorage.setItem('island-time', t); } catch {}
}
let time = 'day';
try { time = localStorage.getItem('island-time') === 'night' ? 'night' : 'day'; } catch {}
if (time === 'night') setTime('night');
$('time').onclick = () => setTime(time = time === 'day' ? 'night' : 'day');

/* ── 목록 ── */
let pick = 'all';
$('total').textContent = APPS.length;
$('filters').innerHTML = `<button type="button" data-z="all">전체 ${APPS.length}</button>` +
  ZONES.map(z => `<button type="button" data-z="${z.id}">${z.sub} ${inZone(z.id).length}</button>`).join('');

const fields = [
  ['grades','학년',['1','2','3','4','5','6','0']],
  ['subject','교과',[...new Set(Object.values(lessons).flatMap(l=>l.subject.split(' ')))]],
  ['activity','진행 방식',['개인','모둠','학급','교사']],
  ['devices','기기',['PC','태블릿','카메라','전자칠판','Windows']],
  ['minutes','활동 시간',['10','15','20','40','80']]
];
const optionName = (key,v) => key==='grades' ? (v==='0'?'교사용':v+'학년') : key==='minutes' ? v+'분 이내' : v;
$('filters').insertAdjacentHTML('afterend','<div id="options">'+fields.map(([key,label,values])=>
  '<label>'+label+'<select id="f-'+key+'"><option value="">전체</option>'+values.map(v=>'<option value="'+v+'">'+optionName(key,v)+'</option>').join('')+'</select></label>').join('')+
  '<button class="btn" id="clear-all" type="button">조건 지우기</button></div><small>학년과 시간은 수업 준비를 위한 권장값이에요. 여러 차시 자료는 한 차시 기준이며, 무역의 시대는 두 차시예요.</small>');
$('options').onchange=renderList;
$('clear-all').onclick=()=>{
  pick='all'; $('q').value='';
  fields.forEach(([k])=>$('f-'+k).value='');
  renderList(); $('q').focus({preventScroll:true});
};
$('list-name').insertAdjacentHTML('afterend','<a href="#map" class="back-map">↑ 섬 지도로</a>');
document.body.insertAdjacentHTML('beforeend','<dialog id="how" aria-labelledby="how-title"><form method="dialog"><button class="btn">닫기</button></form><div id="how-content"></div></dialog>');
$('map').insertAdjacentHTML('beforeend','<button class="zone-jump" id="jump" type="button">↔ 지도를 밀거나 전체 구역 보기</button>');
const showHow = html => {
  $('how-content').innerHTML=html;
  $('how').showModal(); $('how').scrollTop=0;
};
$('jump').onclick=()=>showHow('<h2 id="how-title">전체 구역</h2><div class="zone-menu">'+ZONES.map(z=>'<a class="btn" href="#'+z.id+'">'+z.sub+'</a>').join('')+'</div>');
$('how').onclick=e=>{if(e.target.closest('a')) $('how').close()};
const deploy='<h3>우리 반 전용 주소 만들기</h3><ol><li>교사 계정으로 사본을 만들고 학교와 학급을 구분할 수 있게 파일 이름을 정하세요.</li><li>사본에서 예시 데이터를 확인하고 확장 프로그램 → Apps Script를 여세요.</li><li>배포 → 새 배포 → 유형 선택 → 웹 앱을 선택하세요. 실행 계정을 확인하고 학교 정책에 따라 접속 대상을 제한하세요.</li><li>필요한 권한을 검토해 승인하고 배포한 웹 앱 주소(/exec)를 복사하세요. 원본 시트와 편집 주소는 교사만 보관하세요.</li><li>학생 계정으로 예시 한 건을 제출해 사본에만 기록되는지 확인한 뒤 웹 앱 주소를 나눠 주세요.</li></ol>';
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-how]'); if(!b)return;
  const a=APPS[b.dataset.how],l=a.lesson;
  showHow('<h2 id="how-title">'+esc(a.name)+'</h2><p>'+[l.group,l.subject,l.activity,l.devices,l.minutes?'약 '+l.minutes+'분':''].filter(Boolean).map(esc).join(' · ')+'</p>'+
    (a.shared?'<p class="warn">'+WARN+' '+esc(a.tip||'')+'</p>':'')+
    (a.kind==='copy'?deploy:'')+'<h3>'+(a.kind==='pc'?'사용 순서':'활동 순서')+'</h3><ol>'+l.steps.map(t=>'<li>'+esc(t)+'</li>').join('')+'</ol>'+
    '<a class="btn" href="'+esc(a.url)+'" target="_blank" rel="noopener">'+esc(a.open||(a.kind==='copy'?'사본 만들기':'열기'))+'</a>');
});
function renderList() {
  const words = $('q').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const selected=fields.map(([k])=>[k,$('f-'+k).value]).filter(([,v])=>v);
  const hit = a => {
    const l=a.lesson;
    if(!selected.every(([k,v])=>k==='grades'?l.grades.includes(v):k==='minutes'?l.minutes>0 && l.minutes<=Number(v):l[k].split(' ').includes(v)))return false;
    const tight=[a.name,a.desc,a.key||'',...a.tags,l.subject,l.activity,l.devices,zoneOf(a.zone).sub].join('').toLowerCase().replace(/\s/g,'');
    return words.every(w=>{
      const grades=({'저학년':'12','중학년':'34','고학년':'56'})[w] || w.match(/^([1-6])학년$/)?.[1];
      return typeof grades==='string' ? [...grades].some(g=>l.grades.includes(g)) : tight.includes(w);
    });
  };
  const found = APPS.filter(a => (pick === 'all' || a.zone === pick) && hit(a));
  for (const b of $('filters').children) b.setAttribute('aria-pressed', b.dataset.z === pick);
  $('count').textContent = `전체 ${APPS.length}개 중 ${found.length}개`;
  $('cards').innerHTML = found.length ? `<div class="grid">${found.map(card).join('')}</div>`
    : `<p class="empty">맞는 앱이 없어요. 낱말을 바꾸거나 ‘조건 지우기’를 눌러 보세요.</p>`;
}
$('q').addEventListener('input', renderList);
$('filters').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pick = b.dataset.z; renderList(); } });

/* ── QR 크게 보기 ── */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-qr]'); if (!b) return;
  const a = APPS[b.dataset.qr], q = qrcode(0, 'M');
  const target=a.qrUrl||a.url; q.addData(target); q.make();
  const n = q.getModuleCount(); let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + 4} ${r + 4}h1v1h-1z`;
  $('qr-name').textContent = a.name + (a.qrUrl?' · 학생 체험':'');
  $('qr-img').innerHTML = `<svg viewBox="0 0 ${n + 8} ${n + 8}" role="img" aria-label="${esc(a.name)} 접속 QR" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path d="${d}"/></svg>`;
  $('qr-url').textContent = target.replace(/^https:\/\//, '').replace(/\/$/, '');
  $('qr-warn').textContent = a.shared ? WARN : '';
  $('qr').showModal();
  try { history.pushState({ qr: 1 }, ''); } catch {} // 뒤로 가기를 누르면 QR부터 닫히게
});
addEventListener('popstate', () => { if ($('qr').open) $('qr').close(); });
$('qr').addEventListener('close', () => { if (history.state && history.state.qr) history.back(); });
$('qr-close').onclick = () => $('qr').close();
$('qr').addEventListener('click', e => { if (e.target === $('qr')) $('qr').close(); });

renderList();
cam = home(); draw();
route(true);
}
