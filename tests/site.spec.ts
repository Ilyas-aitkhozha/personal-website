import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { buildMailto, validateContact } from '../src/lib/mailto';

const pages = ['', '/education', '/experience', '/beyond', '/contact'];
const langs = ['kk', 'ru', 'en'] as const;

async function inViewport(page: Page, selector: string) {
  const box = await page.locator(selector).first().boundingBox();
  const vp = page.viewportSize()!;
  return !!box && box.y >= 0 && box.y + box.height <= vp.height && box.x + box.width <= vp.width;
}

test.describe('Desktop 1280x720', () => {
  test.use({ viewport: { width: 1280, height: 720 } });

  test('TC-01 (AC-01) Home shows name, photo, role and menu without scrolling', async ({ page }) => {
    await page.goto('/en');
    for (const sel of ['h1', 'img.home-photo', 'p.role', 'nav.main-nav']) {
      expect(await inViewport(page, sel), sel).toBe(true);
    }
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
  });

  test('TC-02 (AC-02) menu links open the matching page', async ({ page }) => {
    await page.goto('/en');
    const expected = [
      ['Education', '/en/education', 'Education'],
      ['Experience', '/en/experience', 'Experience & Projects'],
      ['Beyond Study', '/en/beyond', 'Beyond Study'],
      ['Contact', '/en/contact', 'Contact'],
      ['Home', '/en', 'Ilyas'],
    ];
    for (const [link, url, heading] of expected) {
      await page.locator('nav.main-nav').getByRole('link', { name: link, exact: true }).click();
      await expect(page).toHaveURL(url);
      await expect(page.locator('h1').first()).toContainText(heading);
      await expect(page.locator(`nav.main-nav a[aria-current="page"]`)).toHaveText(link);
    }
  });

  test('TC-03 (AC-03) switching language keeps the page and changes text, title and lang', async ({ page }) => {
    await page.goto('/en/experience');
    const cases = [
      ['ҚАЗ', 'kk', 'Тәжірибе және жобалар', 'Ильяс Айтхожа'],
      ['РУС', 'ru', 'Опыт и проекты', 'Ильяс Айтхожа'],
      ['ENG', 'en', 'Experience & Projects', 'Ilyas Aitkhozha'],
    ];
    for (const [button, lang, heading, name] of cases) {
      await page.getByRole('button', { name: button }).click();
      await expect(page).toHaveURL(`/${lang}/experience`);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.locator('h1')).toHaveText(heading);
      await expect(page).toHaveTitle(`${heading} — ${name}`);
    }
    // no English left in the Kazakh menu
    await page.getByRole('button', { name: 'ҚАЗ' }).click();
    await expect(page.locator('nav.main-nav')).not.toContainText('Education');
  });

  test('TC-04 (AC-04) "/" opens the last chosen language, otherwise English', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveURL('/en');
    await page.getByRole('button', { name: 'РУС' }).click();
    await page.goto('/');
    await expect(page).toHaveURL('/ru');
  });

  for (const lang of langs) {
    test(`TC-05 (AC-05) Education content [${lang}]`, async ({ page }) => {
      await page.goto(`/${lang}/education`);
      const main = page.locator('main');
      const must = {
        en: ['Kazakh-British Technical University', 'SITE', 'Information Systems', '3rd year', 'Gymnasium No. 5, Astana'],
        ru: ['Казахстанско-Британский технический университет', 'SITE', 'Информационные системы', '3 курс', 'Гимназия № 5, Астана'],
        kk: ['Қазақстан-Британ техникалық университеті', 'SITE', 'Ақпараттық жүйелер', '3-курс', '№ 5 гимназия, Астана'],
      }[lang];
      for (const text of must) await expect(main).toContainText(text);
      await expect(page.locator('.subject-card')).toHaveCount(4);
    });
  }

  test('TC-06 (AC-06) Experience shows job with dates, project with role and link, course', async ({ page }) => {
    await page.goto('/en/experience');
    const main = page.locator('main');
    await expect(main).toContainText('Kazakhtelecom');
    await expect(main).toContainText('October 2025 – January 2026');
    await expect(main).toContainText('InVision U');
    await expect(main).toContainText('Team of 4. I was responsible for the AI part.');
    await expect(main.getByRole('link', { name: /View on GitHub/ })).toHaveAttribute(
      'href', 'https://github.com/Ilyas-aitkhozha/Indrive-AI');
    await expect(main).toContainText('DataGroup Qazaqstan');
  });

  test('TC-07 (AC-07) external links open in a new tab with noopener noreferrer', async ({ page }) => {
    for (const path of ['/en/experience', '/en/contact']) {
      await page.goto(path);
      const external = page.locator('main a[href^="http"]');
      const n = await external.count();
      expect(n).toBeGreaterThan(0);
      for (let i = 0; i < n; i++) {
        await expect(external.nth(i)).toHaveAttribute('target', '_blank');
        await expect(external.nth(i)).toHaveAttribute('rel', 'noopener noreferrer');
      }
    }
  });

  test('TC-08 (AC-08) Contact shows Telegram, e-mail, GitHub and privacy statement', async ({ page }) => {
    await page.goto('/en/contact');
    await expect(page.locator('a[href="https://t.me/Tsukiakar1"]')).toBeVisible();
    await expect(page.locator('a[href="mailto:tsuk111akari@gmail.com"]')).toBeVisible();
    await expect(page.locator('main a[href="https://github.com/Ilyas-aitkhozha"]')).toBeVisible();
    await expect(page.locator('#privacy')).toContainText('does not use cookies');
  });

  test('TC-09 (AC-09) invalid form shows errors in the current language and opens nothing', async ({ page }) => {
    for (const [lang, nameErr, msgErr] of [
      ['en', 'Please enter your name.', 'The message must be at least 10 characters long.'],
      ['kk', 'Атыңызды енгізіңіз.', 'Хабарлама кемінде 10 таңбадан тұруы керек.'],
    ]) {
      await page.goto(`/${lang}/contact`);
      await page.locator('#message').fill('fifteen chars!!');
      await page.locator('form button[type="submit"]').click();
      await expect(page.locator('#name-error')).toHaveText(nameErr);
      await expect(page.locator('#name')).toHaveAttribute('aria-invalid', 'true');
      await page.locator('#name').fill('Alex');
      await page.locator('#message').fill('123456789');
      await page.locator('form button[type="submit"]').click();
      await expect(page.locator('#message-error')).toHaveText(msgErr);
      await expect(page).toHaveURL(`/${lang}/contact`);
    }
  });

  test('TC-10a (AC-10, automated part) valid input passes validation and builds the mailto link', async ({ page }) => {
    expect(validateContact('Alex', 'Hello, this is a test.')).toEqual({ name: false, message: false });
    expect(validateContact('  ', '123456789')).toEqual({ name: true, message: true });
    const url = buildMailto('Message from the website', ' Alex ', 'Hi & <b>hello</b>, 100% ok?');
    expect(url).toBe('mailto:tsuk111akari@gmail.com?subject=Message%20from%20the%20website'
      + '&body=Alex%0A%0AHi%20%26%20%3Cb%3Ehello%3C%2Fb%3E%2C%20100%25%20ok%3F');
    await page.goto('/en/contact');
    await page.locator('#name').fill('Alex');
    await page.locator('#message').fill('Hello, this is a test message.');
    await page.locator('form button[type="submit"]').click();
    await expect(page.locator('.form-error')).toHaveCount(0);
  });

  test('TC-13 (AC-13) page language and photo alt text', async ({ page }) => {
    for (const lang of langs) {
      await page.goto(`/${lang}`);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      const alt = await page.locator('img.home-photo').getAttribute('alt');
      expect(alt && alt.length).toBeGreaterThan(10);
    }
  });

  for (const path of ['/abc', '/xx/contact', '/en/unknown']) {
    test(`TC-14 (AC-14) unknown path ${path} shows the 404 page`, async ({ page }) => {
      await page.goto(path);
      await expect(page.locator('.not-found')).toBeVisible();
      await expect(page.locator('main')).toContainText('Page not found');
      await expect(page.locator('main')).toContainText('Бет табылмады');
      await expect(page.locator('main')).toContainText('Страница не найдена');
    });
  }

  test('TC-12a (AC-12, automated part) keyboard: skip link first, all controls focusable with visible outline', async ({ page }) => {
    await page.goto('/en/contact');
    await expect(page.locator('h1')).toBeVisible(); // wait until the app has rendered
    await page.keyboard.press('Tab');
    await expect(page.locator(':focus')).toHaveClass(/skip-link/);
    const seen: string[] = [];
    for (let i = 0; i < 40; i++) {
      await page.keyboard.press('Tab');
      const info = await page.evaluate(() => {
        const el = document.activeElement as HTMLElement;
        if (el === document.body) return null; // focus left the page: whole cycle done
        const s = getComputedStyle(el);
        return { tag: el.tagName, text: (el.textContent || el.id).trim().slice(0, 20), outline: s.outlineStyle !== 'none' && s.outlineWidth !== '0px' };
      });
      if (!info) break;
      expect(info.outline, `visible focus on ${info.tag} ${info.text}`).toBe(true);
      seen.push(info.tag + ':' + info.text);
    }
    expect(seen.length).toBeGreaterThan(10);
    expect(seen.some((s) => s.startsWith('INPUT'))).toBe(true);
    expect(seen.some((s) => s.startsWith('TEXTAREA'))).toBe(true);
  });


  test('TC-16 (DD-02) Back button returns to the previous language', async ({ page }) => {
    await page.goto('/en/education');
    await page.getByRole('button', { name: 'ҚАЗ' }).click();
    await expect(page).toHaveURL('/kk/education');
    await page.goBack();
    await expect(page).toHaveURL('/en/education');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  });

  test('TC-17 (AC-13, AC-14) 404 page has one h1 and marks the language of each block', async ({ page }) => {
    await page.goto('/abc');
    await expect(page.locator('h1')).toHaveCount(1);
    for (const lang of langs) await expect(page.locator(`.not-found-language[lang="${lang}"]`)).toHaveCount(1);
  });

  test('TC-18 (AC-12, AC-13) navigation and language switcher are labelled for screen readers', async ({ page }) => {
    await page.goto('/ru/beyond');
    await expect(page.getByRole('navigation', { name: 'Основное меню' })).toBeVisible();
    await expect(page.getByRole('group', { name: 'Язык' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'РУС' })).toHaveAttribute('aria-pressed', 'true');
    await expect(page.getByRole('button', { name: 'ҚАЗ' })).toHaveAttribute('lang', 'kk');
  });


  test('TC-19 (E07 F-06) invalid submit focuses the first invalid field and announces the error', async ({ page }) => {
    await page.goto('/en/contact');
    await page.locator('form button[type="submit"]').click();
    await expect(page.locator('#name')).toBeFocused();
    await expect(page.getByRole('alert').first()).toHaveText('Please enter your name.');
    await page.locator('#name').fill('Alex');
    await page.locator('form button[type="submit"]').click();
    await expect(page.locator('#message')).toBeFocused();
  });

  test('TC-20 (E07 F-10) footer Privacy link scrolls to the privacy section', async ({ page }) => {
    await page.goto('/en');
    await page.locator('footer').getByRole('link', { name: 'Privacy' }).click();
    await expect(page).toHaveURL('/en/contact#privacy');
    await expect(page.locator('#privacy')).toBeInViewport();
  });

  test('TC-21 (E07 F-04) 404 page uses the remembered language for <html lang> and the h1', async ({ page }) => {
    await page.goto('/ru');
    await page.getByRole('button', { name: 'РУС' }).click();
    await page.goto('/abc');
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru');
    await expect(page.locator('h1')).toHaveText('Страница не найдена');
    await expect(page).toHaveTitle('Страница не найдена — Ильяс Айтхожа');
  });

  for (const lang of langs) {
    test(`A11Y axe-core WCAG 2.1 A/AA scan, all pages [${lang}]`, async ({ page }) => {
      const problems: string[] = [];
      for (const p of [...pages, '/__missing']) {
        await page.goto(`/${lang}${p}`);
        await page.waitForTimeout(800); // let entrance animations finish before contrast checks
        const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']).analyze();
        for (const v of res.violations) problems.push(`${lang}${p}: ${v.id} (${v.impact}) x${v.nodes.length}`);
      }
      expect(problems, problems.join('\n')).toEqual([]);
    });
  }
});

test.describe('Mobile 375x812', () => {
  test.use({ viewport: { width: 375, height: 812 } });

  test('TC-11 (AC-11) no horizontal scroll, body text >= 16px, menu button works', async ({ page }) => {
    for (const lang of langs) {
      for (const p of pages) {
        await page.goto(`/${lang}${p}`);
        const width = await page.evaluate(() => document.documentElement.scrollWidth);
        expect(width, `${lang}${p}`).toBeLessThanOrEqual(375);
      }
    }
    await page.goto('/en/education');
    const size = await page.locator('.subject-card p').first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(size).toBeGreaterThanOrEqual(16);
    const button = page.locator('.menu-button');
    await expect(page.locator('nav.main-nav')).toBeHidden();
    await button.click();
    await expect(button).toHaveAttribute('aria-expanded', 'true');
    await expect(page.locator('nav.main-nav')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.locator('nav.main-nav')).toBeHidden();
    await expect(button).toBeFocused(); // E07 F-07: focus returns to the menu button
    await button.click();
    await page.locator('nav.main-nav').getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL('/en/contact');
    await expect(page.locator('nav.main-nav')).toBeHidden();
  });
});
