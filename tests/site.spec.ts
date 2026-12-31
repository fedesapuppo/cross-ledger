import { readdir, readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { pagePaths, site } from '../src/data/site';

const bookingUrl = 'https://calendly.com/fedesapuppo/30min';
const phone = { width: 390, height: 844 };

for (const path of pagePaths) {
  test.describe(path, () => {
    test('has the basics for search and accessibility', async ({ page }) => {
      const response = await page.goto(path);

      expect(response!.status()).toBe(200);
      await expect(page).toHaveTitle(/Cross Ledger/);
      await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', /.{50,}/);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', site.url + path);
      await expect(page.locator('main')).toHaveCount(1);
      await expect(page.locator('h1')).toHaveCount(1);

      await page.keyboard.press('Tab');
      await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
      await page.keyboard.press('Enter');
      await expect(page.locator('main')).toBeFocused();
    });

    test('fits a phone without sideways scroll', async ({ page }) => {
      await page.setViewportSize(phone);
      await page.goto(path);

      const width = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(width).toBe(phone.width);
    });

    test('sends clients straight to the 30-minute calendar', async ({ page }) => {
      await page.goto(path);

      const targets = await page
        .locator('[data-booking], a[href*="calendly"]')
        .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
      expect(new Set(targets)).toEqual(new Set([bookingUrl]));
      const assessmentLinks = page.locator('a[href*="assessment.crossledger.net"]');
      await expect(assessmentLinks).toHaveCount(path === '/careers/' ? 1 : 0);
    });

    test('has no broken internal links', async ({ page, request }) => {
      await page.goto(path);

      const hrefs = await page
        .locator('a[href^="/"], a[href^="#"]')
        .evaluateAll((links) => links.map((link) => (link as HTMLAnchorElement).href));
      for (const href of new Set(hrefs)) {
        const response = await request.get(href);
        expect(response.status(), href).toBe(200);
        const anchor = new URL(href).hash.slice(1);
        if (anchor) expect(await response.text(), href).toContain(`id="${anchor}"`);
      }
    });
  });
}

test('the careers page holds the candidate content', async ({ page }) => {
  await page.goto('/careers/');

  await expect(page.getByRole('link', { name: 'Start the screening test' })).toHaveAttribute(
    'href',
    site.assessmentUrl,
  );
  await expect(page.getByRole('link', { name: /Bookkeeperz/ })).toBeVisible();
  await expect(page.getByRole('link', { name: /Check-in/ })).toBeVisible();
});

test('the booking page is for clients only', async ({ page }) => {
  await page.goto('/book/');

  await expect(page.getByRole('link', { name: 'Choose a time for your 30-minute call' })).toBeVisible();
  await expect(page.locator('main')).not.toContainText(/looking for work/i);
});

test('the built HTML shows only the public US number and no placeholders', async () => {
  // Written out on purpose: any other number, phone link or WhatsApp link must fail.
  const publicContact = [
    '"tel:+15126771745"',
    '"https://wa.me/15126771745"',
    '>+1 (512) 677-1745<',
    '>WhatsApp<',
  ];
  const files = (await readdir('dist', { recursive: true })).filter((file) => file.endsWith('.html'));

  expect(files).toHaveLength(pagePaths.length);
  for (const file of files) {
    let html = await readFile(`dist/${file}`, 'utf8');
    for (const contact of publicContact) {
      expect(html, file).toContain(contact);
      html = html.replaceAll(contact, contact.startsWith('>') ? '><' : '""');
    }
    expect(html, file).not.toMatch(/whatsapp|wa\.me|tel:|a completar|lorem ipsum/i);
    const text = html.replace(/<(script|style).*?<\/\1>/gs, '').replace(/<[^>]+>/g, '|');
    expect(text, `${file} shows a phone number`).not.toMatch(/(\d[ .()-]{0,2}){10,}/);
  }
});

// Written out on purpose: these URLs were public before the Astro site and must not disappear.
for (const path of [
  '/',
  '/index.html',
  '/about.html',
  '/vetting.html',
  '/faq.html',
  '/terms.html',
  '/privacy.html',
  '/disclaimer.html',
  '/book/',
  '/og-image.png',
]) {
  test(`the old URL ${path} still works`, async ({ request }) => {
    expect((await request.get(path)).status()).toBe(200);
  });
}

test('robots.txt points to a sitemap with every page', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(await robots.text()).toContain(`Sitemap: ${site.url}/sitemap.xml`);

  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  for (const path of pagePaths) expect(xml).toContain(`<loc>${site.url}${path}</loc>`);
});

