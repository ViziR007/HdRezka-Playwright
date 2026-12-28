import { genres, sections } from './data.ts';

const styles = `
  body { font-family: Arial, sans-serif; max-width: 900px; margin: 0 auto; padding: 16px; }
  nav > ul { display: flex; gap: 24px; list-style: none; padding: 0; }
  .b-topnav__item { position: relative; padding: 8px 0; }
  .b-topnav__sub { display: none; position: absolute; top: 100%; left: 0; padding: 12px;
    background: #fff; border: 1px solid #ccc; z-index: 1; }
  .b-topnav__item:hover .b-topnav__sub { display: block; }
  .b-content__main_filters { display: flex; gap: 16px; list-style: none; padding: 0; }
  .b-content__main_filters_link.active { background: #000; color: #fff; padding: 4px 8px; }
  .cards { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; }
  .b-content__inline_item { border: 1px solid #ccc; padding: 12px; }
  .field, .checkbox { display: block; margin: 12px 0; }
  .field-error { color: #c00; }
  .pw-rules .is-valid { color: #080; }
`;

export function layout(content: string): string {
  const menu = Object.entries(sections)
    .map(([sectionId, section]) => {
      const links = Object.entries(genres)
        .map(([id, genre]) => `<li><a href="/${sectionId}/${id}/">${genre.menu}</a></li>`)
        .join('');
      return `<li class="b-topnav__item">
        <a class="b-topnav__item-link" href="/${sectionId}/">${section.menu}</a>
        <div class="b-topnav__sub"><ul>${links}</ul></div>
      </li>`;
    })
    .join('');

  return `<!DOCTYPE html>
<html lang="ru">
<head><meta charset="utf-8"><title>Демокаталог</title><style>${styles}</style></head>
<body>
  <nav><ul id="topnav-menu">${menu}</ul></nav>
  <a href="/registration/">Регистрация</a>
  <main>${content}</main>
</body>
</html>`;
}

const registrationScript = `
  const form = document.querySelector('#registerForm');
  const email = document.querySelector('#regEmail');
  const password = document.querySelector('#regPassword');
  const rules = {
    length: (value) => value.length >= 8,
    case: (value) => /[a-z]/.test(value) && /[A-Z]/.test(value),
    digit: (value) => /[0-9]/.test(value),
    special: (value) => /[^A-Za-z0-9\\s]/.test(value),
  };
  const emailIsValid = () => /^[^\\s@]+@[^\\s@]+\\.[a-zA-Z]{2,}$/.test(email.value);
  const passwordIsValid = () => Object.values(rules).every((rule) => rule(password.value));

  function showEmailError() {
    document.querySelector('[data-field="email"] .field-error').textContent =
      emailIsValid() ? '' : 'Неверный формат email. Например, name@example.com';
  }
  email.addEventListener('blur', showEmailError);
  password.addEventListener('input', () => {
    for (const [name, rule] of Object.entries(rules)) {
      document.querySelector('[data-rule="' + name + '"]')
        .classList.toggle('is-valid', rule(password.value));
    }
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    showEmailError();
    if (!emailIsValid() || !passwordIsValid() || !form.rules.checked) return;
    fetch(form.action, { method: 'POST', body: new URLSearchParams(new FormData(form)) });
  });
`;

export function registrationPage(): string {
  return layout(`
    <h1>Создание аккаунта</h1>
    <form id="registerForm" action="/ajax/registration/" novalidate>
      <input type="hidden" name="step" value="1">
      <div class="field" data-field="email">
        <input type="email" id="regEmail" name="email" placeholder="Ваш Email">
        <p class="field-error" role="alert"></p>
      </div>
      <div class="field" data-field="password">
        <input type="password" id="regPassword" name="password" placeholder="Пароль">
        <ul class="pw-rules">
          <li data-rule="length">Минимум 8 символов</li>
          <li data-rule="case">Строчные и заглавные буквы</li>
          <li data-rule="digit">Цифра</li>
          <li data-rule="special">Спецсимвол (!@#$…)</li>
        </ul>
      </div>
      <label class="checkbox">
        <input type="checkbox" name="rules" id="agreeTerms" value="1">
        <span class="checkbox-box">✓</span>
        <span>Соглашаюсь с <a href="/rules/" target="_blank">Правилами сервиса</a></span>
      </label>
      <button type="submit" id="registerSubmit">Создать аккаунт</button>
    </form>
    <script>${registrationScript}</script>`);
}
