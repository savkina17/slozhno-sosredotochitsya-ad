(function initTheme() {
  const theme = localStorage.getItem('theme');
  if (theme) {
    setTheme(theme);
  }
})();

document.addEventListener('DOMContentLoaded', () => {
  const currentTheme = localStorage.getItem('theme') || 'auto';
  const themeButtons = [
    ...document.querySelectorAll('.header__theme-menu-button'),
  ];
  setActiveButton(themeButtons, currentTheme);

  themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const chosenTheme = [...button.classList]
        .find((cn) => cn.includes('_type_'))
        .split('_type_')[1];
      
      setTheme(chosenTheme);
      setActiveButton(themeButtons, chosenTheme);
    });
  });
});

function setTheme(theme) {
  const page = document.body; // класс .page находится на body
  
  // Убираем старые темы
  page.classList.remove('theme_light', 'theme_dark');

  if (theme === 'light') {
    page.classList.add('theme_light');
  } else if (theme === 'dark') {
    page.classList.add('theme_dark');
  }
  // если 'auto' — просто ничего не добавляем (сработают media queries)

  localStorage.setItem('theme', theme);
}

function setActiveButton(buttonsArray, theme) {
  buttonsArray.forEach((button) => {
    button.classList.remove('header__theme-menu-button_active');
    button.removeAttribute('disabled');
  });

  const target = buttonsArray.find((button) =>
    button.classList.contains(`header__theme-menu-button_type_${theme}`)
  );

  if (target) {
    target.classList.add('header__theme-menu-button_active');
    target.setAttribute('disabled', true);
  } else {
    // на всякий случай активируем auto
    const autoButton = document.querySelector(
      '.header__theme-menu-button_type_auto'
    );
    if (autoButton) {
      autoButton.classList.add('header__theme-menu-button_active');
      autoButton.setAttribute('disabled', true);
    }
  }
}