import { expect, test } from '@playwright/test';
import portuguese from '../../content/pt.json';

test.beforeEach(async ({ context, baseURL }) => {
  // Scope the Vercel bypass to this origin, including redirects and assets.
  const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
  if (bypass && baseURL) {
    await context.route('**/*', async (route) => {
      const headers = { ...route.request().headers() };
      delete headers['x-vercel-protection-bypass'];
      if (new URL(route.request().url()).origin === new URL(baseURL).origin) {
        headers['x-vercel-protection-bypass'] = bypass;
      }
      await route.continue({ headers });
    });
  }
});

for (const locale of ['pt', 'en']) {
  test(`portfólio em ${locale} carrega sem erros de execução ou assets`, async ({ page, baseURL }) => {
    const runtimeErrors: string[] = [];
    const failedAssets: string[] = [];
    page.on('pageerror', (error) => runtimeErrors.push(error.message));
    page.on('response', (response) => {
      if (new URL(response.url()).origin === new URL(baseURL!).origin && response.status() >= 400) {
        failedAssets.push(`${response.status()} ${new URL(response.url()).pathname}`);
      }
      // Third-party resources are outside the deploy's health check.
    });
    page.on('requestfailed', (request) => {
      if (new URL(request.url()).origin === new URL(baseURL!).origin && request.failure()?.errorText !== 'net::ERR_ABORTED') {
        failedAssets.push(new URL(request.url()).pathname);
      }
    });

    const response = await page.goto(`/${locale}`, { waitUntil: 'networkidle' });
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page.getByRole('heading', { level: 1, name: /Lucas Alvarenga/ })).toBeVisible();
    await expect(page.locator('#projects')).toBeAttached();
    expect(runtimeErrors).toEqual([]);
    expect(failedAssets).toEqual([]);
  });
}

test('raiz redireciona para português', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/pt\/?$/);
  await expect(page.getByRole('heading', { level: 1, name: /Lucas Alvarenga/ })).toBeVisible();
});

test('links mantém a URL pública e canonicaliza os locales', async ({ page }) => {
  for (const path of ['/links', '/pt/links', '/en/links']) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page).toHaveURL(/\/links\/?$/);
    await expect(page.getByText('Lucas Alvarenga', { exact: true })).toBeVisible();
  }
});

test('CTA baixa um currículo PDF válido', async ({ page }) => {
  await page.goto('/pt');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: portuguese.hero.cvButton, exact: true }).click();
  const download = await downloadPromise;
  expect(await download.failure()).toBeNull();
  const stream = await download.createReadStream();
  const chunks: Buffer[] = [];
  for await (const chunk of stream) chunks.push(Buffer.from(chunk));
  expect(Buffer.concat(chunks).subarray(0, 5).toString()).toBe('%PDF-');
});

