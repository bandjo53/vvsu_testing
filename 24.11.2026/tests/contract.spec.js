// tests/contact.spec.js
const { test, expect } = require('@playwright/test');
const { ContactPage } = require('../pages/ContactPage');

test.describe('Контактная форма', () => {
  test('корректные данные: форма отправляется', async ({ page }) => {
    const contactPage = new ContactPage(page);
    await contactPage.open();
    await contactPage.fillForm({
      name: 'Иван Петров',
      email: 'ivan@example.com',
      message: 'Тестовое сообщение для проверки формы.',
    });
    await contactPage.submit();
    // Ожидаем сообщение об успехе. Если на сайте такого текста нет, тест упадет, и мы это исправим.
    await expect(contactPage.successMessage).toBeVisible({ timeout: 10000 });
  });

  test('некорректный email: ошибка формата', async ({ page }) => {
    const contactPage = new ContactPage(page);
    await contactPage.open();
    await contactPage.fillForm({
      name: 'Иван',
      email: 'ivan.mail.ru', // Нет собаки
      message: 'Текст',
    });
    await contactPage.submit();
    await expect(contactPage.emailError).toBeVisible({ timeout: 5000 });
  });

  test('пустое имя: обязательное поле не пропускает отправку', async ({ page }) => {
    const contactPage = new ContactPage(page);
    await contactPage.open();
    await contactPage.fillForm({
      name: '',
      email: 'test@example.com',
      message: 'Текст',
    });
    await contactPage.submit();
    // Проверяем, что форма НЕ отправилась (нет сообщения об успехе)
    await expect(contactPage.successMessage).not.toBeVisible({ timeout: 5000 });
  });
});