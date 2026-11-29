---
paths:
  - ".github/workflows/**"
  - "firebase.json"
  - "scripts/**"
  - "package.json"
  - "playwright.config.js"
---
# 배포 · CI · 링크 검사

워크플로 · 배포 설정 · 검사 스크립트 · 의존성을 고칠 때 읽는다. 사고 경위는 `_docs/archive/app-rules-history.md`.

## CI · 배포 함정

- **GitHub Actions 액션 SHA를 추측해서 적는 것.** `upload-artifact@v4`의 SHA를 커밋
  전에 손으로 짐작해 적었다가(`...fa9`), `gh api repos/<org>/<repo>/git/refs/tags/<태그>`로
  실제 태그가 가리키는 커밋과 대조해보니 마지막 자리가 틀려 있었다(`...fa02`가 맞음).
  **SHA는 항상 `gh api`로 대조한 뒤에 적는다** — 틀린 SHA는 그 스텝이 그냥 실패할
  뿐이라 눈에 띄긴 하지만, 커밋에 들어가기 전에 잡는 게 맞다.
- **PR 워크플로에서 PR 코드를 실행하는 job과 비밀을 쓰는 job을 한 job에 같이 두는 것.** `on: pull_request` 워크플로가 같은 job 안에서 PR의 코드를 실행(`npm ci`·`npm run build`)한 뒤 `secrets.*`를 쓰는 step을 두면, 앞 단계가 `$GITHUB_ENV`·`$GITHUB_PATH` 등으로 뒤 단계를 오염시켜 비밀이 있는 단계에서 PR 코드가 실행될 수 있다(2026-10-05 보안 스캔에서 `firebase-hosting-pull-request.yml`이 운영 배포와 같은 서비스계정 비밀로 이렇게 돌고 있던 것이 지적됨). **job을 가를 것** — `build`는 `contents: read`만 갖고 비밀을 전혀 참조하지 않으며 `dist/`만 artifact로 넘기고, `preview`는 PR 코드를 실행하지 않고(`npm ci`·빌드 금지) `firebase.json`도 PR 것이 아니라 base(main) 것을 받아 비밀은 배포 step에만 건다. 같은 이유로 외부(각 앱 페이지·응답)에서 읽은 값을 로그·공개 이슈 본문에 그대로 쓰지 않는다 — `link-healthcheck.yml`의 `clean`/`log_safe`/`md_safe`가 그 역할이다.
- **CI 설정 규칙(2026-10-09 재스캔 반영).** ① 배포 job은 다시 빌드하지 않고 test job이 검사한 `dist/` artifact를 그대로 배포한다. ② 이슈 쓰기 토큰은 PR 코드를 실행하는 job에 주지 않는다(`font-coverage-check.yml`의 `report-failure`는 main push에서만, 저장소 코드 실행 없이). ③ CI 파이썬 패키지는 `scripts/requirements-ci.txt`(버전·파일 해시 고정)로만 설치한다 — 버전을 올릴 때는 새 버전의 모든 파일 해시를 PyPI에서 다시 받아 파일을 통째로 고친다. ④ 헬스체크가 요청하는 og:image 주소는 `og_url_allowed`의 허용 호스트(https, 우리 도메인 6개)일 때만 요청한다 — 앱을 더하거나 주소를 바꾸면 그 목록도 같이 고친다.
- **`firebase.json`의 주소 리다이렉트(`/poster`·`/calc` 등 74선언)를 검사 없이 두는 것.** 9/20에 들어갔는데 `vite preview`가 Firebase의 리다이렉트를 재현하지 못해 CI 테스트로는 볼 수 없고, 헬스체크도 안 봐서 2026-10-10 감사 전까지 검사가 0개였다. 지금은 라이브를 매일 보는 `link-healthcheck.yml`의 `check_redirects`가 선언마다 `301`과 `Location`을 대조한다(선언을 한 건도 못 읽으면 실패). 리다이렉트를 더하거나 대상 앱이 내려가면 그 선언도 같이 정리한다.
- **TypeScript 7(주 버전 하나 뒤)을 올리지 않은 것은 의도다(2026-10-10).** `typescript-eslint`가 `typescript`를 `>=4.8.4 <6.1.0`으로만 허용해 올리면 린트 체인이 깨진다. **전제 붕괴 조건**: `npm view typescript-eslint peerDependencies`가 7을 허용하면 올리고 전체 검사를 다시 통과시킨다 — 다음 감사에서 이 전제부터 다시 확인한다(§4-1-1).
- **CI에서 apt를 타지 않는다.** `npx playwright install chromium`만 쓰고 `--with-deps`를 붙이지 않는다.
  `actions/cache`로 `~/.cache/ms-playwright`를 Playwright 버전 기준 캐시한다. 재현 없이 「외부 장애」로 결론짓지 말고 직접 받아 대조한다.
- **새 액션을 처음 쓸 때는 README를 먼저 읽는다.** `dorny/paths-filter`의 `!` 제외는
  `predicate-quantifier: 'some-with-excludes'`가 있어야 동작한다(문서만 바뀐 커밋은 deploy를 건너뛴다).
- 🔴 **「검사가 초록불이다」와 「실사용자가 쓸 수 있다」는 다른 층이다.** 정적 HTML 검사는 백엔드 장애를 못 잡는다.
  AI Ways의 `searchSchool`은 인증 없이 불러 정확히 `401 app_check_missing`인지 본다(허용목록 판정, `!= 500` 금지).
- **주소 · 오리진을 의심하면 대조군(옛 주소)에도 같은 시험을 돌린다.** 둘 다 실패하면 결론이 아니라 「사람이 실제 기기로 확인 전」이다.
- 실패 시 이슈 · 알림을 만드는 워크플로를 일부러 깨뜨려 확인했으면 그 이슈까지 닫는다.
- 새 검사는 일부러 틀리게 해 빨간불을 확인한다. 실패 원인이 읽기 실패인지 진짜 부재인지 메시지를 가른다(여러 줄 `<meta>` 주의).
