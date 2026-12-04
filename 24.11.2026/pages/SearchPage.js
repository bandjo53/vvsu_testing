const BASE_URL = 'https://vvsu.ru';

class SearchPage {
  constructor(page) {
    this.page = page;

    // Ищем только видимую кнопку открытия поиска (десктопную)
    this.openSearchBtn = page.locator('.js-header-toggle-search:visible').first();
    
    // Поле ввода (ID из HTML)
    this.searchInput = page.locator('#field-search');
    
    // Кнопка принятия куки
    this.acceptCookieBtn = page.getByRole('button', { name: /Принять/i }).first();
  }

  async open() {
    await this.page.goto(BASE_URL, { waitUntil: 'domcontentloaded' });

    // Закрываем баннер cookie, если он есть
    try {
      await this.acceptCookieBtn.waitFor({ state: 'visible', timeout: 4000 });
      await this.acceptCookieBtn.click();
      await this.acceptCookieBtn.waitFor({ state: 'hidden', timeout: 3000 });
    } catch (e) {
      // Баннера нет, просто идем дальше
    }

    // Открываем модалку поиска
    await this.openSearchBtn.click();
    
    // Ждем появления поля ввода
    await this.searchInput.waitFor({ state: 'visible', timeout: 5000 });
    
    // Небольшая пауза, чтобы анимация открытия модалки завершилась
    await this.page.waitForTimeout(500);
  }

  async search(query) {
    // Вводим текст
    await this.searchInput.fill(query);
    
    // Жмем Enter для отправки формы (самый надежный способ)
    await this.searchInput.press('Enter');

    // Ждем, пока URL изменится на страницу поиска
    await this.page.waitForFunction(
      () => window.location.href.includes('/search/'),
      { timeout: 15000 }
    );

    // Ждем загрузки DOM страницы результатов
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = { SearchPage, BASE_URL };