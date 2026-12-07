// 로딩 화면이 덜컹거리지 않는지 확인한다(R-39, 2026-12-07 Bumm님 지적).
// 늦게 오는 자산을 일부러 만들고, 화면에 **보이는 동안**의 위치 · 크기를 프레임마다 모은다.
import { test, expect } from '@playwright/test';

const delay = (ms) => async (route) => {
  await new Promise((r) => setTimeout(r, ms));
  await route.continue();
};

// 이 PC처럼 Pretendard가 설치돼 있으면 글꼴 지연이 재현되지 않아 local()과 설치 글꼴 대체를 뺀다.
async function asVisitorWithoutPretendard(page) {
  await page.route('**/*.css', async (route) => {
    const response = await route.fetch();
    const body = (await response.text())
      .replace(/local\([^)]*\),\s*/g, '')
      .replace(/(["'])?Pretendard Variable\1?/g, 'NoSuchFont');
    await route.fulfill({ response, body });
  });
}

// 제목 글자가 실제로 눈에 보이는 프레임에서만 위치 · 폭을 모은다.
async function recordVisibleTitle(page) {
  await page.addInitScript(() => {
    window.__title = new Set();
    const tick = () => {
      const el = document.querySelector('#loader:not(.done) .logo');
      if (el) {
        let opacity = 1;
        for (let n = el; n; n = n.parentElement) opacity *= Number(getComputedStyle(n).opacity);
        if (opacity > 0.01) {
          const range = document.createRange();
          range.selectNodeContents(el);
          const r = range.getBoundingClientRect();
          window.__title.add(`y${Math.round(r.y)} w${Math.round(r.width)}`);
        }
      }
      window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  });
}

const seenTitles = (page) => page.evaluate(() => [...window.__title]);

test('마크 그림이 늦게 와도 제목은 한 자리에만 보인다', async ({ page }) => {
  await recordVisibleTitle(page);
  await page.route('**/gyo-mark-wh.webp', delay(1200));
  await page.goto('/', { waitUntil: 'commit' });
  await page.waitForTimeout(2500);
  expect(await seenTitles(page)).toHaveLength(1);
});

test('글꼴이 늦게 와도 제목은 한 크기로만 보인다', async ({ page }) => {
  await recordVisibleTitle(page);
  await asVisitorWithoutPretendard(page);
  await page.route('**/*.woff2', delay(1200));
  await page.goto('/', { waitUntil: 'commit' });
  await page.waitForTimeout(2500);
  expect(await seenTitles(page)).toHaveLength(1);
});

test('글꼴이 영영 안 와도 로딩 글자는 3초대에 나타난다', async ({ page }) => {
  await recordVisibleTitle(page);
  await asVisitorWithoutPretendard(page);
  await page.route('**/*.woff2', () => {});
  await page.goto('/', { waitUntil: 'commit' });
  await expect.poll(async () => (await seenTitles(page)).length, { timeout: 4500 }).toBeGreaterThan(0);
});

test('배경 그림은 도착한 뒤에 서서히 나타난다', async ({ page }) => {
  let release;
  const gate = new Promise((r) => (release = r));
  await page.route('**/bg-main.webp', async (route) => {
    await gate;
    await route.continue();
  });
  await page.goto('/', { waitUntil: 'commit' });
  await page.locator('#loader').waitFor();
  const layer = () =>
    page.evaluate(() => {
      const s = getComputedStyle(document.getElementById('loader'), '::before');
      return { opacity: s.opacity, transition: s.transitionProperty };
    });
  expect(await layer()).toEqual({ opacity: '0', transition: 'opacity' });
  release();
  await expect.poll(async () => (await layer()).opacity).toBe('1');
});

test('진행 막대는 최소 표시 시간(3200ms) 동안 움직이고 화면 배치를 다시 계산하지 않는다', async ({ page }) => {
  await page.goto('/', { waitUntil: 'commit' });
  await expect
    .poll(() =>
      page.evaluate(() => {
        const a = document.querySelector('#loader .bar > i')?.getAnimations()[0];
        if (!a) return null;
        const keys = Object.keys(a.effect.getKeyframes().at(-1));
        return { duration: a.effect.getTiming().duration, width: keys.includes('width'), transform: keys.includes('transform') };
      })
    )
    .toEqual({ duration: 3200, width: false, transform: true });
});

test('사라질 때 로딩 글자가 먼저 없어진 뒤에 본 화면이 비친다', async ({ page }) => {
  await page.addInitScript(() => {
    window.__overlap = [];
    window.__fadeFrames = 0;
    const tick = () => {
      const loader = document.querySelector('#loader.done');
      const logo = loader?.querySelector('.logo');
      if (logo && getComputedStyle(loader).visibility !== 'hidden') {
        let content = 1;
        for (let n = logo; n !== loader; n = n.parentElement) content *= Number(getComputedStyle(n).opacity);
        const cover = Number(getComputedStyle(loader).opacity);
        window.__fadeFrames += 1;
        // 덮개가 눈에 띄게 얇아졌는데 로딩 글자가 아직 남아 있으면 두 화면이 겹쳐 보인다.
        if (cover < 0.85 && content > 0.1) window.__overlap.push([cover, content]);
      }
      window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  });
  await page.goto('/');
  await page.locator('#loader.done').waitFor({ state: 'attached', timeout: 12000 });
  await page.waitForTimeout(1000);
  expect(await page.evaluate(() => window.__fadeFrames)).toBeGreaterThan(0);
  expect(await page.evaluate(() => window.__overlap)).toEqual([]);
});

test('로딩 화면 자산과 글꼴을 미리 받는다', async ({ page }) => {
  await page.goto('/');
  const hrefs = await page.locator('link[rel="preload"]').evaluateAll((links) => links.map((l) => l.getAttribute('href')));
  expect(hrefs.sort()).toEqual([
    '/assets/bg-main.webp',
    '/assets/fonts/pretendard/Pretendard-Black.woff2',
    '/assets/fonts/pretendard/Pretendard-Regular.woff2',
    '/assets/gyo-mark-wh.webp',
  ]);
});

test('로딩 중에 마크와 제목이 어두워졌다 돌아오지 않는다 (R-40)', async ({ page }) => {
  await page.goto('/');
  await page.locator('#loader.ready:not(.done)').waitFor({ state: 'attached' });
  // 프레임을 세는 방식은 느린 기계에서 짧은 꺼짐을 놓친다 — 걸린 애니메이션 자체를 본다.
  const running = await page.evaluate(() =>
    [...document.querySelectorAll('#loader .logo, #loader .mark')].flatMap((el) =>
      el.getAnimations().map((a) => `${el.className}:${a.animationName ?? a.transitionProperty}`),
    ),
  );
  expect(running).toEqual([]);
});

test('넘어갈 때 글자만 먼저 사라진 빈 화면이 끼지 않는다 (R-40)', async ({ page }) => {
  await page.addInitScript(() => {
    window.__bare = 0;
    let last = 0;
    const tick = (now) => {
      const loader = document.querySelector('#loader.done');
      const body = loader?.querySelector('.loader-body');
      // 덮개는 거의 그대로인데 글자가 없는 상태 = 화면이 한 번 꺼진 것처럼 보인다.
      if (body && Number(getComputedStyle(loader).opacity) > 0.97 && Number(getComputedStyle(body).opacity) < 0.1) {
        window.__bare += last ? now - last : 0;
      }
      last = now;
      window.requestAnimationFrame(tick);
    };
    window.requestAnimationFrame(tick);
  });
  await page.goto('/');
  await page.locator('#loader.done').waitFor({ state: 'attached', timeout: 12000 });
  await page.waitForTimeout(1000);
  expect(await page.evaluate(() => window.__bare), '빈 덮개만 보인 시간(ms)').toBeLessThan(50);
});
