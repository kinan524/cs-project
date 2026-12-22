const { test, expect } = require('@playwright/test');

test.beforeEach(async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#start')).toBeVisible();
});

test('main menu and core HUD load', async ({ page }) => {
  await expect(page.locator('#menu')).toBeVisible();
  await expect(page.locator('#radarWrap')).toBeVisible();
  await expect(page.locator('#ammo')).toBeVisible();
  await expect(page.locator('#health')).toBeVisible();
});

test('M opens and closes the tactical map', async ({ page }) => {
  const map = page.locator('#mapOverlay');
  await page.keyboard.press('m');
  await expect(map).toHaveCSS('display', 'grid');
  await page.keyboard.press('m');
  await expect(map).toHaveCSS('display', 'none');
});

test('B opens the command center and tabs switch panes', async ({ page }) => {
  const hub = page.locator('#gameHub');
  await page.keyboard.press('b');
  await expect(hub).toHaveCSS('display', 'grid');
  await page.getByRole('button', { name: 'НАСТРОЙКИ' }).click();
  await expect(page.locator('#pane-settings')).toHaveClass(/active/);
  await page.getByRole('button', { name: 'ТРЕНИРОВКА' }).click();
  await expect(page.locator('#pane-training')).toHaveClass(/active/);
});

test('command center close button closes the overlay', async ({ page }) => {
  const hub = page.locator('#gameHub');
  await page.keyboard.press('b');
  await expect(hub).toHaveCSS('display', 'grid');
  await page.locator('#hubClose').click();
  await expect(hub).toHaveCSS('display', 'none');
});
