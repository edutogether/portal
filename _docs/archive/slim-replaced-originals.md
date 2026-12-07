# 덜어내기 뒤에 고친 절의 원문 (저절로 읽히지 않는 기록)

11/29 덜어내기(기준 f628566) 뒤에 태그 · 감사일 · 시험 수 · 장부 줄이 바뀐 절의 당시 원문이다. 지금 규칙은 원래 파일을 본다.
판정표(`_docs/slim/판정표.md`)가 이 파일을 가리킨다.

## 원문: CLAUDE.md — 정체성

- **저장소**: `github.com/edutogether/portal` · **라이브**: `https://edutogether.kr`
  (Firebase Hosting, 프로젝트 `edutogether-portal`, 계정 `edutogether2015@gmail.com`)
- **구성**: React + TypeScript + Vite. 소스 `src/`, 자산 `public/assets/`, **배포 대상은
  빌드 산출물 `dist/`**(커밋하지 않음 — CI가 배포 직전에 다시 빌드). 명령과 게이트 구성은
  AGENTS.md 참고.
- **상태**: **프리즈됨, 실운영 모드.** 최신 태그는 아래 "프리즈 / 태그" 참고.
- **감사 주기(COMMON_STANDARDS §25, 2026-09-11 확정)**: 정기 종합감사는 **분기 말(3·6·9·12월
  말)**에 돈다 — 마지막은 **2026-10-31**(수시, 점수 10/10, 그날 트리 기준), 다음은 **2026-12-31**.
  그 사이엔 **대표 지시가 있을 때만** 돌리고, 이 세션이 먼저 재감사·재작업을 제안하지 않는다.
  마지막 감사 이후 커밋 수는 `git rev-list --count portal-freeze-20261031-audited-100..main`로 센다.

## 원문: CLAUDE.md — 프리즈 / 태그

- **최신 태그**: `portal-freeze-20261031-audited-100`. ⚠️ 태그 **이름의 날짜만 보고 최신을
  판단하지 말 것** — 과거에 타임스탬프 혼선으로 더 과거 커밋을 가리킨 태그가 있었다.
  헷갈리면 `git log -1 --format=%ci <태그>`로 직접 대조한다.
- **기존 태그는 옮기거나 지우지 않는다.** 다시 고정할 땐 새 날짜 태그를 만든다.
- `.githooks/pre-push`가 `*-freeze-*` 태그의 삭제·강제이동을 차단한다(새 클론에서
  `git config core.hooksPath .githooks` 한 번 필요). 훅은 `--no-verify`로 우회 가능하지만,
  GitHub 저장소 룰셋이 서버 측에서 한 번 더 막는다(bypass actor 없음).

## 원문: _docs/RULES.md — (머리말)

# RULES — Portal 규칙 장부

