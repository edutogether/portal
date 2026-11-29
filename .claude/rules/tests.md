---
paths:
  - "tests/**"
  - "playwright.config.js"
---
# 시험(Playwright)

시험 코드와 시험 설정을 고칠 때 읽는다. 흔들림 조사 경위는 `_docs/archive/app-rules-history.md`.

## 시험 함정

- **Playwright `addInitScript`에서 `document.documentElement`를 바로 쓰는 것.**
  2026-09-11에 로딩 화면 2바퀴 하한(COMMON_STANDARDS §27) 테스트를 만들며 겪었다
  — `MutationObserver.observe(document.documentElement, ...)`가
  `"Failed to execute 'observe'... parameter 1 is not of type 'Node'"`로 그
  자리에서 실패했는데, **에러가 콘솔에만 찍히고 테스트는 그냥 10초 타임아웃으로
  조용히 실패**해서 원인을 알아채기 까다로웠다. `addInitScript`는 `<html>` 태그가
  파싱되기 **전**에 실행되므로 그 시점엔 `document.documentElement`가 아직
  `null`이다. `document` 자신(Document 노드)은 언제나 있으므로 그걸 관찰 대상으로
  쓸 것 — `subtree: true`면 나중에 붙는 `<html>` 이하 전부를 그대로 잡는다.
- **테스트 서버가 검증하려는 것을 실제로 지원하는지 확인하지 않는 것.** 테스트 서버를
  파이썬 내장 서버로 쓰던 동안 **HTTP Range를 지원하지 않아 오디오가 아예 탐색 불가**
  (`audio.seekable`이 비어 있어 `currentTime` 설정이 조용히 무시됨)였고, 그래서 탐색
  동작을 바꿔놓고도 검증할 수단이 없었다(2026-09-09 발견). 지금은 `vite preview`를
  쓴다 — Range를 지원하고(206 Partial Content 실측) 배포 산출물을 그대로 서빙한다.
  `--host 127.0.0.1`은 유지할 것(넓게 열면 테스트 도는 동안 산출물이 외부에 노출된다).
- **CI에서 흔들리는(가끔 실패하는) 테스트를 여유 시간부터 늘려서 덮지 않는다.** 원인을 먼저 좁히고, 실패하면
  `trace: 'retain-on-failure'`로 남은 trace를 받아 실측한다. CI만 `workers: 1`이다(2026-09-09 팀장 결정 —
  버그 수정이 아니라 경합을 없앤 환경 결정이라, 같은 흔들림이 다시 나오면 다시 조사한다).
- 값이 서서히 변하는 것(페이드 · 애니메이션)은 `waitForFunction(v > 임계값)`이 아니라 **`toBeCloseTo`로 최종값에 폴링**한다.
- 「네트워크 실패」(`route.abort()`)와 「응답이 영원히 안 옴」(route를 방치)은 다른 시나리오다. 로더 상한 검증은 방치로 한다.
- Playwright 버전 확인 · 대상 목록이 0건이면 통과가 아니라 실패로 만든다(COMMON_STANDARDS §21-1).
