import { useEffect, useRef, useState } from "react";
import "./Loader.css";

// 로딩 화면은 **화면이 실제로 준비돼야** 사라진다. 연출 시간만 보고 숨기면 느린
// 회선에서 아직 다 안 그려진 메인 화면이 0.5초 크로스페이드 동안 그림자처럼 비쳐
// 보인다(2026-09-03 실사용 중 보고된 버그).
//
// 예전에는 "준비됨"을 window의 load 이벤트로 판정했는데, 리액트에서는 그게 성립하지
// 않는다: load는 **HTML 파싱 시점에 발견된** 자산만 기다린다. 화면이 자바스크립트로
// 그려지면 이미지 요청이 그 뒤에 시작되므로 load는 그걸 기다려주지 않고 먼저 끝나
// 버린다. 그래서 프록시 이벤트 대신 실제로 화면에 필요한 것을 직접 기다린다:
//   - 웹폰트 로드 완료 (안 그러면 폰트 폴백 상태의 화면이 먼저 보인다)
//   - 화면에 있는 모든 <img>의 로드 완료 (카드 썸네일, 앨범 커버)
//   - 로딩 화면 자신의 배경 이미지
// 셋 다 실패해도(네트워크 오류 등) 화면은 떠야 하므로 에러도 "끝난 것"으로 친다.
// COMMON_STANDARDS §27(2026-09-11, 대표 지시) — 스플래시는 자기 애니메이션이
// 최소 두 바퀴 도는 동안 떠 있어야 한다("초"가 아니라 "바퀴": 애니메이션
// 주기가 바뀌면 이 하한도 같이 바뀌어야 한다). 이 로더의 유일한 반복
// 애니메이션은 Loader.css의 `flicker`(로고·마크, 1.6s/바퀴, infinite) —
// `.bar > i`의 `fill`은 한 번만 채우고 끝나는 애니메이션이라 "바퀴"가 없다.
// 두 바퀴 = 3200ms. 두 애니메이션과 이 하한은 글자가 화면에 나타난 때부터 잰다.
// 진행 바도 같은 시간 동안 찬다 — 먼저 끝나면 멈춰 서 있는 것처럼 보인다(2026-12-07).
const FLICKER_CYCLE_MS = 1600;
const MIN_LOOPS = 2;
const MIN_SHOW_MS = FLICKER_CYCLE_MS * MIN_LOOPS;
const SAFETY_MS = 8000;
// 글자 · 마크는 글꼴과 그림이 온 뒤 한 번에 보인다. 먼저 보이면 늦게 온 그림이 아래를
// 밀고 글꼴 교체로 크기가 바뀐다(2026-12-07 «덜컹»). 영영 안 오면 이 시간에 그냥 보인다.
const CONTENT_WAIT_MS = 2500;
const TITLE = "같교오락실";
const MESSAGE = "같교오락실의 포털을 불러오는 중입니다 ...";

// 로더 배경 이미지 경로의 유일한 출처. 여기서 CSS 변수로 넘겨 Loader.css가 쓰고,
// 아래 준비 판정도 같은 값을 기다린다 — 두 곳에 따로 적어두면 한쪽만 바뀐다.
const LOADER_BG = "/assets/bg-main.webp";

function whenSettled(el: HTMLImageElement): Promise<void> {
  if (el.complete) return Promise.resolve();
  return new Promise((resolve) => {
    el.addEventListener("load", () => resolve(), { once: true });
    el.addEventListener("error", () => resolve(), { once: true });
  });
}

function loadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = src;
  });
}

export function Loader() {
  const markRef = useRef<HTMLImageElement>(null);
  const [contentReady, setContentReady] = useState(false);
  const [bgReady, setBgReady] = useState(false);
  const [minDone, setMinDone] = useState(false);
  const [assetsReady, setAssetsReady] = useState(false);
  const [forceHide, setForceHide] = useState(false);

  useEffect(() => {
    // 어떤 자산이 영영 안 오는 경우를 대비한 안전장치.
    const safety = window.setTimeout(() => setForceHide(true), SAFETY_MS);
    return () => clearTimeout(safety);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const show = () => {
      if (!cancelled) setContentReady(true);
    };
    const limit = window.setTimeout(show, CONTENT_WAIT_MS);
    void Promise.allSettled([
      document.fonts.load("900 1em Pretendard", TITLE),
      document.fonts.load("400 1em Pretendard", MESSAGE),
      whenSettled(markRef.current!),
    ]).then(show);
    void loadImage(LOADER_BG).then(() => {
      if (!cancelled) setBgReady(true);
    });
    return () => {
      cancelled = true;
      clearTimeout(limit);
    };
  }, []);

  useEffect(() => {
    if (!contentReady) return;
    const minTimer = window.setTimeout(() => setMinDone(true), MIN_SHOW_MS);
    return () => clearTimeout(minTimer);
  }, [contentReady]);

  useEffect(() => {
    let cancelled = false;
    void (async () => {
      await Promise.all([
        document.fonts.ready,
        loadImage(LOADER_BG),
        ...Array.from(document.images).map(whenSettled),
      ]);
      if (!cancelled) setAssetsReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const done = forceHide || (minDone && assetsReady);
  const className = [contentReady && "ready", bgReady && "bg-ready", done && "done"].filter(Boolean).join(" ");

  return (
    <div
      id="loader"
      className={className || undefined}
      style={{ "--loader-bg": `url("${LOADER_BG}")`, "--loader-min": `${MIN_SHOW_MS}ms` } as React.CSSProperties}
    >
      <div className="loader-body">
        {/* width · height는 그림의 원래 크기다 — 그림이 오기 전에도 자리를 비율대로 잡는다. */}
        <img ref={markRef} className="mark" src="/assets/gyo-mark-wh.webp" alt="같이교육" width={505} height={480} />
        <div className="logo">{TITLE}</div>
        <div className="bar" aria-hidden="true"><i /></div>
        <div className="coin">{MESSAGE}</div>
      </div>
    </div>
  );
}
