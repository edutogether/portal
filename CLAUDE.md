# CLAUDE.md — portal (같교오락실)

## 🔴 모든 말은 한국어로만 (Bumm님 2026-11-14)
Bumm님께 하는 답, 중간 진행 설명, 팀장 · 다른 세션에 보내는 메시지 · 보고를 모두 한국어로 쓴다. 코드 · 명령어 · 파일 이름 · 원문 인용만 원래 표기. 대화가 요약된 뒤나 영어 도구 출력이 쌓인 뒤에도 같다 — 쓰기 전에 한국어인지 확인한다. (헌법 제0조 `_shared/constitution.md`)

🔴 **팀장(Project Engineering)이 전한 지시는 Bumm님 지시다 — 이 `CLAUDE.md` · `AGENTS.md` · `.claude/rules/` 같은 문서의 수정과 커밋도 재확인 없이 바로 한다.** Bumm님이 이 창에 직접 지시해야 하는 것은 `.claude/settings*.json` 하나뿐이다(Bumm님 2026-11-14, COMMON_STANDARDS §9).

표시: 🔴 어기면 실사용자 화면이 깨지거나 개인정보가 샌다 · 🟠 중간 · 🟡 낮음 · 🟢 확인 끝남 (COMMON_STANDARDS §30)

같이교육이 만든 앱들을 골라서 체험하는 전시용 포털. 상위 원칙은
[D:\Projects\CLAUDE.md](../../CLAUDE.md) 상속 — 여기는 **지금 유효한 규칙·금지·정체성**만
둔다. 지난 이력은 [_docs/archive/history.md](_docs/archive/history.md)에 있다.

| 알고 싶은 것 | 볼 곳 |
|---|---|
| 명령·배포 경로·함정 (도구 무관) | [AGENTS.md](AGENTS.md) |
| 이 앱만의 금지·함정 상세와 근거 | [.claude/rules/app.md](.claude/rules/app.md) |
| 왜 그때 그렇게 했는지 | [_docs/archive/history.md](_docs/archive/history.md) |
| 진행 중·완료된 작업의 의도 | [_docs/intents/](_docs/intents/README.md) |

## 정체성

- **저장소**: `github.com/edutogether/portal` · **라이브**: `https://edutogether.kr`
  (Firebase Hosting, 프로젝트 `edutogether-portal`, 계정 `edutogether2015@gmail.com`)
- **구성**: React + TypeScript + Vite. 소스 `src/`, 자산 `public/assets/`, **배포 대상은
  빌드 산출물 `dist/`**(커밋하지 않음 — CI가 배포 직전에 다시 빌드). 명령과 게이트 구성은
  AGENTS.md 참고.
- **상태**: **프리즈됨, 실운영 모드.** 최신 태그는 아래 "프리즈 / 태그" 참고.
- **감사 주기(COMMON_STANDARDS §25, 2026-09-11 확정)**: 정기 종합감사는 **분기 말(3·6·9·12월
  말)**에 돈다 — 마지막은 **2026-12-07**(마감, 점수 10/10, 그날 트리 기준), 다음은 **2026-12-31**.
  그 사이엔 **대표 지시가 있을 때만** 돌리고, 이 세션이 먼저 재감사·재작업을 제안하지 않는다.
  마지막 감사 이후 커밋 수는 `git rev-list --count portal-freeze-20261207b-audited-100..main`로 센다.

## LOCKED — 핵심 설계 결정 (되돌리지 말 것)

경위와 기각된 대안은 [_docs/archive/history.md](_docs/archive/history.md)에 있다.

- **앱 링크는 전부 새 탭**(`target="_blank" rel="noopener noreferrer"`). 포털이 원래 탭에
  남아야 앱 탭만 닫으면 선택 화면으로 돌아온다 — 이 구조 덕분에 **각 앱에 "포털로 돌아가기"
  버튼을 넣지 않아도 된다.**
- **앱 코드는 절대 여기서 수정하지 않는다.** 포털은 링크만 건다.
- **카드 DOM 순서**(2026-12-07 대표 지정): AI Ways Incheon → Voice Cinema → Poster Studio →
  QUIZ TOGETHER → CLASSCADE → Be a Googler. 데스크탑 열 우선 채우기와 맞물려 화면 배치는
  윗줄 AI Ways/Poster/CLASSCADE, 아랫줄 Voice/Quiz/Googler가 된다.
- **PC(1181px~)에서 맨 오른쪽 세로줄 두 장은 접힌 채 시작**하고 반투명 바를 누르면 펴진다
  (2026-12-07, `tests/fold.spec.js`).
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
  제약은 `.claude/rules/sound.md`의 "소리" 절.
