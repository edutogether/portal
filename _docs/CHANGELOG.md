# CHANGELOG — 같교오락실 포털

무엇이 언제 왜 바뀌었는지. 감사 이력의 사실은 현황판(`STATUS_REGISTRY.md`)이 아니라
여기다(`D:\Projects\_shared\DOC-STANDARD.md`).

**2026-09-09부터 기록한다.** 그 이전 이력은 지우지 않고 두 곳에 있다: 굵직한 결정과
경위는 [`_docs/archive/history.md`](archive/history.md), 그 시점의 스캔·감사 전문은
프리즈 태그 메시지(`git show portal-freeze-20260813` 등, `CLAUDE.md`의 "프리즈 / 태그"
참고)에 있다.

각 줄은 리포지토리 레벨 변경(배포로 이어진 커밋)만 다룬다 — 문서 정리·재개 지점 갱신
같은 §19 배경작업의 세부 커밋은 묶어서 한 줄로 남긴다.

## 2026-09-09

- **fix**: AI Ways Incheon 카드 주소를 커스텀 도메인(`incheon.edutogether.kr`)으로
  교체했다가, 배포 후 그 도메인에서 Functions 호출이 전부 CORS로 거부되는 것을 발견해
  `.web.app` 주소로 되돌렸다 — 화면은 뜨지만 학교 검색·가입·기록 저장이 전부
  안 되는 상태였다. AI Ways 세션이 오리진에서 기능이 된다고 확인해 줄 때까지
  되돌리지 않는다. CLASSCADE는 커스텀 도메인 그대로 유지(정상 동작 확인).
  (`b9d8789`, `3665644`, `1fb86ff`, `9dfd690`)
- **feat**: 방문하면 소리가 나게 뒤집었다(볼륨 0→50% 부드러운 페이드). 2026-08-31엔
  반대로 "항상 음소거 시작"이었으나 대표 지시로 재반전. 자동재생이 정책으로
  거부되면 페이지 안 조작(단, 앱 카드로 나가는 클릭은 제외)에서 재생을 시작하는
  폴백을 유지. (`1488e7b`, `c373686`)
- **test**: Playwright 테스트 서버를 파이썬 내장 서버에서 `vite preview`로 바꿨다 —
  파이썬 서버가 HTTP Range를 지원하지 않아 오디오 탐색(`currentTime` 설정) 검증이
  아예 불가능한 상태였다. (`0525676`)
- **chore**: QUIZ TOGETHER 썸네일 브리프 12개 중 최종본(16차) 하나만 남기고 정리 —
  미추적 상태였던 9개를 먼저 커밋해 되돌릴 수 있게 한 뒤 11개를 삭제.
  (`80a407c`, `4a39d0f`)
- **docs**: `CLAUDE.md`를 상시 로드 문서 역할에 맞게 226→102줄로 재구성, 옮긴
  내용은 `AGENTS.md`·`.claude/rules/app.md`·`_docs/archive/history.md`로 분산.
  intent-kit 사본(`intent-workflow.md`, `_docs/intents/README.md`)을 원본 최신본과
  동기화. `portal-freeze-20260909-audited-100` 태그. (`6cc3caf`, `82e4ed0`, `262ea60`)
- **fix**: QUIZ TOGETHER 카드 썸네일을 1672×941(원본 그대로 배포 중이던 것)에서
  800×450(16:9)로 재인코딩 — 표시 크기는 같은데 전송량만 두 배였다. 원본은
  `_docs/archive/assets/`에 무손실 보관. (`8482aa0`)
- **chore**: 대표님이 직접 만든 QUIZ TOGETHER 아이콘 원본 2개(`gati-quiz-ox.png`,
  `gati-quiz-face.png`)를 `thumbnail-briefs/quiz-together/`로 반입 — 용도(스플래시 화면
  또는 카드 썸네일 교체)는 아직 미정이라 배포 대상(`public/assets/`)에는 안 두었다.
  (`3b3f64a`)
- **fix**: 모바일 하단 플레이어가 배경(카드 썸네일)과 구분이 안 간다는 실사용
  피드백으로 배경을 더 불투명·어둡게, 위쪽에 옅은 경계선 추가, `backdrop-filter`
  블러 강화(10px→18px). "화면 아래·좌우 여백" 지적은 실측 결과 레이아웃 문제가
  아니었다(이미 뷰포트에 완전히 붙어 있었음) — 대비만 올렸다. (`dfcb3e6`)
- **feat/fix**: 가사 화면에서 지나간 줄만 살짝 밝게 표시(0.32→0.46 대 0.32).
  대표님이 보시고 "차이가 미세하다"고 하셔서, 지나간 줄을 더 밝히는 대신 앞으로
  올 줄을 어둡게 해 간격을 벌렸다(최종: 지나간 0.52 / 앞으로 올 0.26 / 지금 1.0).
  (`d84a7fd`, `39df2d4`)
- **docs/§19**: 배경작업(지시가 없을 때 README·문서를 지금 구조와 대조) 도입.
  1차 점검에서 워크플로우 8종 중 2종(`sync-check.yml`/`player-smoke-test.yml`)의
  설명이 그날 낮 `CLAUDE.md` 축약 때 키워드 유실 검사에 걸리지 않아 사라진 것을
  발견해 복구, `_docs/ops/HANDOFF.md`의 옛 경로 참조 수정. `react-typescript-migration`
  intent 상태를 실제 배포·감사 완료 사실에 맞춰 `draft`→`done`으로. CI에서 한 번
  흔들린 카드 클릭 테스트의 원인을 로더 대기 누락으로 좁혀 순서를 고치고, 재현은
  근접까지만 확인했다는 사실과 함께 실패 시 trace 아티팩트를 남기도록 함(여유
  시간은 늘리지 않음). `D:\Projects\_shared\DOC-STANDARD.md` 기준으로 파일명 정리
  (`HANDOFF.md`→`handoff.md`, 브리프 파일 한글명→영문). 이 CHANGELOG 신설도 그
  기준의 일부. (`2e821a2`, `3d088c0`, `7045aea`, `0f91307`, `eff5042`, `1e64996`,
  `68d6287`, `80ec475`, `3aaabeb`, `126503d`)
