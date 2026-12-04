const { test, expect } = require('@playwright/test');

// Сценарий 1. Информация о приёмной комиссии филиала доступна
test('страница бакалавриата содержит способ подачи документов', async ({ page }) => {
  await page.goto('https://www.vvsu.ru/admission/bach_spec/');

  await expect(page.locator('h1, h2').first()).toContainText(/Бакалавриат|специалитет/i);
  await expect(page.locator('body')).toContainText(/Подача документов/i);
});



// Сценарий 2. Стоимость магистерской программы отображается корректно
test('SC-VVSU-02: стоимость магистратуры отображается', async ({ page }) => {
  await page.goto('https://www.vvsu.ru/admission/mag/op/2316/pln/24639/');

  await expect(page.locator('body')).toContainText(/Стоимость в год, руб\./i);
  await expect(page.locator('body')).toContainText(/270000/);
});


// Сценарий 3. Загрузка новостной ленты на главной странице
test('SC-VVSU-03: условия поступления и минимальный платёж указаны', async ({ page }) => {
  await page.goto('https://www.vvsu.ru/izdo/admission/bach_spec');

  await expect(page.locator('body')).toContainText(/Как поступить/i);
  await expect(page.locator('body')).toContainText(/25\s*000/i);
});


// Сценарий 4. Наличие календаря абитуриента и сроков приёма на странице
test('SC-VVSU-04: новостная лента содержит минимум 10 записей', async ({ page }) => {
  await page.goto('https://www.vvsu.ru');

  const newsLinks = page.locator('a').filter({ hasText: /ВВГУ|наук|студент/i });
  await expect(newsLinks.first()).toBeVisible();

  const count = await newsLinks.count();
  expect(count).toBeGreaterThanOrEqual(10);
});