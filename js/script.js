document.addEventListener('DOMContentLoaded', () => {
  // Мобильная навигация.
  const menuButton = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.main-nav');
  if (menuButton && navigation) {
    menuButton.addEventListener('click', () => {
      const opened = navigation.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(opened));
    });
  }

  // Приветствие на главной странице.
  document.getElementById('greet-button')?.addEventListener('click', () => {
    alert('Добро пожаловать на мой сайт!');
  });

  // Показ и скрытие подробностей биографии.
  const detailsButton = document.getElementById('details-button');
  const details = document.getElementById('about-details');
  if (detailsButton && details) {
    details.hidden = true;
    detailsButton.addEventListener('click', () => {
      details.hidden = !details.hidden;
      detailsButton.textContent = details.hidden ? 'Показать подробности' : 'Скрыть подробности';
      detailsButton.setAttribute('aria-expanded', String(!details.hidden));
    });
  }

  // Добавление друга в таблицу.
  const addFriendButton = document.getElementById('add-friend');
  const friendInput = document.getElementById('friend-name');
  const friendsList = document.getElementById('friends-list');
  if (addFriendButton && friendInput && friendsList) {
    addFriendButton.addEventListener('click', () => {
      const name = friendInput.value.trim();
      const status = document.getElementById('friend-status');
      if (name.length < 2) {
        status.textContent = 'Введите имя не короче двух символов.';
        friendInput.focus();
        return;
      }
      const row = document.createElement('tr');
      const number = document.createElement('th');
      number.scope = 'row';
      number.textContent = String(friendsList.rows.length + 1);
      const nameCell = document.createElement('td');
      nameCell.textContent = name;
      const noteCell = document.createElement('td');
      noteCell.textContent = 'Добавлен через JavaScript';
      row.append(number, nameCell, noteCell);
      friendsList.appendChild(row);
      friendInput.value = '';
      status.textContent = 'Друг добавлен в список.';
    });
  }

  // Переключение изображения в галерее.
  const galleryMain = document.getElementById('gallery-main');
  document.querySelectorAll('.gallery-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      if (!galleryMain) return;
      galleryMain.src = thumb.dataset.image;
      galleryMain.alt = thumb.dataset.alt || 'Изображение галереи';
      document.querySelectorAll('.gallery-thumb').forEach(item => item.classList.remove('is-active'));
      thumb.classList.add('is-active');
    });
  });

  // Показ и скрытие расписания, а также фильтр по содержимому таблицы.
  const scheduleButton = document.getElementById('schedule-toggle');
  const scheduleTable = document.getElementById('schedule-table');
  if (scheduleButton && scheduleTable) {
    scheduleButton.addEventListener('click', () => {
      scheduleTable.closest('.table-wrap').hidden = !scheduleTable.closest('.table-wrap').hidden;
      const visible = !scheduleTable.closest('.table-wrap').hidden;
      scheduleButton.textContent = visible ? 'Скрыть расписание' : 'Показать расписание';
      scheduleButton.setAttribute('aria-expanded', String(visible));
    });
  }
  const scheduleFilter = document.getElementById('schedule-filter');
  if (scheduleFilter && scheduleTable) {
    scheduleFilter.addEventListener('input', () => {
      const query = scheduleFilter.value.toLocaleLowerCase('ru');
      scheduleTable.querySelectorAll('tbody tr').forEach(row => {
        row.hidden = !row.textContent.toLocaleLowerCase('ru').includes(query);
      });
    });
  }

  // Проверка формы обратной связи с сообщениями под полями.
  const contactForm = document.querySelector('.contact-grid .demo-form');
  if (contactForm) {
    contactForm.addEventListener('submit', event => {
      event.preventDefault();
      let valid = true;
      const checks = [
        ['contact-name', value => value.trim().length >= 2, 'Введите имя (не менее двух символов).'],
        ['contact-email', value => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()), 'Введите корректный email.'],
        ['contact-subject', value => value.trim().length > 0, 'Укажите тему сообщения.'],
        ['contact-message', value => value.trim().length >= 10, 'Сообщение должно содержать не менее 10 символов.']
      ];
      checks.forEach(([id, test, message]) => {
        const field = document.getElementById(id);
        const error = document.getElementById(`${id}-error`);
        const ok = test(field.value);
        error.textContent = ok ? '' : message;
        field.setAttribute('aria-invalid', String(!ok));
        if (!ok) valid = false;
      });
      if (!contactForm.querySelector('input[name="consent"]').checked) {
        valid = false;
        contactForm.querySelector('input[name="consent"]').focus();
      }
      const status = contactForm.querySelector('.form-status');
      status.textContent = valid ? 'Проверка пройдена. Отправка на сервер в демонстрационной версии не выполняется.' : 'Исправьте отмеченные поля и подтвердите согласие.';
      if (valid) contactForm.reset();
    });
  }

  // Проверка формы регистрации и совпадения паролей.
  const registrationForm = document.getElementById('registration-form');
  if (registrationForm) {
    registrationForm.addEventListener('submit', event => {
      event.preventDefault();
      if (!registrationForm.reportValidity()) return;
      const password = document.getElementById('password');
      const confirmation = document.getElementById('password-confirm');
      const status = document.getElementById('registration-status');
      if (password.value !== confirmation.value) {
        confirmation.setCustomValidity('Пароли не совпадают.');
        confirmation.reportValidity();
        confirmation.setCustomValidity('');
        return;
      }
      status.textContent = 'Данные проверены. Регистрация работает в демонстрационном режиме.';
      registrationForm.reset();
    });
  }

  // Демонстрационные формы на остальных страницах.
  document.querySelectorAll('.demo-form:not(.contact-grid .demo-form)').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const status = form.querySelector('.form-status');
      if (status) status.textContent = 'Проверка пройдена. Серверная отправка не настроена.';
      else alert('Проверка пройдена. Серверная отправка не настроена.');
      form.reset();
    });
  });

  // Цифровые часы в подвале.
  const clock = document.getElementById('site-clock');
  if (clock) {
    const updateClock = () => {
      clock.textContent = new Date().toLocaleTimeString('ru-RU');
    };
    updateClock();
    setInterval(updateClock, 1000);
  }

  // Переключение темы с сохранением состояния.
  const themeButton = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('site-theme');
  if (savedTheme === 'dark') document.body.classList.add('dark-theme');
  if (themeButton) {
    themeButton.setAttribute('aria-pressed', String(document.body.classList.contains('dark-theme')));
    themeButton.addEventListener('click', () => {
      const dark = document.body.classList.toggle('dark-theme');
      localStorage.setItem('site-theme', dark ? 'dark' : 'light');
      themeButton.setAttribute('aria-pressed', String(dark));
      themeButton.textContent = dark ? 'Светлая тема' : 'Тёмная тема';
    });
    if (document.body.classList.contains('dark-theme')) themeButton.textContent = 'Светлая тема';
  }

  // To-Do: добавление, выполнение, удаление и сохранение задач.
  const todoForm = document.getElementById('todo-form');
  const todoList = document.getElementById('todo-list');
  if (todoForm && todoList) {
    let tasks = JSON.parse(localStorage.getItem('hobby-tasks') || '[]');
    const renderTasks = () => {
      todoList.replaceChildren();
      tasks.forEach((task, index) => {
        const item = document.createElement('li');
        item.className = task.done ? 'todo-item is-done' : 'todo-item';
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.done;
        checkbox.addEventListener('change', () => {
          tasks[index].done = checkbox.checked;
          saveTasks();
        });
        const text = document.createElement('span');
        text.textContent = task.text;
        label.append(checkbox, text);
        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'button button-ghost';
        remove.textContent = 'Удалить';
        remove.addEventListener('click', () => {
          tasks.splice(index, 1);
          saveTasks();
        });
        item.append(label, remove);
        todoList.appendChild(item);
      });
    };
    const saveTasks = () => {
      localStorage.setItem('hobby-tasks', JSON.stringify(tasks));
      renderTasks();
    };
    todoForm.addEventListener('submit', event => {
      event.preventDefault();
      const input = document.getElementById('todo-input');
      const value = input.value.trim();
      if (!value) return;
      tasks.push({ text: value, done: false });
      input.value = '';
      saveTasks();
    });
    renderTasks();
  }

  // Условная карта: установка и перемещение маркера мышью.
  const map = document.getElementById('interactive-map');
  const marker = document.getElementById('map-marker');
  const coordinates = document.getElementById('map-coordinates');
  if (map && marker && coordinates) {
    map.addEventListener('click', event => {
      const rect = map.getBoundingClientRect();
      const x = Math.round(((event.clientX - rect.left) / rect.width) * 100);
      const y = Math.round(((event.clientY - rect.top) / rect.height) * 100);
      marker.hidden = false;
      marker.style.left = `${x}%`;
      marker.style.top = `${y}%`;
      coordinates.textContent = `Координаты метки: X = ${x}%, Y = ${y}%.`;
    });
  }

  // Интерактивная схема СПС: уровни, фильтрация и сохранение выбранного режима.
  const architecture = document.querySelector('.architecture');
  const levelButtons = document.querySelectorAll('.sps-level');
  const spsFilter = document.getElementById('sps-filter');
  if (architecture && levelButtons.length) {
    const layers = [...architecture.querySelectorAll('.arch-layer')];
    const description = document.getElementById('sps-description');
    const relations = document.getElementById('sps-relations');
    let currentLevel = localStorage.getItem('sps-level') || 'components';
    const descriptions = {
      context: 'Контекст: система мониторинга рассматривается как единое целое, взаимодействующее с пользователем и внешней инфраструктурой.',
      containers: 'Контейнеры: показаны основные подсистемы пользовательского интерфейса, логики и хранения данных.',
      components: 'Компоненты: показаны отдельные архитектурные слои и их назначение.'
    };
    const renderArchitecture = () => {
      const filterValue = spsFilter ? spsFilter.value : 'all';
      layers.forEach((layer, index) => {
        const levelVisible = currentLevel === 'components' || (currentLevel === 'containers' && index < 3) || (currentLevel === 'context' && (index === 0 || index === 3));
        const filterVisible = filterValue === 'all' || layer.dataset.type === filterValue;
        layer.hidden = !(levelVisible && filterVisible);
      });
      levelButtons.forEach(button => {
        const active = button.dataset.level === currentLevel;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      if (description) description.textContent = descriptions[currentLevel];
      if (relations) relations.textContent = currentLevel === 'context'
        ? 'Связи: пользователь ↔ система мониторинга ↔ внешняя инфраструктура.'
        : currentLevel === 'containers'
          ? 'Связи: интерфейс → прикладной сервис → хранилище данных.'
          : 'Связи: интерфейс → прикладная логика → данные → инфраструктура.';
    };
    levelButtons.forEach(button => button.addEventListener('click', () => {
      currentLevel = button.dataset.level;
      localStorage.setItem('sps-level', currentLevel);
      renderArchitecture();
    }));
    spsFilter?.addEventListener('change', renderArchitecture);
    renderArchitecture();
  }

  // Появление карточек при прокрутке.
  const revealItems = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && revealItems.length) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => {
      item.classList.add('reveal-on-scroll');
      observer.observe(item);
    });
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }
});
