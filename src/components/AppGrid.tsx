import { Fragment, useState } from "react";
import { APPS, type AppLink } from "../data/apps";
import { PlayIcon } from "./Icons";
import "./AppCard.css";
import "./FoldBar.css";

// 카드는 전체가 하나의 링크이고 항상 새 탭으로 연다 — 포털이 원래 탭에 남아야
// 앱 탭만 닫으면 선택 화면으로 돌아온다(각 앱에 "돌아가기" 버튼이 없는 이유).
function AppCard({ app }: { app: AppLink }) {
  const [thumbBroken, setThumbBroken] = useState(false);

  return (
    <a className="app" href={app.href} target="_blank" rel="noopener noreferrer">
      <div className="thumb">
        <img
          className="thumb-img" src={app.thumb} alt={app.alt} loading="lazy"
          style={thumbBroken ? { display: "none" } : undefined}
          onError={() => setThumbBroken(true)}
        />
        <span className="play" aria-hidden="true" />
      </div>
      <div className="body">
        <span className="name">{app.name}</span>
        <span className="desc">
          <span className="hook">{app.hook}</span>
          <br />
          {app.short ? (
            <>
              <span className="full">{app.full}</span>
              <span className="short">{app.short}</span>
            </>
          ) : (
            app.full
          )}
        </span>
      </div>
    </a>
  );
}

// PC에서 접어 두는 맨 오른쪽 세로줄은 배열의 뒤 두 장이다(열 우선 채우기).
const FOLD_FROM = 4;
const FOLD_NAMES = APPS.slice(FOLD_FROM).map((app) => app.name).join(" · ");

export function AppGrid() {
  const [folded, setFolded] = useState(true);

  return (
    <main data-folded={folded}>
      {APPS.map((app, i) => (
        <Fragment key={app.href}>
          {/* 접힌 카드 바로 앞에 둬야 키보드 순서가 바 → 펼쳐진 카드가 된다. */}
          {i === FOLD_FROM && (
            <button
              type="button" className="fold-bar"
              aria-expanded={!folded}
              aria-label={`${FOLD_NAMES} ${folded ? "펼치기" : "접기"}`}
              onClick={() => setFolded(!folded)}
            >
              <PlayIcon />
            </button>
          )}
          <AppCard app={app} />
        </Fragment>
      ))}
    </main>
  );
}