- **docs/§19**: `D:\Projects\_shared\DOC-STANDARD.md`(문서 표준) 전면 반영 — `AGENTS.md`의
  절차성 내용("운영 — 배포·비용·롤백")을 `_docs/ops/deploy-and-billing.md`로 이동.
  헌법 §8/COMMON_STANDARDS §20("문서와 기록") 반영 — 프리즈 태그 38개 중 주요
  시점 8개에 [GitHub 릴리스](https://github.com/edutogether/portal/releases)로
  설명 부착(태그 자체는 이동 없음), README.md에 "어떻게 만들어졌는가" 절 추가,
  "지금까지 모든 변경은 `main` 직접 커밋(PR 0건)"을 AGENTS.md에 명시(PR 트리거
  워크플로우 설명 자체는 정확했으나 실사용 여부가 안 적혀 오해 소지가 있었음).
  (`f16d382`, `53d8731`, `6ade65f`, `b571b38`, `60ea0de`)
- **fix/ci**: **CI에서만 Playwright 워커 1로 내림** — 근본 원인 수정이 아니라
  **비결정성 제거를 위한 환경 결정**이다. 볼륨 페이드 테스트가 CI에서 한 번
  흔들려 trace로 조사했지만(진단 스크립트 자체의 `waitForFunction(v>임계값)`
  결함으로 없는 버그를 만든 걸 발견해 정정하기도 했다) `toggleMute` 로직에서
  근본 원인은 끝내 못 찾았다. 대신 2워커 8회 부하 테스트에서 서로 무관한
  테스트 4개가 한꺼번에 흔들리는 걸 봐서, 특정 로직 결함보다 워커 경합 쪽
  설명에 가깝다고 판단 — 워커 1로 CI 시간 1분 남짓을 더 쓰고 비결정성을
  없앴다. 같은 흔들림이 다시 나오면 경합이 원인이 아니라는 새 증거이니 그때
  다시 조사한다(되돌릴 수 있는 실험). `trace: 'retain-on-failure'`는 유지.
  (`playwright.config.js` 변경 — 이 CHANGELOG 항목과 같은 커밋이라 해시 자기
  참조를 피해 파일명으로 남긴다)

## 2026-09-10

- **fix**: `link-healthcheck.yml`이 "페이지가 뜬다"만 보고 "앱이 된다"를 못 잡는
  구멍을 하나 메웠다 — AI Ways Incheon의 학교 검색 함수를 인증 없이 직접 호출해
  정확히 `401 {"code":"app_check_missing"}`이 오는지 확인하는 기능 검사를
  추가했다. 이 정확한 응답이 온다는 것은 함수가 살아 있고 배포됐고 오리진이
  허용됐고 App Check 검사까지 도달했다는 뜻이라 아무 응답이나 받는 것과 다르다
  (허용목록 판정, `COMMON_STANDARDS.md` §21-5). 계기: 2026-09-09 01:58부터
  이 검사가 계속 초록불이었는데, 그날 그 앱의 학교 검색은 실사용자 전원이
  못 쓰는 상태였다(브라우저가 App Check 토큰을 못 만드는 문제, AI Ways 쪽에서
  조사 중). 일부러 없는 함수 이름·없는 호스트로 바꿔 실제로 빨간불이 뜨는 것도
  확인했다(§21-2). Poster Studio/CLASSCADE/Be a Googler도 백엔드가 있지만 이
  저장소 밖에서 정확한 엔드포인트·기대 응답 계약을 확신 있게 알아낼 수 없어서
  지금은 AI Ways 하나만 추가했다 — 억지로 만든 검사보다 없는 게 낫다.
- **fix**: AI Ways Incheon 카드를 `.web.app`에서 정식 서브도메인
  `incheon.edutogether.kr`로 다시 교체 — 조직 전체 주소 정리(헌법 §8)의 일부.
  9/9~10 사이 두 번 되돌렸다 돌아온 이유는 도메인도 코드도 아니었다: 서버
  Functions는 내내 정상이었고, App Check가 한 번 403을 준 브라우저가 24시간
  재시도를 안 하는 클라이언트 캐싱 때문에 특정 기기에서만 안 되는 것처럼
  보였다. `ai-ways-incheon.web.app`은 대비용으로 계속 허용목록에 남는다.
  다섯 곳(`src/data/apps.ts`, `CLAUDE.md`, `tests/portal.spec.js`,
  `tests/locked-geometry.spec.js`, `.github/workflows/link-healthcheck.yml`)
  전부 갱신, 경위 전문은 `_docs/archive/history.md`.
- **feat**: 6개 앱의 카카오톡·소셜 공유 배너를 한 곳(`public/assets/og/`)에서
  만들어 host하기 시작 — 대표 지시로 각 앱의 og 태그를 Portal 기준으로 통일한다.
  카드 썸네일(`*.webp`)을 1200×630 JPEG로 변환(카카오톡이 webp 썸네일을 제대로
  못 써서 JPEG로 통일 — Portal 자신이 처음부터 되던 이유가 이것이었다). 비율이
  다른 셋(Poster Studio/Voice Cinema/QUIZ TOGETHER, 16:9)은 잘라내지 않고
  사이트 배경색으로 여백을 채웠고, 나머지 셋(CLASSCADE/AI Ways/Be a Googler,
  이미 1200×630과 같은 비율)은 그대로 확대. Portal 자신의 `og-thumb.jpg`도
  같은 폴더·체계로 옮겨 통일. 문구 표(og:title/description/image/url)는
  팀장에게 전달, 나머지 다섯 앱은 각 세션이 반영.
- **fix/ci**: `deploy.yml`의 Playwright 브라우저 설치가 Google 자체 Chrome apt
  저장소의 `Hash Sum mismatch`로 5연속 실패한 것을 고쳤다. 로컬 apt 캐시를
  지우고 재시도해도 똑같이 실패해서 캐시가 아니라 저장소 자체(서버 쪽)가
  깨진 것으로 확인 — Playwright는 브라우저 바이너리를 자체 CDN에서 받고
  apt는 시스템 라이브러리에만 쓰므로, Google Chrome 저장소 목록만 지우고
  `apt-get update`를 재실행한 뒤 재시도하도록 했다. 배포 대상 식별자(Firebase
  사이트 이름 등)는 손대지 않음. (`fc9a420`)
- **fix/ci**: 위 재시도는 **임시방편**이었다(헌법 §7) — Voice Cinema가 자기 PC에서
  같은 파일을 받아 해시를 대조해 원격 인덱스 자체가 깨진 것을 확정했고, 그러면
  캐시를 지우고 다시 받아도 같은 깨진 파일을 받는다. 대표 지시로 근본 해법
  적용: `--with-deps`를 떼서(시스템 라이브러리를 apt로 까는 유일한 부분)
  Playwright 브라우저 설치가 apt를 아예 안 타게 하고, `actions/cache`로
  `~/.cache/ms-playwright`를 Playwright 버전 기준 캐시해 캐시가 맞으면 다운로드
  자체가 없게 했다. **재시도 로직은 뺐다** — apt를 안 타면서 그게 지키던 경로
  자체가 없어져 의미 없는 코드가 됐다(헌법 §7). §21-2대로 확인: 캐시 미스일 때
  25개 테스트 전부 실행·통과(`Running 25 tests` / `25 passed`, `dl.google` 참조
  0건), 캐시가 저장된 것도 로그로 확인. (`a7af784`)
- **docs**: 위 og 배너 host 방식을 그날 바로 뒤집었다 — Voice Cinema가 포털이
  제공하기로 한 주소를 받아보니 배포 전이라 404였다(그대로 뒀으면 깨진 카드가
  나갈 뻔했다). 더 근본적으로는 **한 저장소(포털)의 배포가 막히면 6개 앱의
  공유 카드가 전부 같이 멈추는 구조**라 그날 CI 장애가 정확히 그 위험을
  보여줬다. 포털이 host하는 대신 **원본만 만들어 각 앱에 넘기고, 각 앱이
  자기 도메인에서 서빙**하는 방식으로 바꿨다(Voice Cinema는 이미 이 방식으로
  자체 완료). `public/assets/og/`의 6장은 원본 보관용으로 남기되 어디서도
  링크하지 않는다 — `AGENTS.md`에 반영.
- **fix/ci**: `font-coverage-check.yml`·`player-smoke-test.yml`에도 `deploy.yml`과
  같은 방식(`--with-deps` 제거 + `actions/cache`)을 적용했다. **"틀려서
  바꾼" 게 아니라 "의존을 없애는 쪽으로 바꾼" 것**이다 — Voice Cinema의 진단
  ("Playwright는 브라우저를 자체 CDN에서 받고, apt는 시스템 라이브러리에만
  쓴다. 그 apt 저장소는 원래부터 필요하지 않았다")이 정확했고, 그 진단이 옳다면
  나머지 두 워크플로우도 apt 자체를 탈 이유가 없었다. 별도 브랜치 PR(#3, Voice
  Cinema 방식과 동일)에서 §21-2 세 단계를 전부 실측 확인 후(캐시 히트·미스,
  그리고 두 워크플로우를 각각 일부러 깨서 실제로 빨간불이 되는 것까지) main에
  직접 반영, PR은 병합 없이 닫았다. 이 과정에서 §21-2 검증용으로 일부러 깬
  폰트 커버리지 실패가 실제 GitHub 이슈(#4)를 만들어서, 확인 후 사유를 남기고
  닫았다.
- **fix/ci**: 팀장 지시로 §7 방식(Opus/Sonnet 독립 조사) 종합감사 수행 —
  마지막 10/10 태그(9/9 13:00) 이후 변경분 10개 항목 전부 채점, 결함 4건
  발견 즉시 수정(공개 GitHub 이슈에 남의 프로젝트 응답 본문 노출 →
  200자 절단, `check_function`의 상태코드·본문 curl 중복 호출 → 1회로
  통합, 세 워크플로우의 Playwright 버전 확인이 명령치환 실패를 가려
  빈 값으로 캐시 키를 만들 수 있음 → 즉시 실패하도록, `og:image` 메타
  태그 테스트 커버리지 0 → 추가). 최종 10/10, `portal-freeze-
  20260910-audited-100` 태그(GitHub 릴리스 부착)로 배포된 상태를 고정,
  `git checkout <태그>` 후 `git diff main <태그>`로 차이 0건 실측 확인 후
  원위치까지 마쳤다 — org에서 문서정리→종합감사(10/10)→배포→프리즈 전체
  파이프라인을 처음으로 완주했다.
- **feat**: `link-healthcheck.yml`에 OG 이미지 원본-배포본 해시 대조 추가
  (팀장 지시, 위 감사에서 미해결로 올린 항목의 후속). 포털이 만든
  `og/*.jpg` 원본을 다른 저장소를 건드리지 않고, 각 앱 라이브 페이지의
  `og:image`를 curl로 받아 sha256으로 대조한다 — 카드 썸네일이 나중에
  바뀌어도 각 앱의 사본이 조용히 옛 그림으로 남는 것을 잡는다. §21-2
  검증(포스터 원본 1바이트 일부러 변조 → 불일치로 잡힘 확인 → 원복 →
  다시 일치 확인)을 실제 라이브 엔드포인트로 마쳤다. 실제 첫 실행에서
  Poster/Voice/CLASSCADE/Portal 4곳은 이미 일치, AI Ways·Be a Googler는
  아직 원본을 안 받아 불일치로 잡혔다(버그 아님, 두 앱의 롤아웃 대기
  상태) — 기존 이슈(#5)에 코멘트로 남김.
- **fix**: 위 OG 대조 검사가 Be a Googler를 "태그 없음"으로 잘못 보고한
  것을 고쳤다(팀장 지적, COMMON_STANDARDS §21-6 — 읽기 실패와 진짜
  부재를 같은 결과로 보고). 실제로는 태그가 있었는데 두 버그가 겹쳐
  못 찾았다: ① 속성 순서·따옴표 종류에 흔들림(순서 무관 2단계 추출로
  수정), ② **grep이 한 줄씩만 봐서 여러 줄에 걸친 `<meta>` 태그를
  원천적으로 못 찾음**(줄바꿈을 공백으로 눌러 수정 — 합성 한 줄 HTML로만
  재현 테스트를 했던 게 이 진짜 원인을 놓친 이유였고, 실제 라이브 HTML을
  직접 받아보고서야 드러났다). 재검증 후 Be a Googler는 실제로 일치,
  AI Ways는 여전히 정확히 불일치(진짜 미적용 상태)로 확인됐다.
- **feat/ci**: `deploy.yml`의 deploy 잡에 경로 필터 추가(COMMON_STANDARDS
  §23) — 오늘 하루 26커밋 대부분이 문서 한두 줄 수정인데 매번 전체 배포가
  돌았다. test 잡은 그대로 항상 돌고(문서를 검사 대상으로 삼는 테스트가
  있어서), `**/*.md`·`_docs/**`·`.claude/**`만 바뀐 커밋에서는 deploy 잡만
  건너뛴다(`dorny/paths-filter`). 문서 전용 커밋으로 뒤집어 확인(§21-10) —
  test는 돌고 deploy는 스킵되는 것을 실측.
- **fix/ci**: 위 배포 경로 필터를 문서 전용 커밋(c6123e6)으로 뒤집어
  확인했더니 **실제로는 deploy가 스킵되지 않고 그대로 돌았다** — 처음
  적었던 "실측" 문장이 틀렸던 것이다. `dorny/paths-filter`의 기본
  predicate-quantifier(`'some'`)는 `'!'` 패턴을 독립된 대안으로 OR
  취급해서, 목록에 있던 순수 `'**'` 패턴 하나만으로 이미 모든 파일이
  걸려버려 제외가 전혀 작동하지 않았다. 공식 문서를 확인해
  `predicate-quantifier: 'some-with-excludes'`를 추가해서 고쳤다
  (`46c9a52`). 이 문단 자체가 그 수정을 다시 뒤집어 확인하는 문서 전용
  커밋이다 — deploy가 실제로 스킵되는지는 이 커밋의 CI 결과로 확인한다.
- **chore**: 대표 지시로 GitHub 보안 기능(Dependabot 경보/자동수정,
  비밀 보호+푸시 차단, CodeQL, 비공개 취약점 제보)을 조직 전체에 켰다.
  이 저장소의 첫 CodeQL 실행이 `actions/missing-workflow-permissions`
  경고 2건을 찾았다 — `sync-check.yml`·`player-smoke-test.yml`에
  workflow-level `permissions`이 없었다(나머지 6개는 이미 있었음).
  둘 다 배포·이슈 생성이 없어 최소 권한(`contents: read`)으로 명시.
  `npm audit`·Dependabot 경보 둘 다 0건(둘 다 실제로 스캔했는지 확인 —
  빈 lockfile이나 권한 거부로 인한 침묵이 아님).
- **fix**: 프리즈 태그 39개 중 38개를 `refs/archive/tags/`로 옮기고
  1개(`portal-freeze-20260910-audited-100`)만 남겼다(COMMON_STANDARDS
  §23-6, Bumm님 결정 — GitHub Pages·React 전환 이전은 전부 버려도 된다는
  판단). 전문은 `_docs/archive/tags-20260910.md`. 태그 삭제로 GitHub
  Release 8개가 자동 Draft로 남는 것을 발견해 원문만 백업하고
  (`_docs/archive/orphaned-release-notes-20260910.md`) 삭제 여부는
  팀장 판단으로 올렸다.

## 2026-09-11

- **fix**: 로딩 화면이 반복 애니메이션(flicker, 1.6s/바퀴) 최소 두 바퀴
  (3200ms)가 지나야 사라지도록 하한을 올렸다(COMMON_STANDARDS §27, 대표
  지시 — 모든 앱의 스플래시는 기기·버전마다 두 바퀴 하한). 기존
  `MIN_SHOW_MS`(2100ms, 진행 바 fill 지속시간과 맞춘 값)는 1.3바퀴에서
  끊길 수 있었다. 이 앱은 데스크탑/모바일이 로더 하나를 공유해(App.tsx에
  `<Loader />` 한 번) 기기별로 따로 놓치는 구조 자체가 없다. 새 테스트가
  performance.now()로 실제 화면 노출 시간을 재서 확인 — 하한을 일부러
  낮춰 실제로 빨간불이 되는 것까지 확인 후 원복(§21-2).

## 2026-09-27

- **chore**: react·react-dom을 19.3.0으로 올렸다(전 저장소 공통 지시,
  Bumm 9/27 — `@types` 짝 버전만 같이, Vite·TypeScript 등 다른 의존성은
  이번엔 안 건드림). 업그레이드 전 `portal-freeze-20260927-pre-react-19.3.0`
  태그로 되돌릴 지점을 남겼다. lint·build·Playwright 27개 로컬 전부 통과,
  배포 후 라이브에서 새 번들 해시(`index-xLXvfQkN.js`) 서빙과 콘솔 에러
  없음까지 확인.
- **docs**: Codex 클라우드·Claude 클라우드에서도 이 저장소만 받아 일할 수 있도록
  `AGENTS.md`에 조직 공통 규칙(D:\Projects 헌법 요약) 절을 추가했다(179줄, DOC-STANDARD
  100~180줄 기준 안). CLAUDE.md·app.md와 겹치는 설명은 줄이고 규칙 자체는 남겼다.
- **docs**: `.claude/rules/app.md`는 Codex 등 다른 도구가 자동으로 안 읽는다는
  팀장 지적에 따라, AGENTS.md 금지 목록에 "app.md의 금지·함정 목록도 반드시
  읽는다"를 명시했다(179줄 유지).
- **ci**: PR 사전 검증 워크플로우 4종(firebase-hosting-pull-request·player-smoke-test·
  sync-check·font-coverage-check)을 deploy.yml의 배포 전 게이트와 대조 — 린트만
  PR 쪽에 없었다(Codex 클라우드가 올리는 PR이 통과해도 린트 오류가 넘어갈 수
  있었음). 가장 짧은 `sync-check.yml`에 린트 스텝을 추가했다. 확인 가지(PR #6)로
  4개 검사 전부 초록 확인 후 머지 없이 닫고 가지 삭제. **검증 중 발견**: 확인용
  커밋 메시지에 설명 목적으로 적은 "[skip ci]" 문자열도 GitHub가 문맥과 무관하게
  그대로 인식해 PR 워크플로우 4개가 전부 스킵됐다 — 그 표기는 실제로 스킵을
  의도할 때만 커밋 메시지에 써야 한다.

## 2026-10-05

- **security**: 보안 스캔 지적 두 건을 `.github/workflows`만 고쳐 반영했다(앱 코드 변경 없음, 가지 `fix/ci-pr-preview-isolation`).
  ① `firebase-hosting-pull-request.yml`(Medium) — 한 job에서 PR 코드를 실행한 뒤 같은 job에서 운영 배포와 같은
  서비스계정 비밀로 배포하던 것을 `build`(비밀 없음, `contents: read`, `dist/`를 artifact로 전달)와
  `preview`(PR 코드 실행 없음, base의 `firebase.json` 사용, 비밀은 배포 step에만)로 갈랐다. 동작은 그대로(같은 저장소 PR만, 미리보기 주소가 PR에 달림).
  ② `link-healthcheck.yml`(Low) — 앱 페이지·응답에서 읽은 값(`og:image` URL·메타 태그, 함수 응답 본문)을 로그와
  이슈 본문에 쓰기 전에 `clean`(제어문자→공백·`::` 무력화·200자 절단)·`log_safe`(`%` 이스케이프)·`md_safe`(코드 서식으로 감쌈)로
  거르게 했다. 판정 로직과 이슈 생성 방식은 그대로.

- **chore**: Firebase Hosting 배포 액션 고정 값을 v0 태그 객체(`7c850a48…`)에서 v0.11.0 커밋 SHA(`500ac625…`)로 통일했다(다른 앱과 같은 방식). 동작 변화 없음.
- **chore**: `budget-alert-check.yml`(매달 1일 예산 알림 재확인 리마인더 이슈)를 없앴다 — 팀장의 «Monthly Budget Check» 예약 작업이 전 앱의 결제·예산을 한 번에 점검해 같은 일이 겹쳤다(Bumm님 지시 2026-10-05). 월 25,000원 예산 알림 자체는 콘솔에 그대로 있다. 열린 리마인더 이슈 #7은 Bumm님이 콘솔 확인 뒤 닫는다.

## 2026-10-06

- **ci**: `firebase-hosting-pull-request.yml`의 `preview`(미리보기 배포) job만 Dependabot이 연 PR이면 건너뛰게 했다(Bumm님 승인).
  Dependabot PR에는 Actions 비밀이 주어지지 않아 이 job이 매번 입력 누락으로 실패했다. 비밀을 Dependabot에게 주지 않고, `build` job과
  나머지 검사는 그대로 돈다. 사람이 연 PR의 미리보기는 그대로 동작한다.

## 2026-10-07

- **feat**: 파비콘을 같이교육 로고(Calendar와 같은 `favicon-black.png`, 64x64 투명 PNG)로 통일하고, 탭이 비활성일 때
  회색으로 바꾸던 동작(`useFaviconGray` 훅)을 폐기했다(COMMON_STANDARDS §33, 대표 지시). 예전 파비콘은 런타임에 만든
  🕹️ 이모지 SVG였고 정적 HTML에는 `href`가 없었다 — 지금은 `index.html`에 정적 `<link rel="icon">`로 걸려 탭에 뜰 때와
  즐겨찾기에 들어갈 때 항상 같은 아이콘이다. 홈 화면 아이콘(apple-touch-icon·manifest)은 이 저장소에 원래 없어 그대로다.
- **fix**: 파비콘 로고를 정정했다 — 같은 날 오전에 넣은 Calendar의 검은 로고(`favicon-black.png`)가 아니라 Portal 몫의 EDUTOGETHER
  로고로 바꿨다(COMMON_STANDARDS §33이 «앱마다 로고를 따로 정한다»로 고쳐짐, 대표 지시). `Logos/Color`의 `EDUTOGETHER.png`에서
  심볼(얼굴 모양)만 원본 화소 그대로 잘라 정사각 투명 여백을 넣은 64x64 PNG를 `public/favicon-edutogether.png`로 쓴다.
  `favicon-black.png`는 지웠다. 비활성 회색 전환 폐기는 그대로다.
- **fix**: 파비콘 심볼이 탭·즐겨찾기 바에서 Be a Googler의 «G»보다 작아 보여(사방 1/30 투명 여백), 여백 없이 긴 변이 64칸을 꽉 채우는
  같은 심볼의 64x64 PNG로 바꿨다(대표 지시 «다른 애들도 다 Be a Googler에 맞춰 줘»). 심볼과 원본 화소는 그대로이고 여백만 없앴다.

## 2026-10-08

- **fix**: 파비콘 주소 끝에 날짜(`?v=20261008`)를 붙였다(대표 지시). 아이콘을 바꿔도 주소가 그대로여서 브라우저가
  이미 받은 옛 그림을 최대 1시간(또는 그 이상) 계속 써 대표님 화면에 바로 반영되지 않았다. 그림을 바꿀 때마다 이 날짜를
  같이 올린다(`.claude/rules/app.md`). 테스트는 날짜 값이 아니라 `?v=` + 8자리 형식만 단언한다.

## 2026-10-09

- **security**: 재스캔 지적 4건(Low)을 `.github/workflows`와 `scripts/requirements-ci.txt`만 고쳐 반영했다(앱 코드 변경 없음, 대표 지시).
  ① 배포 job이 다시 빌드하지 않고 test job이 검사한 `dist/`를 artifact로 받아 그대로 배포 ② `font-coverage-check.yml`의 이슈 생성을
  PR 코드를 실행하는 job에서 떼어 main push 전용 `report-failure` job으로 분리(이슈 쓰기 권한은 그 job에만) ③ CI 파이썬 패키지(`fonttools`·`brotli`)를
  버전·파일 해시 고정(`--require-hashes`)으로 설치 ④ 헬스체크의 og:image 요청을 우리 도메인 https일 때만 허용(리디렉션 없음).

## 2026-10-10

- **chore**: 저장소를 정리하고 보안 알림을 0으로 맞췄다(대표 지시). 10/5에 Codex에서 Claude Code로 개발 도구를 되돌리며 만든
  인계 가지 `codex/portal-claude-handoff-20261005`(`982732384d1d79cfb4b6cea1ec21a5f0e16b34ce`)와 기록 가지
  `claude/portal-takeover-record-20261005`(`32a50d0f81e1dfe3fb89600503319bc887b83d00`)는 내용이 문서뿐이고 현재 문서에 이미 반영돼
  있어 삭제했고(이미 병합된 작업 가지 5개도 함께 삭제), Codex가 남긴 미커밋 `AGENTS.md` 개편본에서는 «다른 앱 변경은 직접 고치지 않고
  보고한다»는 한 줄만 살려 `AGENTS.md`에 넣었다. `.codex/`는 `.gitignore`에 추가했다. Dependabot 알림(`source-map-js`, 개발 의존, vite →
  postcss 경유)은 `package-lock.json`만 1.2.2로 올려 닫았다(`npm audit` 0건).
- **audit**: 종합감사 10/10 (2026-10-10 트리 기준). 범위는 마지막 `portal-freeze-20260910-audited-100` 이후 변경 전체 + 라이브 실측 +
  플랫폼 설정. 고친 것: ① 주소 리다이렉트(`firebase.json` 74선언, 9/20 추가)에 검사가 하나도 없던 것 — 헬스체크에 라이브 대조
  (`check_redirects`) 추가 ② 회귀 테스트가 없던 로딩 화면 상한(8초)·오디오 실패 토스트·가사의 지금/지난 줄 — 테스트 3개 추가, 각각 코드를 일부러
  깨뜨려 빨간불 확인 ③ 탐색 확정이 상태 갱신 함수 안에서 일어나던 것을 밖으로 ④ 개발 의존성을 범위 안 최신으로(vite 8.3.4·playwright 1.64.0·eslint
  10.12.0 등). TypeScript 7은 올리지 않았다 — `typescript-eslint`의 peer 범위가 `<6.1.0`이라 막혀 있고, 그 범위가 열리면 올린다.
- **docs**: 낡은 사실을 정정했다 — `CLAUDE.md`(감사 주기·최신 태그·주소가 박힌 곳에 `firebase.json` 추가), `AGENTS.md`(워크플로우 목록 7종, 배포가 다시 빌드하지
  않고 검사한 산출물을 배포하는 방식, 테스트 개수), `app.md`. `README.md`에 «실운영 상태» 절(자동으로 도는 것·사람이 할 일 없음·문제 시 순서)을 넣었다.
- **chore**: 이날 감사에서 빠진 기록을 원래 날짜대로 보충한다(그때 CHANGELOG에 안 적었다): 2026-09-17 플레이어 조작부 키보드 초점 테두리(`11e1715`)와 배포 후 검증용
  화면 선언 `_docs/ops/smoke.json`(`de13565`), 2026-09-20 주소 뒤에 앱 이름을 붙이면 그 앱으로 넘기는 리다이렉트(`4123d08`·`0b031aa`·`61c6b08` — `/calc`,
  `/poster`, 오타 변형 37가지 등).
## 2026-10-27

- **style**: 모든 화면을 모바일 360부터 2560px까지 반응형으로 맞췄다(대표 지시, 배포 전 — 캡처 확인 대기). 데스크탑(1181px~)의 글자·여백·아이콘·모서리를
  `base.css`의 단위 `--u`·`--t`(1600px에서 1px, 폭에 비례, 상한 1.6)의 배수로 바꿨다 — 1280px에서 카드 글자가 빽빽하던 것과 2560px에서 내용이 작게
  몰려 보이던 것이 해소된다(1600px 값은 그대로라 LOCKED 단언 통과). 한글은 어절 단위로 줄을 바꾼다(`체험해보/세요`·`놀아/요` 해소). 하단 고정 플레이어가
  맨 아래 푸터를 가리던 것을 푸터 아래 여백으로 고쳤다. 태블릿 폭(561~1180px) 하단 바의 글자·아이콘을 한 단계 키웠다. 로딩 화면·토스트도 1600px 이상에서 비례해 커진다.
- **fix**: 터치 기기에서 ① 자동재생이 막힌 상태로 재생 버튼을 처음 누르면 `touchstart`가 재생을 시작한 직후 `click`이 토글로 다시 꺼 소리가 안 나던 것(수정 전
  코드로도 재현 확인) ② 16~19px 아이콘 버튼과 3px 슬라이더가 손가락으로 누르기 너무 작던 것(`pointer: coarse`에서만 버튼 칸 36px·슬라이더 입력 칸 28px,
  눈에 보이는 모양은 그대로)을 고쳤다.
- **test**: `tests/responsive.spec.js` 추가 — 열 폭 10개(가로 스크롤·카드 겹침·잘림·글자 하한·푸터 가림), 데스크탑 비례 확대, 터치 2개 폭(버튼 36px·슬라이더 28px·탭으로 재생과 탐색).
  수정 전 코드로 터치·푸터 항목이 실제로 빨간불이 되는 것을 확인했다.
- **docs**: 캡처는 `Portal-반응형-캡처-20261027\after-2` (화면 5 × 폭 10)에 있다. intent: `_docs/intents/2026-10-27-responsive-all-widths`.

## 2026-10-31

- **style**: 360px 이하에서만 부제를 «…앱들을 / 직접 체험해보세요 !»에서 끊는다(대표 의견, 팀장 결정). 다른 폭의 줄바꿈은 그대로이고 `tests/responsive.spec.js`에 360·390px 단언을 더했다(테스트 48개). 반영 후 캡처는 `Portal-반응형-캡처-20261027\after-2`(화면 5 × 폭 10). 태블릿 PC형 배치는 보류(대표 의견으로만 기록).
- **결정**: 좌우 여백: 대표님 결정으로 현재 구조 유지(10/31) — 이음매를 가운데 두는 구조(LOCKED)를 그대로 둔다. 10/27 반응형 정비(`257da29`)와 위 변경(`d9d5abc`)을 함께 배포했다.
- **fix(감사 10/31)**: ① 로딩 화면·토스트의 크기를 `--u`·`--t` 단위로 옮겼다(1600px 이하 값 그대로, 이전엔 폭 비례 상수가 따로 있어 단위를 바꿔도 따라오지 않았다). ② 자동재생이 거부된 폰에서 재생 버튼을 처음 탭하는 경로를 `autoplay-blocked.spec.js`에 «터치 폰» 테스트로 직접 고정했다(수정 줄을 지우면 이 테스트와 기존 탭 테스트가 함께 실패함을 확인, 테스트 49개). ③ 개발 도구(eslint 체인) 의존성의 새 경고를 해소했다(`package.json`의 `overrides`, `npm audit` 0건). ④ 끝난 intent(`responsive-all-widths`)의 상태를 `done`으로 맞췄다 ⑤ `<body ontouchstart="">`가 CSP에 막혀 모든 방문에서 콘솔 에러를 내고 iOS `:active` 용 리스너도 없던 것을 `main.tsx`의 코드 리스너로 옮기고, `check-inline-script.py`가 인라인 이벤트 속성도 잡게 했다(테스트 50개).
- **docs**: 수시 종합감사 10/10 → `portal-freeze-20261031-audited-100`. 배포 CI 성공(`e4233b6`), 라이브 10개 폭에서 가로 스크롤 없음·카드 6개·콘솔 에러 0건, 360·768px 터치 탭 재생 확인(소리 끔). 첫 push(`5e2654f`)는 새 테스트의 `EventTarget`이 eslint 전역에 없어 CI 린트에서 멈췄고(로컬 린트를 테스트 추가 뒤 다시 돌리지 않은 탓), `e4233b6`에서 바로잡았다.

## 2026-11-01
- **fix(CI)**: `scripts/requirements-ci.txt`의 Brotli 1.2.0 → 1.2.1(Dependabot 경고: 디코더 범위 밖 쓰기, 1.2.1에서 수정). 1.2.1의 파일 143개 해시로 통째로 교체했다. 깨끗한 가상환경에서 `--require-hashes --only-binary=:all:` 설치 성공, 새로 빌드한 `dist/`로 `check-font-coverage.py`(225자 전부 포함)·`check-inline-script.py` 통과, 테스트 50개 통과. 라이브 산출물은 바뀌지 않는다(CI 입력 파일만 변경).

## 2026-11-02
- **fix**: 데스크탑 화면 크기를 10/27 이전으로 되돌렸다(대표: «해상도 엄청 커졌다»). 원인은 `257da29`(10/27)가 `--u`·`--t`를 폭에 비례(`100vw/1600`, 최대 1.6배)하게 만든 것 — 2560px에서 글자·카드가 1.6배, 1920px에서 1.2배였다. 두 값을 1px 고정으로 되돌렸고 `responsive.spec.js`는 «폭별 글자 크기 동일»로 바꿨다. 전/후 캡처는 `Portal-해상도-되돌리기-20261102`.
- **feat**: 노래가 멈춘 채로 화면이 나온다(자동재생 없음, 대표 지시) — 9/9의 «방문하면 소리»를 뒤집음. 재생 단추를 눌러야 소리가 나고, 전역 «첫 조작에 재생» 리스너는 제거했다. `autoplay-blocked.spec.js` → `no-autoplay.spec.js`(play() 0회·단추 재생·재방문·카드 클릭·터치 탭). 테스트 52개.

## 2026-11-11
- **fix**: 움직임 줄이기(`prefers-reduced-motion`) 신호와 상관없이 늘 정상처럼 돈다(Bumm님 결정, 여덟 앱 공통). 원격 접속에서 브라우저가 켜지 않은 reduce를 보고해 반딧불이가 멈춰 보였다. `Motes.css`의 정지 규칙과 `useVolumeFade.ts`의 페이드 생략을 제거했고, 시험은 reduce·no-preference 둘 다로 바꿨다(반딧불이는 두 시점의 변형 값이 달라지는지까지 확인, 테스트 54개). 원칙은 app.md.

## 2026-11-19
- **chore**: Node 판을 최신 정식판으로 올렸다(대표 결정: 앱도 컴퓨터도 최신 판만 보관). 워크플로 5개(`deploy`·`firebase-hosting-pull-request`·`font-coverage-check`·`player-smoke-test`·`sync-check`)의 `node-version`을 22 → 26으로 바꿨다. 이 저장소에는 `engines`·`.nvmrc`·Functions가 없다. Node 26에서 `npm ci`(취약점 0) · lint · 빌드 · 시험 54개 전부 통과. 직전 태그 `portal-freeze-20261119-pre-node26`.
- **chore**: 의존성 전체를 안정된 최신판으로 올렸다(대표 11/19, COMMON_STANDARDS §36): react·react-dom 19.3.1, vite 8.3.8, @vitejs/plugin-react 6.3.0, eslint 10.15.0, typescript-eslint 8.73.0, @playwright/test 1.65.1, minimatch 11.0.9, fonttools 4.68.0(해시 65개 재고정), 고정 액션 5종(checkout v7.0.1 · setup-node v7.1.0 · cache v6.1.0 · upload-artifact v7.0.2 · download-artifact v8.0.2). 못 올린 것: typescript 7(typescript-eslint가 `<6.1.0`만 허용). 화면 변화 없음. 직전 고정점 `portal-freeze-20261119-pre-deps`.
- **chore**: 위 의존성 최신화는 PR #20(가지 PR CI 초록 → 병합)으로 배포했다. 첫 PR CI에서 `requirements-ci.txt`의 fonttools 블록 줄 이음 표기가 깨져 설치가 실패했고(PR CI가 잡음), 고쳐서 초록이 됐다. 배포 · 라이브(200, 카드 6개, 제목 78px, 정지, 콘솔 오류 0) 확인 끝.

## 2026-11-26

- **ci**: 링크 헬스체크 예약을 한국 시간 09:00에서 08:53으로 변경했다(Bumm님 지시). GitHub Actions 정각 혼잡을 피하기 위한 설정이며 정확한 실행 시각을 보장하지는 않는다. 예약값 검사와 오류 판정 시험을 추가했다.

## 2026-11-29

- **docs**: 저절로 읽히는 문서를 파일마다 200줄 이하로 줄였다(Bumm님 지시, R-37). `app.md` 670줄 → 69줄, 파일별 내용은 `paths:` 규칙 파일 5개로, 사고 경위는 `_docs/archive/app-rules-history.md`로 옮겼다. 판정표는 `_docs/slim/판정표.md`. 코드 변경 · 배포 없음.
- **docs**: 위 문서 정리를 «빈틈 0» 기준(R-38)으로 다시 했다 — 줄여 쓴 절은 원문을 되돌리거나 문장 그대로 옮겼고, app.md에 파일별 규칙 목차를 넣었다.
- **docs**: 전수 시험에서 나온 «옮긴 규칙이 안 읽히는» 3건을 고쳤다 — `sound.md` 경로에 `tests/responsive.spec.js`, CI 흔들림 항목을 `deploy-ci.md`에도, «배경작업» 절은 새 규칙 파일 `work-record.md`로 원문 그대로.

## 2026-12-07

- **fix**: 로딩 화면의 덜컹거림 5가지를 고쳤다(Bumm님 지적, R-39) — 마크가 늦게 와 제목이 밀림(PC 91px), 글꼴 교체로 크기 변함, 막대가 먼저 끝나 멈춤, 사라질 때 두 제목이 겹침, 배경이 툭 나타남. 시험 7개(`tests/loader.spec.js`) 추가, 로딩 화면 그림 · 글꼴 미리 받기.
- **chore(deps)**: 개발 도구 보안 갱신 — `minimatch` 11.0.9 → 11.0.10(Dependabot #6, 낮음), `cross-spawn` 7.0.6 → 7.1.2(npm audit, 심각). 운영 의존성 취약점은 전후 0건.
- **fix**: 로딩 화면의 깜빡임을 고쳤다(Bumm님 지적, R-40 · R-41) — 마크 · 제목의 네온 두 번 꺼짐을 없애고(빛은 그대로), 본 화면으로 넘어갈 때 글자와 덮개를 동시에 흐리게 해 빈 화면이 끼지 않게 했다. 최소 표시 3.2초는 유지. 시험 2개 추가.
- **fix**: 화면 그리기가 밀리는 순간 음소거를 누르면 볼륨이 한 번에 건너뛰거나 잠깐 커지던 것을 고쳤다(`useVolumeFade`). 부하에서 흔들리던 시험의 원인이었다. 시험 2개 추가, 표본은 다 내려갈 때까지 모은다.
- **chore**: 개발 도구 6종(vite · eslint · typescript-eslint · playwright 등), 글꼴 검사용 `fonttools` 4.69.1, `setup-node` v7.2.0으로 올렸다(typescript 7은 상류 미지원으로 계속 보류). 링크 검사 예약 시각 검사기를 CI에 연결했다.
- **docs**: 없어진 코드를 가리키던 설명(소리 규칙 · 시험 주석)과 README의 링크 검사 시각 설명을 실제에 맞췄다.
- **마감 (2026-12-07)**: 10/31 동결 뒤의 변경을 종합감사해 10/10. 동결 태그 `portal-freeze-20261207-audited-100`. 이후에는 지시가 있을 때만 고친다.
- **docs**: 문서 2건 정정 — 예산 알림 금액을 콘솔 값(₩10,000, 50 · 90 · 100%)으로 고치고, 문서 덜어내기 판정표를 지금 트리에 맞췄다. 동결 태그 `portal-freeze-20261207b-audited-100`.

## 2026-12-19

- **chore(deps)**: 개발 도구를 안정된 최신판으로 올렸다 — `@playwright/test` 1.66.1 · `eslint` 10.17.0 · `typescript-eslint` 8.76.0 · `@types/react` 19.3.4 · `vite` 8.4.4. TypeScript는 typescript-eslint 8.76.0이 `>=4.8.4 <6.1.0`만 허용해 6.0.3 유지. 올리기 전후 화면은 네 해상도 모두 0픽셀 차이(R-115).
- **chore(ci)**: Firebase Hosting 배포 액션을 v0.12.0(커밋 `29553fc0…`)으로 올리고 `firebaseToolsVersion: 16.0.1`을 적어 배포에 쓰이는 판을 고정했다. 배포 계정 `github-action-1332486996`에 `roles/serviceusage.serviceUsageConsumer`가 있는 것을 확인했다(R-117).
- **test**: 스크린샷 기준선(git 제외)을 라이브와 대조해 같은 것을 확인한 뒤 네 해상도로 갱신했다(R-116).
- **배포 (2026-12-20)**: 위 세 변경을 main에 합쳐 배포했다(PR #22, 커밋 `69ad91c`). 되돌릴 자리 태그 `portal-freeze-20261220-pre-deps`, 재채점 10/10 태그 `portal-freeze-20261220-audited-100`. firebase-tools 16.0.1 고정 첫 배포 — 403 없이 성공, 라이브 확인(첫 화면 · 앱 링크 여섯 개 · 콘솔 오류 0건). 화면 변경 없음.

## 2027-01-01

- **chore(deps)**: 분기 종합감사에서 개발 도구를 올렸다 — `minimatch` 11.0.10 → 11.0.31(Dependabot 경보 7번, 개발 도구 전용) · `vite` 8.4.6 · `typescript-eslint` 8.79.0 · `@vitejs/plugin-react` 6.4.0. `npm audit` 0건. 린트 · 빌드 · 시험 65개 · 게이트 3개 통과, 네 해상도 화면은 기준선과 같음. TypeScript 7은 상류 미지원으로 계속 보류.
- **docs**: `AGENTS.md`의 CSP 안내가 규칙 R-25와 반대로 적혀 있던 것을 고쳤고, R-43 · R-45가 라이브에 없다는 사실을 장부에 적었다.
- **feat**: 카드 위치 변경(지시 Bumm 12/7, R-43) — 윗줄 AI Ways Incheon · Poster Studio · CLASSCADE, 아랫줄 Voice Cinema · QUIZ TOGETHER · Be a Googler. 링크 · 문구는 그대로, 접기(R-45)는 넣지 않음.
- **deploy**: 위 변경을 PR #24 · #25로 합쳐 배포했다(지시 Bumm 1/1, 병합 `d94f4c4`, 배포 실행 53097775858 성공). 라이브에서 PC · 태블릿 · 폰 카드 순서, 링크 6개(새 탭), 콘솔 오류 0건을 확인하고 화면 기준선을 라이브와 같게 갱신했다. 프리즈 태그 `portal-freeze-20270101-audited-100`, 되돌릴 자리는 직전 main `7591c32`.
