# 손생님의 블록섬

수업에 쓰려고 만든 웹앱을 블록 섬 지도에 모은 사이트예요. 구역을 누르면 앱이 나오고, 아래로 내리면 전체 목록에서 찾을 수 있어요.

## 앱 추가하기

1. 앱 화면 사진을 가로 640 × 세로 480 크기의 `.webp`로 저장해 `img/apps/`에 넣어요.
2. `app.js`의 `APPS`에 한 줄을 추가해요. `img`에는 파일 이름에서 `.webp`를 뺀 부분을 적어요.

```js
{ zone: 'math', img: 'myapp', name: '앱 이름', desc: '한두 문장 설명', tags: ['3학년 수학', '혼자 하기'], url: 'https://…' },
```

| 항목 | 뜻 |
|---|---|
| `zone` | `social` 무역항, `eco` 강과 산, `math` 숫자 농장, `book` 책 마을, `play` 놀이마당, `class` 학교, `mc` 블록 공방, `office` 교무실 |
| `teacher`, `guide` | 선생님 화면, 진행 설명서 주소(없으면 생략) |
| `kind` | `copy` 구글 시트 사본, `site` 자료, `pc` 프로그램 |
| `shared: true` | '체험용' 표시(입력한 내용이 만든 사람 반의 저장소로 들어가는 앱) |
| `key: '구구단'` | 검색에만 쓰는 비슷한 말 |
| `open: '내려받기'` | '열기' 대신 버튼에 쓸 글자 |
| `noqr: true` | QR 버튼 숨기기 |

앱을 빼려면 그 줄을 지우면 돼요. 앱 개수는 저절로 바뀌어요.

## 파일

- `index.html` 화면 뼈대, `style.css` 모양, `app.js` 앱 목록과 동작
- `img/island-*.webp` 섬 그림(직접 만든 블록 그림), `img/apps/` 앱 화면
- `qrcode.js` [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) (MIT)
- `fonts/` [Black Han Sans](https://fonts.google.com/specimen/Black+Han+Sans) (SIL OFL 1.1)