for (const locale of ['pt', 'en']) {
  test(`Marketplace List em ${locale} tem página própria e alterna as capturas`, async ({ page }) => {
    await page.goto(`/${locale}`);
    const projectLink = page.locator(`#projects a[href="/${locale}/marketplace-list"]`);
    await expect(projectLink).toHaveCount(1);
    await projectLink.scrollIntoViewIfNeeded();
    await projectLink.click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/marketplace-list$`));
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page).toHaveTitle('Marketplace List | Lucas Alvarenga');
    await expect(page.locator('html')).toHaveAttribute('lang', locale);

    const gallery = page.locator('#inside-app');
    const light = gallery.getByRole('button', { name: locale === 'pt' ? 'Tema claro' : 'Light mode' });
    const dark = gallery.getByRole('button', { name: locale === 'pt' ? 'Tema escuro' : 'Dark mode' });
    await expect(dark).toHaveAttribute('aria-pressed', 'true');
    await light.click();
    await expect(light).toHaveAttribute('aria-pressed', 'true');
    for (const screenshot of await gallery.locator('img').all()) {
      await expect(screenshot).toHaveAttribute('src', /-light\.webp/);
      await expect(screenshot).toHaveJSProperty('complete', true);
      expect(await screenshot.evaluate((image) => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
    }
    await dark.click();
    await expect(dark).toHaveAttribute('aria-pressed', 'true');
    await expect(gallery.locator('img').first()).toHaveAttribute('src', /-dark\.webp/);
    await expect(page.getByRole('link', { name: /Google Play/ }).first()).toHaveAttribute('href', 'https://play.google.com/store/apps/details?id=com.alvarengadev.marketplacelist');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
  });
}

const marketplaceLegalDocuments = {
  pt: {
    lang: 'pt-BR', contentsLabel: 'Nesta página', languageNavLabel: 'Idioma do documento', backLocale: 'pt', privacyLinkName: 'Política de Privacidade',
    privacy: { title: 'Política de Privacidade — Lista de Compras', updatedAt: '17/11/2026' },
    terms: { title: 'Termos de Uso — Lista de Compras', updatedAt: '17 de novembro de 2026' },
  },
  en: {
    lang: 'en', contentsLabel: 'On this page', languageNavLabel: 'Document language', backLocale: 'en', privacyLinkName: 'Privacy Policy',
    privacy: { title: 'Privacy Policy — Lista de Compras', updatedAt: 'November 17, 2026' },
    terms: { title: 'Terms of Use — Lista de Compras', updatedAt: 'November 17, 2026' },
  },
  es: {
    lang: 'es', contentsLabel: 'En esta página', languageNavLabel: 'Idioma del documento', backLocale: 'en', privacyLinkName: 'Política de Privacidad',
    privacy: { title: 'Política de Privacidad — Lista de Compras', updatedAt: '17 de noviembre de 2026' },
    terms: { title: 'Términos de Uso — Lista de Compras', updatedAt: '17 de noviembre de 2026' },
  },
} as const;
const marketplaceLegalPaths = [
  { type: 'privacy', path: 'politica-de-privacidade', sections: 10 },
  { type: 'terms', path: 'termos-de-uso', sections: 10 },
] as const;

for (const locale of ['pt', 'en'] as const) {
  test(`apresentação do Marketplace List em ${locale} aponta para os documentos legais no mesmo idioma`, async ({ page }) => {
    await page.goto(`/${locale}/marketplace-list`);
    const legalNavigation = page.getByRole('navigation', { name: locale === 'pt' ? 'Informações legais do aplicativo' : 'App legal information' });
    for (const legalDocument of marketplaceLegalPaths) {
      await expect(legalNavigation.locator(`a[href="/${locale}/marketplace-list/${legalDocument.path}"]`)).toBeVisible();
    }
    await legalNavigation.locator(`a[href="/${locale}/marketplace-list/termos-de-uso"]`).click();
    await expect(page).toHaveURL(new RegExp(`/${locale}/marketplace-list/termos-de-uso$`));
    await expect(page.getByRole('heading', { level: 1, name: marketplaceLegalDocuments[locale].terms.title, exact: true })).toBeVisible();
  });
}

for (const language of ['pt', 'en', 'es'] as const) {
  for (const legalDocument of marketplaceLegalPaths) {
    test(`documento ${legalDocument.path} do Marketplace List em ${language}`, async ({ page }) => {
      const copy = marketplaceLegalDocuments[language];
      const documentCopy = copy[legalDocument.type];
      const runtimeErrors: string[] = [];
      page.on('pageerror', error => runtimeErrors.push(error.message));
      await page.goto(`/${language}/marketplace-list/${legalDocument.path}`);
      await expect(page.getByRole('heading', { level: 1, name: documentCopy.title, exact: true })).toBeVisible();
      await expect(page.locator('main')).toHaveAttribute('lang', copy.lang);
      await expect(page.locator('article')).toContainText(documentCopy.updatedAt);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://www.alvarenga.dev/${language}/marketplace-list/${legalDocument.path}`);
      for (const alternateLanguage of ['pt', 'en', 'es'] as const) {
        await expect(page.locator(`link[rel="alternate"][hreflang="${marketplaceLegalDocuments[alternateLanguage].lang}"]`)).toHaveAttribute('href', `https://www.alvarenga.dev/${alternateLanguage}/marketplace-list/${legalDocument.path}`);
      }

      const languageNavigation = page.getByRole('navigation', { name: copy.languageNavLabel });
      await expect(languageNavigation.getByRole('link')).toHaveCount(3);
      await expect(languageNavigation.locator('a[aria-current="page"]')).toHaveAttribute('href', `/${language}/marketplace-list/${legalDocument.path}`);

      const contents = page.getByRole('navigation', { name: copy.contentsLabel });
      await expect(contents.getByRole('link')).toHaveCount(legalDocument.sections);
      expect(await contents.locator('a').evaluateAll(links => links.every(link => !!document.getElementById((link as HTMLAnchorElement).hash.slice(1))))).toBe(true);
      await contents.getByRole('link').first().click();
      await expect(page.locator('article h2').first()).toBeInViewport();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

      if (legalDocument.type === 'terms') {
        // Paragraphs are numbered in sequence across sections, so each list must keep its start number.
        await expect(page.locator('article ol').last()).toHaveAttribute('start', '59');
        await page.locator('article').getByRole('link', { name: copy.privacyLinkName, exact: true }).click();
        await expect(page).toHaveURL(new RegExp(`/${language}/marketplace-list/politica-de-privacidade$`));
        await expect(page.getByRole('heading', { level: 1, name: copy.privacy.title, exact: true })).toBeVisible();
      }

      await page.locator('header').getByRole('link').first().click();
      await expect(page).toHaveURL(new RegExp(`/${copy.backLocale}/marketplace-list$`));
      expect(runtimeErrors).toEqual([]);
    });
  }
}

test('rotas em espanhol existem apenas para os documentos legais do Marketplace List', async ({ page }) => {
  const response = await page.goto('/es/marketplace-list');
  expect(response?.status()).toBe(404);
});

test('documentos do OddWord mantêm índice, tabelas e retorno ao jogo', async ({ page }) => {
  for (const documentPath of ['politica-de-privacidade', 'termos-de-uso']) {
    await page.goto(`/pt/quem-e-o-infiltrado/${documentPath}`);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Quem é o Infiltrado?');
    const contents = page.getByRole('navigation', { name: 'Nesta página' });
    expect(await contents.getByRole('link').count()).toBeGreaterThan(0);
    await contents.getByRole('link').first().click();
    await expect(page.locator('article h2').first()).toBeInViewport();
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
    await page.locator('header').getByRole('link', { name: 'Voltar ao jogo' }).click();
    await expect(page).toHaveURL(/\/pt\/quem-e-o-infiltrado$/);
  }
});
