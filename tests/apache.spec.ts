import { test, expect, request } from '@playwright/test';

// Runs only when APACHE_URL is set: dist/ served by a real Apache 2.4 with public/.htaccess
// (InfinityFree uses Apache; its anti-bot protection blocks automated checks of the live site).
const base = process.env.APACHE_URL;
test.skip(!base, 'APACHE_URL not set');
test.use({ ignoreHTTPSErrors: true });

test('TC-22 (AC-14, E07 F-02) known routes 200, unknown paths real 404 with the SPA 404 page', async ({ page }) => {
  const api = await request.newContext({ ignoreHTTPSErrors: true });
  for (const path of ['/', '/en', '/kk/education', '/ru/contact', '/en/beyond', '/photo.jpg']) {
    expect((await api.get(base + path, { maxRedirects: 0 })).status(), path).toBe(200);
  }
  for (const path of ['/abc', '/xx/contact', '/en/unknown']) {
    expect((await api.get(base + path, { maxRedirects: 0 })).status(), path).toBe(404);
  }
  await page.goto(base + '/abc');
  await expect(page.locator('.not-found h1')).toBeVisible();
});

test('TC-23 (NFR-05, E07 F-03) security headers present and CSP blocks nothing on any page', async ({ page }) => {
  const res = await page.goto(base + '/en');
  const h = res!.headers();
  expect(h['x-content-type-options']).toBe('nosniff');
  expect(h['x-frame-options']).toBe('DENY');
  expect(h['referrer-policy']).toBe('strict-origin-when-cross-origin');
  expect(h['strict-transport-security']).toContain('max-age=');
  expect(h['content-security-policy']).toContain("default-src 'self'");
  const violations: string[] = [];
  page.on('console', (m) => { if (/Content Security Policy|Refused to/i.test(m.text())) violations.push(m.text()); });
  for (const p of ['/kk', '/ru/education', '/en/experience', '/kk/beyond', '/ru/contact', '/abc']) {
    await page.goto(base + p);
    await expect(page.locator('h1').first()).toBeVisible();
    await expect(page.locator('img.home-photo, h1').first()).toBeVisible();
  }
  expect(violations).toEqual([]);
});
