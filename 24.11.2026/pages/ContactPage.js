const BASE_URL = 'https://vvsu.ru';

class ContactPage {
  constructor(page) {
    this.page = page;
    
    // Ищем поля по name или type
    this.nameInput = page.locator('input[name="name"], input[name="NAME"]').first();
    this.emailInput = page.locator('input[name="email"], input[type="email"]').first();
    this.messageInput = page.locator('textarea').first(); // Первая текстовая область
    
    // Кнопки и сообщения
    this.submitButton = page.getByRole('button', { name: /отправить/i });
    this.successMessage = page.getByText(/успешно|отправлено|спасибо/i);
    this.emailError = page.getByText(/некорректн|ошибка/i);
  }

  async open() {
    // Переходим на /cont/
    await this.page.goto(`${BASE_URL}/cont/`, { waitUntil: 'domcontentloaded' });
    
    // Ждем до 15 секунд, пока появится поле ввода имени
    await this.nameInput.waitFor({ state: 'visible', timeout: 15000 }).catch(() => {
        console.log("⚠️ Поле 'Имя' не появилось за 15 секунд. Возможно, изменились локаторы.");
    });
  }

  async fillForm({ name, email, message }) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.messageInput.fill(message);
  }

  async submit() {
    await this.submitButton.click();
  }
}

module.exports = { ContactPage };