test.describe('structured data', () => {
  for (const [path, type] of [
    ['/', 'ProfessionalService'],
    ['/faq.html', 'FAQPage'],
  ]) {
    test(`${path} describes a ${type}`, async ({ page }) => {
      await page.goto(path);

      const json = await page.locator('script[type="application/ld+json"]').textContent();
      expect(JSON.parse(json!)['@type']).toBe(type);
    });
  }
});

test.describe('home interactions', () => {
  test('the vetting demo works with the keyboard', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('tab', { name: 'English check' }).focus();

    await page.keyboard.press('ArrowRight');

    await expect(page.getByRole('tab', { name: 'Bank reconciliation' })).toBeFocused();
    const panel = page.getByRole('tabpanel', { name: 'Bank reconciliation' });
    await panel.getByText('Show the reconciliation').press('Enter');
    await expect(panel.getByText('12,630.00')).toHaveCount(2);
    await expect(panel.getByText('12,630.00').first()).toBeVisible();
  });

  test('the small business link opens its tab every time', async ({ page }) => {
    await page.goto('/');
    const link = page.getByRole('link', { name: 'For small businesses' });
    const smallBusiness = page.getByRole('tabpanel', { name: 'Small business' });

    await link.click();
    await expect(smallBusiness).toBeVisible();

    await page.getByRole('tab', { name: 'Accounting firm' }).click();
    await expect(smallBusiness).toBeHidden();

    await link.click();
    await expect(smallBusiness).toBeVisible();
  });

  test('the email button stays readable on hover', async ({ page }) => {
    await page.goto('/');
    const button = page.getByRole('button', { name: 'Email us this brief' });

    await button.hover();

    await expect(button).toHaveCSS('background-color', 'rgb(107, 66, 38)');
    await expect(button).toHaveCSS('color', 'rgb(253, 248, 240)');
  });

  test('a question opens with the keyboard', async ({ page }) => {
    await page.goto('/');

    await page.locator('summary', { hasText: 'How much does it cost?' }).press('Enter');

    await expect(page.getByText('We charge a one-time placement fee that scales')).toBeVisible();
  });

  test('the role brief shows the tests and pay for the chosen role', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('radio', { name: 'Staff accountant' }).check();
    await page.getByRole('radio', { name: 'Full-time' }).check();
    await page.getByRole('checkbox', { name: 'Shopify' }).press('Space');

    const summary = page.locator('[data-summary]');
    await expect(summary).toContainText('Year-End Prep');
    await expect(summary).toContainText('Shopify + Stripe + QuickBooks Reconciliation');
    await expect(summary).toContainText('$1,500-$3,500/month');
  });

  test('the role brief drafts an email', async ({ page }) => {
    await page.goto('/');
    const session = await page.context().newCDPSession(page);
    await session.send('Page.enable');
    const requested = new Promise<string>((resolve) =>
      session.on('Page.frameRequestedNavigation', (event) => resolve(event.url)),
    );

    await page.getByRole('radio', { name: 'Small business' }).check();
    await page.getByRole('button', { name: 'Email us this brief' }).click();

    const url = decodeURIComponent(await requested);
    expect(url).toContain(`mailto:${site.email}?subject=Hiring brief: Bookkeeper, part-time`);
    expect(url).toContain('Organization: Small business');
  });
});

test.describe('on a phone', () => {
  test.use({ viewport: phone });

  test('the booking bar shows only between the hero and the closing section', async ({ page }) => {
    await page.goto('/');
    const bar = page.locator('[data-booking-bar]');
    await expect(bar).toBeHidden();

    await page.locator('#how-it-works').scrollIntoViewIfNeeded();
    await expect(bar).toBeVisible();

    await page.locator('footer').scrollIntoViewIfNeeded();
    await expect(bar).toBeHidden();
  });

  test('the menu opens, and Escape closes it', async ({ page }) => {
    await page.goto('/');
    const link = page.getByRole('banner').getByRole('link', { name: 'How We Vet' });

    await page.locator('summary', { hasText: 'Menu' }).click();
    await expect(link).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(link).toBeHidden();
  });

  test('the menu closes when focus leaves it', async ({ page }) => {
    await page.goto('/');
    const menu = page.locator('[data-menu]');
    await menu.locator('summary').click();
    await menu.getByRole('link').last().focus();

    await page.keyboard.press('Tab');

    await expect(menu).not.toHaveAttribute('open');
  });

  test('the home is shorter than the 6,630px it had before', async ({ page }) => {
    await page.goto('/');

    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    expect(height).toBeLessThan(6630);
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('every tab panel is readable', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('#small-business')).toBeVisible();
    await expect(page.locator('#demo-video')).toBeVisible();
  });
});