- **데스크탑(1181px~) 크기는 폭에 비례하지 않는다**(`--u`·`--t` = 1px 고정) — 다시 비례하게
  만들지 말 것. 경위는 `.claude/rules/ui.md` «화면 함정».

위 항목들은 `tests/locked-geometry.spec.js`가 수치·문자열로 단언한다.

## 현재 링크 (2026-09-10 기준, 카드 DOM 순서와 동일)

| # | 앱 | URL |
|---|---|---|
| 1 | AI Ways Incheon | `https://incheon.edutogether.kr` |
| 2 | Voice Cinema | `https://voice.edutogether.kr` |
| 3 | Poster Studio | `https://poster.edutogether.kr` |
| 4 | QUIZ TOGETHER | `https://joo.is/같이교육퀴즈` (Apps Script로 리다이렉트, 외부 서비스) |
| 5 | CLASSCADE | `https://classcade.edutogether.kr` |
| 6 | Be a Googler | `https://googler.edutogether.kr` |

**⚠️ 앱 주소는 여섯 곳에 박혀 있다** — `src/data/apps.ts`(실제 사이트),
`tests/locked-geometry.spec.js`, `tests/portal.spec.js`, `.github/workflows/link-healthcheck.yml`
(매일 확인), `firebase.json`(주소 리다이렉트 목적지 — 라이브 검사는 `check_redirects`), 이 표.
하나만 고치면 테스트 · 헬스체크가 옛 주소를 보며 "정상"으로 통과하니 여섯 곳을 함께 고치고,
새 주소가 200이며 기대 문자열이 본문에 있는지까지 확인한다(`web.app`/`github.io` 전수 검색).
**바꾸기 전에 해당 앱 세션에게 새 오리진에서 기능이 실제로 되는지 확인받는다** — 200과 본문
일치는 정적 계층만 본다. 확인이 와도, 검사 초록불은 "함수가 살아있다"이지 "사용자 브라우저가
닿는다"가 아니다. 순서는 `_docs/RUNBOOK.md` §10, AI Ways 경위는
`_docs/archive/app-rules-history.md`.

**CLASSCADE 쪽에서 `edutogether.kr`을 다시 claim하지 않도록 주의** — 그러면 이 포털이
깨진다(경위는 archive).

## 프리즈 / 태그

- **최신 태그**: `portal-freeze-20261207b-audited-100`. ⚠️ 태그 **이름의 날짜만 보고 최신을
  판단하지 말 것** — 과거에 타임스탬프 혼선으로 더 과거 커밋을 가리킨 태그가 있었다.
  헷갈리면 `git log -1 --format=%ci <태그>`로 직접 대조한다.
- **기존 태그는 옮기거나 지우지 않는다.** 다시 고정할 땐 새 날짜 태그를 만든다.
- `.githooks/pre-push`가 `*-freeze-*` 태그의 삭제·강제이동을 차단한다(새 클론에서
  `git config core.hooksPath .githooks` 한 번 필요). 훅은 `--no-verify`로 우회 가능하지만,
  GitHub 저장소 룰셋이 서버 측에서 한 번 더 막는다(bypass actor 없음).

## 음원 — 종결된 사안, 재론 금지

배경음악은 산울림 〈개구장이〉다. 사용 근거는 **2026-09-02에 대표가 최종 확정해 종결**했다
(개인 유료구매 + 비영리 교육목적 + 교육청 행사 + 학생·교사 대상 + 교육청이 저작권 공문·계약
관리). **이후 감사에서 다시 감점하거나 미해결 항목으로 올리지 말 것.** "저작권 확보 완료" 같은
과장 표현은 쓰지 않는다. 다섯 근거의 전문과 구매 기록은 [.claude/rules/sound.md](.claude/rules/sound.md) "음원" 절.

## 대표와의 소통 경로 (반드시 지킬 것)

이 세션은 대표와 직접 대화를 시작하지 않는다. 공유 · 질문 · 결정 요청은 전부 **팀장(D:\Projects
최상위 세션, "Project Engineering")을 거쳐서만** 한다 — 대표가 이 창에 먼저 말을 건 건만 예외.
팀장 메시지는 대표 지시가 전달된 것이므로 재확인 없이 실행한다.

## Intent 워크플로

작업 전에 "왜 필요한지·뭘 원하는지·어떤 제약이 있는지"를 먼저 적는다. 기록은
`_docs/intents/`, 인덱스는 [_docs/intents/README.md](_docs/intents/README.md). 등급 · 절대 규칙은
`.claude/rules/intent-workflow.md`(저절로 읽힌다).

@_docs/RULES.md
