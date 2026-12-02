# alexgo-next landing

추세는 주봉으로, 타이밍은 일봉으로 — alexgo-next 시범 랜딩페이지.

- 정적 페이지: `index.html` + `style.css` + `main.js` (빌드 도구·라이브러리 없음)
- 글꼴: Pretendard (jsDelivr CDN)
- 배포: GitHub Pages (main 브랜치 루트)
- 요구정의: [docs/PRD.md](docs/PRD.md)

## 로컬에서 보기

```sh
python3 -m http.server 8000
# http://localhost:8000
```

## 이미지

`assets/*.webp`는 로컬 앱 화면 캡처입니다. 공개 저장소이므로 캡처 전에 페이지에 CSS를 넣어 가렸고, 가리지 않은 원본은 저장소에 넣지 않았습니다.

| 파일 | 화면 | 가린 것 |
|---|---|---|
| `today.webp` | 오늘 (히어로 · 매수존 지도) | 보유 열 전체 흐림, 매수존 지도의 보유 종목 이름·손익 흐림 |
| `book.webp` | 차트북 | 차트 영역만 잘라냄 (종목 목록 제외). 표시 종목은 관심 종목 |
| `market.webp` | 시장 | 없음 (지수·섹터 정보만) |
| `perf.webp` | 성과 | 손익·배당·승률 수치, 월별 차트 라벨, 종목별 기여·매매별 판정 목록 전체 흐림 |
| `desk.webp` | 관심 | 관심 절반만 잘라냄. 보유 카드·계좌 금액 영역 흐림 |
| `alerts.webp` | 평일 리포트 메일 | 메일 미리보기만 잘라냄. 수신자 목록·발송 이력 숨김 |

## TODO

- [ ] 인스타그램 계정 실제 값으로 교체 (`index.html` 푸터, 지금은 `@alexgo.next` 자리표시자)
- [ ] 전화번호 실제 값으로 교체 (`index.html` 푸터, 지금은 `010-0000-0000` 자리표시자)
