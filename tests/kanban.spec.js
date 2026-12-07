const { test, expect } = require('@playwright/test');

test('Тест 1. Страница отображает три колонки', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Канбан-доска' })).toBeVisible();
  await expect(page.getByTestId('column-todo')).toBeVisible();
  await expect(page.getByTestId('column-in-progress')).toBeVisible();
  await expect(page.getByTestId('column-done')).toBeVisible();
});

test('Все элементы формы при загрузке находятся на месте', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: /Добавить/ })).toBeVisible();
  await expect(page.getByLabel(/Категория/)).toBeVisible();
  await expect(page.getByPlaceholder(/Стоимость/)).toBeVisible();
  await expect(page.getByTestId('comment-input')).toBeVisible();
});