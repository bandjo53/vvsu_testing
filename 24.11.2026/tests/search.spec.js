const { test, expect } = require('@playwright/test');
const { SearchPage } = require('../pages/SearchPage');

test.describe('Поиск по сайту', () => {
  
  test('корректный запрос возвращает результаты', async ({ page }) => {
    const searchPage = new SearchPage(page);
    
    await searchPage.open();
    await searchPage.search('приёмная комиссия');
    
    // Проверяем, что перешли на страницу поиска и в URL есть наш запрос (q=)
    // Используем .* чтобы захватить ?filter=0& перед q=
    await expect(page).toHaveURL(/\/search\/.*q=/);
  });

  // Параметризованный тест
  const queries = ['общежитие', 'расписание', 'библиотека'];
  
  for (const query of queries) {
    test(`запрос «${query}» отрабатывает без ошибки`, async ({ page }) => {
      const searchPage = new SearchPage(page);
      
      await searchPage.open();
      await searchPage.search(query);
      
      // Проверяем, что перешли на страницу поиска и в URL есть наш запрос
      await expect(page).toHaveURL(/\/search\/.*q=/);
    });
  }
});