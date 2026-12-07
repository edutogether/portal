import { test, expect } from '@playwright/test';
import { settle } from './helpers.js';

// R-45 — PC에서는 맨 오른쪽 세로줄(CLASSCADE · Be a Googler)이 접혀 있다가 바를 누르면 펴진다.

const boxes = (page) =>
  page.locator('.player, main .app:nth-of-type(-n+4)').evaluateAll((els) =>
    els.map((el) => {
      const b = el.getBoundingClientRect();
      return [b.x, b.y, b.width, b.height].map(Math.round);
    })
  );

const folded = (page) => page.locator('main .app:nth-of-type(n+5)');
const bar = (page) => page.locator('main .fold-bar');

for (const reducedMotion of ['no-preference', 'reduce']) {
  test(`PC — 접힌 채 시작하고, 누르면 펴지고, 다시 접힌다 (${reducedMotion})`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion });
    await page.setViewportSize({ width: 1600, height: 900 });
    await settle(page);

    await expect(folded(page)).toHaveCount(2);
    for (const card of await folded(page).all()) await expect(card).toBeHidden();
    for (const card of await page.locator('main .app:nth-of-type(-n+4)').all()) {
      await expect(card).toBeVisible();
    }
    await expect(bar(page)).toHaveAttribute('aria-expanded', 'false');
    await expect(bar(page)).toHaveAccessibleName('CLASSCADE · Be a Googler 펼치기');
    const before = await boxes(page);

    await bar(page).click();
    for (const card of await folded(page).all()) await expect(card).toBeVisible();
    await expect(bar(page)).toHaveAttribute('aria-expanded', 'true');
    await expect(bar(page)).toHaveAccessibleName('CLASSCADE · Be a Googler 접기');
    await page.mouse.move(0, 0);
    await expect.poll(() => boxes(page), { message: '펼 때 플레이어 · 카드 네 장은 그대로' }).toEqual(before);

    // 편 상태의 바는 카드 오른쪽 바깥에 있고 화면 안에 들어온다.
    const barBox = await bar(page).boundingBox();
    const lastBox = await folded(page).last().boundingBox();
    expect(barBox.x).toBeGreaterThan(lastBox.x + lastBox.width);

    await bar(page).click();
    for (const card of await folded(page).all()) await expect(card).toBeHidden();
    await page.mouse.move(0, 0);
    await expect.poll(() => boxes(page)).toEqual(before);
  });
}

test('PC — 키보드로 펴고, 접힌 카드는 Tab으로 닿지 않으며, 새로고침하면 다시 접힌다', async ({ page }) => {
  await page.setViewportSize({ width: 1600, height: 900 });
  await settle(page);

  await page.locator('main .app').nth(3).focus();
  await page.keyboard.press('Tab');
  await expect(bar(page)).toBeFocused();
  await page.keyboard.press('Tab');
  expect(await page.evaluate(() => !!document.activeElement?.closest('main'))).toBe(false);

  await bar(page).focus();
  await page.keyboard.press('Enter');
  await expect(folded(page).first()).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(folded(page).first()).toBeFocused();

  await settle(page);
  await expect(folded(page).first()).toBeHidden();
});

test('PC — 가장 좁은 폭(1181px)에서도 바가 화면 밖으로 나가지 않는다', async ({ page }) => {
  await page.setViewportSize({ width: 1181, height: 800 });
  await settle(page);

  for (const expanded of ['false', 'true']) {
    await expect(bar(page)).toHaveAttribute('aria-expanded', expanded);
    const b = await bar(page).boundingBox();
    expect(b.x + b.width).toBeLessThanOrEqual(1181);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(1181);
    if (expanded === 'false') await bar(page).click();
  }
});

for (const width of [1180, 390]) {
  test(`태블릿 · 폰(${width}px) — 바 없이 여섯 장이 모두 보인다`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await settle(page);

    await expect(bar(page)).toBeHidden();
    for (const card of await page.locator('main .app').all()) await expect(card).toBeVisible();
  });
}
