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
  { zone: 'social', img: 'baram', name: '바람섬 이장님', desc: '문제를 풀어 특산물을 모으고 무역으로 섬을 키워요.', tags: ['6학년 사회', '마을 경영'], kind: 'copy', url: 'https://docs.google.com/spreadsheets/d/1DAHqfvO0pVXa07Cvh9E_5t5mxYDeQlpZsCBeLoCMcn0/copy' },
  { zone: 'social', img: 'trademap', name: '우리 반 무역 지도', desc: '조사한 수출·수입 품목을 세계 지도 위에 화살표로 이어요.', tags: ['조사 활동', '함께 쓰는 지도'], shared: true, url: PAGES + 'worldtradingmap/' },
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
  { zone: 'play', img: 'bungeo', name: '붕어빵 타이쿤', key: '손 인식', desc: '한 명은 손동작으로 붕어빵을 굽고, 나머지는 문제를 풀어 재료를 모아요.', tags: ['모둠 태블릿 카메라', '교실 TV'], url: 'https://bungeoppang' + CF, guide: 'https://bungeoppang' + CF + 'guide.html' },
  { zone: 'play', img: 'quizrace', name: '퀴즈 레이스', key: '달리기', desc: '4지선다 문제를 맞힐 때마다 내 캐릭터가 3D 트랙을 달려요.', tags: ['학생 각자 기기', '단원 정리'], url: PAGES + 'quiz_race/', teacher: PAGES + 'quiz_race/teacher.html' },
  { zone: 'play', img: 'kong', name: '우리 반 콩콩 달리기', desc: '학생 명단으로 자동 달리기 경주를 열어요. 발표 순서와 모둠을 정할 때 좋아요.', tags: ['전자칠판', '순서 정하기'], noqr: true, url: PAGES + 'classroom_race/' },
  { zone: 'play', img: 'xmas', name: '크리스마스 트리 마을', key: '성탄 AR', desc: '손으로 만든 트리를 태블릿으로 찍으면 눈밭 마을에 심어져요.', tags: ['태블릿 카메라', '전자칠판'], shared: true, url: PAGES + 'christmas_ar/' },
  // 학교
  { zone: 'class', img: 'role', name: '1인 1역할 경매', key: '일인일역', desc: '이름으로 접속해 학급 역할을 경매해요. 5초 동안 새 호가가 없으면 낙찰돼요.', tags: ['역할 정하기', '반 전체 함께'], kind: 'copy', url: 'https://docs.google.com/spreadsheets/d/1ep6j7k-vt82O4G1z0Qz4x7p6_n_m3RCnUjtxzaZ8huI/copy' },
  { zone: 'class', img: 'quizdraw', name: '문제 랜덤 뽑기', desc: '학생이 낸 문제와 정답을 모아 수업 중에 무작위로 뽑아 띄워요.', tags: ['전 과목', '문제 만들기'], shared: true, url: PAGES + 'readingquiz/' },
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
const WARN = '입력한 내용이 만든 사람 반에 저장돼요. 학생 이름은 적지 마세요.';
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
  const more = [a.teacher && ['선생님 화면', a.teacher], a.guide && ['진행 설명서', a.guide]].filter(Boolean)
    .map(([t, u]) => `<a class="link" href="${esc(u)}" target="_blank" rel="noopener">${t}</a>`).join('');
  return `<article class="app" style="--c:${z.color}">
    <a class="pic" href="${esc(a.url)}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="img/apps/${a.img}.webp" width="640" height="480" alt="" loading="lazy"></a>
    <div class="txt"><h3>${esc(a.name)}</h3><p>${esc(a.desc)}</p><ul class="tags">${tags}</ul>${a.shared ? `<p class="warn">${WARN}</p>` : ''}</div>
    <div class="acts"><a class="go" href="${esc(a.url)}" target="_blank" rel="noopener" aria-label="${esc(a.name)} ${label}">${label}</a>${qr ? `<button class="qr" type="button" data-qr="${i}" aria-label="${esc(a.name)} QR 크게 보기">QR</button>` : ''}${more}</div>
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
  if (e.key === 'Escape' && cur && !$('qr').open) goHome();
});

/* 끌어서 옆으로 보기 */
let drag = null, moved = false;
map.addEventListener('pointerdown', e => {
  moved = false;
  if (cur || e.button || e.target.closest('.panel,.tools')) return;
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
function renderList() {
  const words = $('q').value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const range = w => { // 'N학년', '저학년', '고학년'을 학년 범위로
    const g = w.match(/^([1-6])학년$/); if (g) return [+g[1], +g[1]];
    return { '저학년': [1, 2], '중학년': [3, 4], '고학년': [5, 6] }[w];
  };
  const hit = a => {
    const z = zoneOf(a.zone), text = [a.name, a.desc, a.key || '', ...a.tags, z.name, z.sub].join(' ').toLowerCase(), tight = text.replace(/\s/g, '');
    return words.every(w => {
      if (tight.includes(w)) return true;
      const g = range(w); if (!g) return false;
      if (text.includes('전 학년')) return true;
      return [...text.matchAll(/([1-6])(?:~([1-6]))?학년/g)].some(m => +m[1] <= g[1] && g[0] <= +(m[2] || m[1]));
    });
  };
  const found = APPS.filter(a => (pick === 'all' || a.zone === pick) && hit(a));
  for (const b of $('filters').children) b.setAttribute('aria-pressed', b.dataset.z === pick);
  $('count').textContent = words.length ? `${found.length}개를 찾았어요.` : '';
  $('cards').innerHTML = found.length ? `<div class="grid">${found.map(card).join('')}</div>`
    : `<p class="empty">맞는 앱이 없어요. 낱말을 짧게 바꾸거나 '전체'를 눌러 보세요.</p>`;
}
$('q').addEventListener('input', renderList);
$('filters').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { pick = b.dataset.z; renderList(); } });

/* ── QR 크게 보기 ── */
document.addEventListener('click', e => {
  const b = e.target.closest('[data-qr]'); if (!b) return;
  const a = APPS[b.dataset.qr], q = qrcode(0, 'M');
  q.addData(a.url); q.make();
  const n = q.getModuleCount(); let d = '';
  for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (q.isDark(r, c)) d += `M${c + 4} ${r + 4}h1v1h-1z`;
  $('qr-name').textContent = a.name;
  $('qr-img').innerHTML = `<svg viewBox="0 0 ${n + 8} ${n + 8}" role="img" aria-label="${esc(a.name)} 접속 QR" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${n + 8}v${n + 8}H0z"/><path d="${d}"/></svg>`;
  $('qr-url').textContent = a.url.replace(/^https:\/\//, '').replace(/\/$/, '');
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