> Bumm님이 정하거나 바로잡은 것을 **들은 그 자리에서 한 줄로** 적는 장부다(헌법 §12, `COMMON_STANDARDS.md` §38).
> 대화에만 두면 요약 · 전달 · 다음 날에서 샌다. 팀장이 전한 지시도 받은 세션이 여기에 적는다.
> 일을 시작하기 전에 이 표를 끝까지 읽고, 그 일에 걸린 규칙을 **모두** 검사기에 넣는다.
> 바뀐 규칙은 지우지 않고 상태를 «대체됨 → R-n»으로 바꾼다. 사고의 사연은 `.claude/rules/app.md`에 두고 여기엔 규칙만.
> 이 파일은 `CLAUDE.md`의 `@_docs/RULES.md`로 세션마다 저절로 읽힌다 — 한 규칙 한 줄로 짧게 쓰고, 대체된 줄이 쌓이면
> `_docs/archive/RULES-superseded.md`로 옮긴다(번호는 그대로). 일을 시작할 때와 완료 보고에 «읽은 것: R-3 · R-7»을 적는다.
> 원본 양식: `D:\Projects\_shared\doc-kit\`

**«검사» 칸**: 검사기 이름(`scripts/…`, 시험 이름) · «직접 열어 확인»(실제 프로그램으로 연다) · «검사기 없음» 셋 중 하나.
«검사기 없음»이 남아 있으면 그 규칙은 지켜진다는 보장이 없는 것이다 — 그 규칙이 걸린 일을 시작하기 전에 검사기를 만든다.
**«원문» 칸**: 따옴표 «»가 있으면 Bumm님 말씀 그대로, 없으면 «출처: 문서»로 그 규칙이 적힌 곳을 적었다(원문 기록이 남아 있지 않은 줄).
시험 이름은 `tests/` 아래 파일 이름으로 줄였다(예: `locked` = `tests/locked-geometry.spec.js`, `no-autoplay` = `tests/no-autoplay.spec.js`,
`portal` = `tests/portal.spec.js`, `responsive` = `tests/responsive.spec.js`, `player` = `tests/player.spec.js`).

| 번호 | 날짜 | 범위 | 규칙 | Bumm님 원문 | 검사 | 상태 |
|---|---|---|---|---|---|---|
| R-1 | 2026-11-14 | 전체 | 모든 말 · 보고 · 커밋 설명을 한국어로만 쓴다(코드 · 명령어 · 파일 이름 · 원문 인용만 원래 표기). | «뭐라고 얘기하는지 하나도 모르겠어 한글로 말해라» · «다른 채팅들도 제발 영어로 말하지 말라고 해, 심심하면 한 번씩 바뀌어» | 직접 열어 확인 | 유효 |
| R-2 | 2026-09-11 | 전체 | 앱은 정식 이름 하나로만 부른다(CLASSCADE · Poster Studio · Be a Googler · Voice Cinema · Portal · Codyssey · InKY Calculator · AI Ways Incheon · Calendar). 줄임말 · 별명 금지. | «짧게 줄이더라도 공통되게 쓰려고, 이렇게 저렇게 맘대로 부르지 않고 하나로만 부르려고 한다» | 직접 열어 확인 | 유효 |
| R-3 | 2026-10-01 | 화면 문구 · 대화 · 문서 | 느낌표 · 물음표 앞에 한 칸을 띄운다(`촬영 완료 !`). 코드 연산자 · 명령어 · URL · 원문 인용은 제외. | 출처: 헌법 §2, COMMON_STANDARDS §32 | `portal` (카드 소개 문구 느낌표/물음표 앞 띄어쓰기) | 유효 |
| R-4 | 2026-09-08 | 전체 | 한 번에 완성한다 — «일단 · 차선책 · 우회 · 나중에» 금지, 코드에 `TODO`/`FIXME`/`임시` 금지, 검사를 느슨하게 해서 통과시키지 않는다. | 출처: 헌법 §7 | 직접 열어 확인 | 유효 |
| R-5 | 2026-11-21 | 전체 | Bumm님의 지시 · 바로잡음은 들은 자리에서 이 장부에 적는다. 여러 건 작업은 시작 전에 규칙을 전부 모으고, 완료 보고에 «규칙 N · 검사기 통과 N · 빨간불 시험 · 직접 열어 본 N»을 적는다. | 출처: 헌법 §12, COMMON_STANDARDS §38 | 직접 열어 확인 | 유효 |
| R-6 | 2026-11-21 | 전체 | 글자 하나 · 그림 하나 고치는 동안에는 전체 검사기를 돌리지 않고 고친 자리만 연다. 한 덩어리가 끝나면 «이제 검사기를 한 번에 돌리겠습니다»라고 알리고 한 번 돌린다. | «글자 하나 고치는 데도 검사기가 맨날 풀로 돌아 몇 시간씩 걸리고 토큰을 엄청 쓴다» | 직접 열어 확인 | 유효 |
| R-7 | 2026-10-09 | 팀장 보고 | 보고는 지시 하나에 한 번(끝 · 막힘 · 결정 필요일 때만). 결정 질문은 자기 창의 선택 창이 아니라 «번호 + 선택지 + ⭐추천 + 근거»로 팀장에게 보낸다. | «왜 메시징 안 하고 지네꺼에 띄우냐, 일일이 내가 들어가야 되게» (2026-10-10) | 직접 열어 확인 | 유효 |
| R-8 | 2026-10-31 | 배포 | 코드가 바뀌는 push 전에 팀장에게 «배포 직전 한 줄»을 보내고 팀장의 «승인» 답이 올 때까지 push하지 않는다. 문서만 바뀌는 커밋은 해당 없음. | 출처: `.claude/rules/app.md` «배포 직전 절차» (2026-10-31 감사에서 답 전에 두 번 push해 지적받음) | 직접 열어 확인 | 유효 |
| R-9 | 2026-11-19 | 의존성 · CI | Node · 패키지 · 고정 액션은 안정된 최신판만 쓰고 지난 판은 남기지 않는다. 못 올리는 것은 이유와 함께 팀장에게 보고한다(지금 보류: typescript 7 — typescript-eslint가 6.1 미만만 허용). | «안정된 최신판으로 앱이든 웹이든 로컬이든 올리고 지난 판은 지운다» · «앱도 컴퓨터도 최신 버전만 보관하고, 겹치는 이전 버전은 보관하지 않는다» | `npm outdated` · `.github/workflows` 의 `node-version` 확인 | 유효 |
| R-10 | 2026-10-10 | 앱 코드 경계 | 6개 앱의 코드는 이 저장소에서 고치지 않는다. 포털은 링크만 건다. 다른 앱 변경이 필요하면 `CROSS-APP DEPENDENCY: <대상>` 형식으로 팀장에게 보고한다. | «앱 폴더는 그 앱 세션 하나만 연다» (헌법 §1) · 출처: CLAUDE.md LOCKED | 직접 열어 확인 | 유효 |
| R-11 | 2026-08-26 | 카드 링크 | 앱 링크는 전부 새 탭(`target="_blank" rel="noopener noreferrer"`). 앱에 «포털로 돌아가기» 단추를 넣지 않는다. | 출처: CLAUDE.md LOCKED | `portal` (6개 카드 새 탭 연결) | 유효 |
| R-12 | 2026-08-26 | 카드 순서 | 카드 DOM 순서는 Poster Studio → Voice Cinema → QUIZ TOGETHER → CLASSCADE → AI Ways Incheon → Be a Googler. | 출처: CLAUDE.md LOCKED(2026-08-26 대표 지정) | `locked` | 유효 |
| R-13 | 2026-08-26 | 카드 번호 뱃지 | 번호 뱃지(①~⑥)는 되살리지 않는다. | 출처: CLAUDE.md LOCKED(대표가 제거) | `locked` | 유효 |
| R-14 | 2026-08-26 | 그리드 | >1180px는 3열x2행 열 우선, ≤1180px 2열, ≤560px 1열. 좁은 구간은 `grid-auto-flow: row`로 되돌린다. | 출처: CLAUDE.md LOCKED | `locked` · `responsive` | 유효 |
| R-15 | 2026-08-26 | 플레이어 높이 | 플레이어 높이는 카드 그리드 «위쪽 2행»(`SYNC_ROWS = 2`)에 맞춘다. 그리드 전체 높이로 단순화하지 않는다. | 출처: CLAUDE.md LOCKED | `locked` | 유효 |
| R-16 | 2026-08-26 | 플레이어 이음매 | 플레이어-그리드 이음매는 페이지 중심선과 일치한다(`.stage` 1fr/1fr). 바깥 여백이 좌우로 다른 것은 의도다. | 출처: CLAUDE.md LOCKED | `locked` | 유효 |
| R-17 | 2026-08-26 | 반딧불이 | 200개, 경로 애니메이션 3종 균등 순환, delay는 각 입자 자신의 dur에 비례해 뽑는다(고정 범위로 되돌리지 않는다). | 출처: app.md «반딧불이 — 대표가 직접 정한 값»(100→150→200 증량도 대표 지시) | `locked` · `portal` (반딧불이 작동) | 유효 |
| R-18 | 2026-11-02 | 소리 | 방문하면 노래가 **멈춘 채로** 나온다. 자동재생을 되살리지 않고, 페이지의 어떤 조작도 재생을 시작하지 않는다(재생 단추만 시작). 곡이 바뀌는 로드(이전 · 다음 · 곡 끝)만 이어서 재생. | «노래가 멈춘 상태로 화면이 나오게 해. 자동재생하지 않는다.» | `no-autoplay` · `portal` (멈춘 채 대기 · 볼륨 0.5) | 유효 |
| R-19 | 2026-09-09 | 소리 구현 | 소리는 `volume` 하나로만 다루고 `audio.muted`는 쓰지 않는다(음소거 = volume 0). 음소거를 껐다 켜면 직전 값으로, 볼륨 토글 판정은 페이드가 향하는 값으로 한다. | 출처: app.md «소리» | `player` (직전 볼륨 복귀 · 페이드) | 유효 |
| R-20 | 2026-11-02 | 데스크탑 크기 | 1181px 이상의 크기는 폭에 비례하지 않는다(`--u`·`--t` = 1px 고정). `vw` 기반으로 되돌리거나 `zoom`·`transform: scale`로 키우지 않는다. | «엄청 커졌다» (2560px에서 10/27 비례 확대에 대한 지적, 11/2에 되돌림) | `responsive` (1280 · 1920 · 2560 글자 크기 동일) · `locked` | 유효 |
| R-21 | 2026-11-11 | 움직임 | `prefers-reduced-motion` 신호로 연출을 멈추거나 줄이지 않고 `@media (prefers-reduced-motion)` · `matchMedia`로 분기하지 않는다. 확인은 `reduce`와 `no-preference` 둘 다로 한다. | «움직임 줄이기와 상관없이 늘 정상처럼 돈다» | `portal` · `player` (reduce · no-preference 둘 다) | 유효 |
| R-22 | 2026-10-07 | 파비콘 | 파비콘은 EDUTOGETHER 심볼(여백 없이 64x64 투명 PNG) 하나로 고정하고 탭 상태로 바꾸지 않는다. 그림을 바꾸면 주소 끝 `?v=` 날짜도 올린다(지금 `?v=20261008`). | 출처: COMMON_STANDARDS §33(2026-10-07 대표 지시), app.md | `portal` (파비콘 주소 고정) | 유효 |
| R-23 | 2026-09-02 | 음원 | 음원(산울림 〈개구장이〉) 사용 근거는 대표가 종결했다 — 감점 · «미해결» 재론 금지. «저작권 확보 완료» 같은 과장 표현 금지. | 출처: app.md «음원 — 종결된 사안»(2026-09-02 대표 확정) | 직접 열어 확인 | 유효 |
| R-24 | 2026-08-23 | 외부 리소스 | 외부 CDN 리소스에 SRI(`integrity`)를 넣지 않는다. | 출처: app.md «폰트 — SRI 금지»(2026-08-23 프로덕션 폰트 차단 장애) | `scripts/check-inline-script.py` (산출물 HTML에 `integrity=`가 있으면 실패 — 일부러 넣어 빨간불 확인) | 유효 |
| R-25 | 2026-09-08 | CSP | `script-src 'self'` 유지 — 인라인 `<script>` 금지(해시를 추가해서 풀지 않는다). `style-src 'unsafe-inline'`은 유지. | 출처: app.md «CSP» | `scripts/check-inline-script.py` (인라인 `<script>` · 이벤트 핸들러) | 유효 |
| R-26 | 2026-09-09 | 폰트 | 화면에 새 글자가 생기면 Pretendard 서브셋을 다시 만든다. 검사 대상 글자는 렌더된 DOM에서 뽑는다. ⓒ 대신 `©`. | 출처: app.md «폰트» | `scripts/check-font-coverage.py` (`@fonttext` 덤프) | 유효 |
| R-27 | 2026-09-06 | 문구 수정 | 문구 수정 지시는 받은 그대로만 반영한다 — 임의로 문장을 새로 짓거나 `<br>`을 넣지 않는다. 구조를 유지하라는 말이 있으면 최소 변경만. | 출처: app.md «자주 틀리는 것»(2026-09-06 전체를 되돌린 사고) | 직접 열어 확인 | 유효 |
| R-28 | 2026-09-11 | 로딩 화면 | 로딩 화면은 반복 애니메이션 두 바퀴(3200ms)를 채우고, 실제 로드가 끝나기 전엔 사라지지 않으며, 자산이 영영 안 와도 약 8초에 강제로 사라진다. | 출처: COMMON_STANDARDS §27(2026-09-11 대표 지시), app.md | `portal` (로딩 화면 3건) | 유효 |
| R-29 | 2026-09-10 | 앱 주소 | 앱 주소는 여섯 곳(`src/data/apps.ts` · `tests/locked-geometry.spec.js` · `tests/portal.spec.js` · `.github/workflows/link-healthcheck.yml` · `firebase.json` · CLAUDE.md 표)에 함께 고치고, 새 주소가 실제로 200이며 기대 문자열이 본문에 있는지까지 확인한다. 바꾸기 전에 해당 앱 쪽에서 새 오리진 기능 확인을 받는다. | 출처: CLAUDE.md «현재 링크» | `.github/workflows/link-healthcheck.yml` (매일) | 유효 |
| R-30 | 2026-09-10 | 태그 | `*-freeze-*` 태그를 삭제하거나 옮기지 않는다. 다시 고정할 땐 새 날짜 태그를 만든다. 최신 여부는 이름의 날짜가 아니라 `git log -1 --format=%ci <태그>`로 본다. | 출처: CLAUDE.md «프리즈 / 태그» | `.githooks/pre-push` · GitHub 룰셋 | 유효 |
| R-31 | 2026-10-06 | 캡처 | Bumm님께 보여 주는 캡처는 원본 해상도로 찍는다(PC 2560 가로 이상, 모바일 3배, 전 · 후는 따로 파일). 축소본 · 합성본 금지. | 출처: 헌법 §5(2026-10-06 Bumm님 지시 — «전체화면으로 꼼꼼히 집어내신다») | 직접 열어 확인 | 유효 |
| R-32 | 2026-10-08 | 외부 도구 | Bumm님 Chrome이나 돈이 드는 외부 도구를 새로 쓰기 전에 팀장에게 한 줄 보고한다(무엇을 · 몇 분/몇 장 · 비용). 라이브 확인은 세션 자체 브라우저로 한다. | «적어도 보고하고 시작하도록 해, 그래야 니가 알고 나한테 보고하지» | 직접 열어 확인 | 유효 |
| R-33 | 2026-09-09 | 정기 감사 | 정기 종합감사는 분기 말(3 · 6 · 9 · 12월 말)에만 돈다(다음 2026-12-31). 지시가 없으면 이 세션이 먼저 재감사 · 재작업을 제안하지 않는다. | 출처: CLAUDE.md «정체성»(COMMON_STANDARDS §25) | 직접 열어 확인 | 유효 |
| R-34 | 2026-09-09 | 테스트 서버 | 확인용으로 손으로 띄운 `vite preview` 서버는 검증이 끝나는 대로 끄고 보고에 한 줄 남긴다. | 출처: app.md «자주 틀리는 것»(다른 저장소 Playwright가 그 포트에 붙어 12개 실패) | 직접 열어 확인 | 유효 |
| R-35 | 2026-11-26 | 링크 헬스체크 | 매일 한국 시간 08:53에 예약한다(전날 UTC 23:53). | «그럼 링크 헬스체크 예약 시간을 오전 8시 53분으로 바꿔 줘.» | `node scripts/check-healthcheck-schedule.mjs` | 유효 |
| R-36 | 2026-11-29 | 문서 분량 | `CLAUDE.md`는 120줄 이하로 둔다. 규칙은 빼지 않고 사연 · 긴 설명은 `.claude/rules/app.md` · `_docs/RUNBOOK.md`로 옮겨 한 줄 + 가리키는 곳만 남긴다. `@_docs/RULES.md` 불러오기는 그대로. | 출처: 팀장 경유 대표님 지시(11/29 전체 세팅 점검), DOC-STANDARD §2 · COMMON_STANDARDS §41 | `_shared/tools/setup_check.py --no-tools` S-9 | 유효 |

## 원문: .claude/rules/app.md — 명령

- 로컬 실행: `npm run dev`
- 빌드: `npm run build` (타입 검사 + Vite 빌드 + 404.html 자동 복사)
- 테스트: `npm test` (Playwright 54개, 빌드된 `dist/`를 대상으로 돔 — 먼저 빌드할 것)
- 시각 비교: `npm run test:visual` (로컬 전용, 기준 이미지는 gitignore)
- 린트: `npm run lint`
- 배포 전 게이트 수동 확인: `python3 scripts/check-inline-script.py`,
  `python3 scripts/check-font-coverage.py`(`npm test` 뒤에 실행)
- 에뮬레이터: 해당 없음(Firestore·Functions 미사용)

## 원문: CLAUDE.md — LOCKED — 핵심 설계 결정 (되돌리지 말 것)

경위와 기각된 대안은 [_docs/archive/history.md](_docs/archive/history.md)에 있다.

- **앱 링크는 전부 새 탭**(`target="_blank" rel="noopener noreferrer"`). 포털이 원래 탭에
  남아야 앱 탭만 닫으면 선택 화면으로 돌아온다 — 이 구조 덕분에 **각 앱에 "포털로 돌아가기"
  버튼을 넣지 않아도 된다.**
- **앱 코드는 절대 여기서 수정하지 않는다.** 포털은 링크만 건다.
- **카드 DOM 순서**(2026-08-26 대표 지정): Poster Studio → Voice Cinema → QUIZ TOGETHER →
  CLASSCADE → AI Ways Incheon → Be a Googler. 데스크탑 열 우선 채우기와 맞물려 화면 배치는
  윗줄 Poster/Quiz/AI Ways, 아랫줄 Voice/CLASSCADE/Googler가 된다.
- **번호 뱃지(①~⑥)는 완전히 제거됨** — 되살리지 말 것.
- **그리드**: >1180px는 3열x2행 **열 우선**(`grid-auto-flow: column`), ≤1180px 2열,
  ≤560px 1열. 좁은 두 구간은 `grid-auto-flow: row`로 명시적으로 되돌려 데스크탑 열 우선이
  새지 않게 해뒀다.
- **플레이어 높이는 카드 그리드 "위쪽 2행"에 맞춘다**(`SYNC_ROWS = 2`). 그리드 전체 높이에
  맞추는 방식으로 단순화하지 말 것.
- **플레이어-그리드 이음매는 페이지 중심선과 정확히 일치**한다(`.stage`가 1fr/1fr 그리드).
  바깥 여백이 좌우로 다른 것은 **의도된 결과**다 — 같게 맞추려고 되돌리지 말 것.
- **방문하면 노래가 멈춘 채로 나온다**(자동재생 없음, 재생 단추를 눌러야 소리가 남 —
  2026-11-02 대표 지시). 두 번 뒤집힌 결정이니 **자동재생을 되살리지 말 것.** 경위와 구현
  제약은 `.claude/rules/app.md`의 "소리" 절.
- **데스크탑(1181px~) 크기는 폭에 비례하지 않는다**(`--u`·`--t` = 1px 고정) — 다시 비례하게
  만들지 말 것. 경위는 `.claude/rules/app.md` «자주 틀리는 것».

위 항목들은 `tests/locked-geometry.spec.js`가 수치·문자열로 단언한다.

## 원문: CLAUDE.md — 현재 링크 (2026-09-10 기준, 카드 DOM 순서와 동일)

| # | 앱 | URL |
|---|---|---|
| 1 | Poster Studio | `https://poster.edutogether.kr` |
| 2 | Voice Cinema | `https://voice.edutogether.kr` |
| 3 | QUIZ TOGETHER | `https://joo.is/같이교육퀴즈` (Apps Script로 리다이렉트, 외부 서비스) |
| 4 | CLASSCADE | `https://classcade.edutogether.kr` |
| 5 | AI Ways Incheon | `https://incheon.edutogether.kr` |
| 6 | Be a Googler | `https://googler.edutogether.kr` |

**⚠️ 앱 주소는 여섯 곳에 박혀 있다** — `src/data/apps.ts`(실제 사이트),
`tests/locked-geometry.spec.js`, `tests/portal.spec.js`, `.github/workflows/link-healthcheck.yml`
(매일 확인), `firebase.json`(주소 리다이렉트 목적지 — 라이브 검사는 `check_redirects`), 이 표.
하나만 고치면 테스트 · 헬스체크가 옛 주소를 보며 "정상"으로 통과하니 여섯 곳을 함께 고치고,
새 주소가 200이며 기대 문자열이 본문에 있는지까지 확인한다(`web.app`/`github.io` 전수 검색).
**바꾸기 전에 해당 앱 세션에게 새 오리진에서 기능이 실제로 되는지 확인받는다** — 200과 본문
일치는 정적 계층만 본다. 확인이 와도, 검사 초록불은 "함수가 살아있다"이지 "사용자 브라우저가
닿는다"가 아니다. 순서는 `_docs/RUNBOOK.md` §10, AI Ways 경위는 `.claude/rules/app.md`
«자주 틀리는 것».

**CLASSCADE 쪽에서 `edutogether.kr`을 다시 claim하지 않도록 주의** — 그러면 이 포털이
깨진다(경위는 archive).
