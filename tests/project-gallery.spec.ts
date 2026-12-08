import { test, expect } from '@playwright/test';

test('Web Admin displays only its video', async ({ page }) => {
  await page.goto('/');
  const project = page.getByRole('article', { name: 'Web Admin', exact: true });
  await expect(project.locator('video')).toBeVisible();
  await expect(project.locator('img')).toHaveCount(0);
  await expect(project.locator('.gallery-thumbnails')).toHaveCount(0);
});

test('Chat Support leads work projects with its gallery, stack and tutorial', async ({ page }) => {
  await page.goto('/');
  const category = page.getByRole('region', { name: 'WORK PROJECT HIGHLIGHTS', exact: true });
  await expect(category.getByRole('article')).toHaveCount(5);
  const project = category.getByRole('article').first();
  await expect(project).toHaveAttribute('aria-label', 'Chat Support');
  await expect(project.getByRole('button', { name: /^Show image/ })).toHaveCount(10);
  const image = project.getByRole('region').locator('img');
  for (let i = 1; i <= 10; i++) {
    await project.getByRole('button', { name: `Show image ${i} of Chat Support`, exact: true }).click();
    await expect(image).toHaveAttribute('src', new RegExp(`chat-support%2F${i}\.png`));
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.complete && img.naturalWidth > 0)).toBe(true);
  }
  await expect(project.getByText('Docker', { exact: true })).toBeVisible();
  const tutorial = project.getByRole('link', { name: 'View app tutorial' });
  await expect(tutorial).toHaveAttribute('href', 'https://chat-support-tutorial.vercel.app/');
  await expect(tutorial).toHaveAttribute('target', '_blank');
});

test('desktop hero and projects fit the viewport', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  await page.screenshot({ path: 'test-results/desktop-redesign.png' });
});

test('wedding invitation leads side projects and cycles through all eight images', async ({ page }) => {
  await page.goto('/');
  const category = page.getByRole('region', { name: 'PERSONAL/SIDE PROJECT', exact: true });
  const project = category.getByRole('article').first();
  await expect(project).toHaveAttribute('aria-label', /Wedding Invitation/);
  await expect(project.getByRole('button', { name: /^Show image/ })).toHaveCount(8);
  const gallery = project.getByRole('region');
  await expect(gallery.locator('img')).toHaveAttribute('alt', /sealed red envelope/);
  await project.getByRole('button', { name: /^Next image/ }).click();
  await expect(gallery.locator('img')).toHaveAttribute('alt', /Opened envelope/);
  await project.getByRole('button', { name: /^Show image 8 / }).click();
  await expect(gallery.locator('img')).toHaveAttribute('alt', /Wedding countdown/);
  await gallery.focus();
  await page.keyboard.press('ArrowRight');
  await expect(gallery.locator('img')).toHaveAttribute('alt', /sealed red envelope/);
  await expect(project.getByRole('link', { name: /^Visit / })).toHaveAttribute('href', 'https://rachelle-samson.vercel.app/');
  await expect(project.getByRole('link', { name: /code on GitHub/ })).toHaveAttribute('href', 'https://github.com/jhonpabz/rachelle-samson');
});
