"use strict";

// defer в HTML запускает этот файл после разбора разметки страницы.
(() => {
  const controls = document.querySelector("#project-controls");
  const search = document.querySelector("#project-search");
  const count = document.querySelector("#project-count");
  const empty = document.querySelector("#project-empty");
  const buttons = Array.from(document.querySelectorAll("[data-filter]"));
  const cards = Array.from(document.querySelectorAll(".project-card"));

  if (!controls || !search || !count || !empty || buttons.length === 0) return;

  // Один раз сохраняем текст и категории каждой карточки для поиска.
  const projects = cards.map((card) => ({
    card,
    categories: (card.dataset.categories || "").split(/\s+/),
    text: card.textContent.toLocaleLowerCase("ru"),
  }));
  let selectedCategory = "all";

  function updateProjects() {
    // Пустая строка и пробелы не ограничивают результаты поиска.
    const query = search.value.trim().toLocaleLowerCase("ru");
    let visibleCount = 0;

    for (const project of projects) {
      const matchesCategory = selectedCategory === "all"
        || project.categories.includes(selectedCategory);
      const matchesQuery = project.text.includes(query);
      const visible = matchesCategory && matchesQuery;

      // Меняем DOM: hidden скрывает карточку вместе с её ссылками.
      project.card.hidden = !visible;
      if (visible) visibleCount += 1;
    }

    for (const button of buttons) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === selectedCategory));
    }
    count.textContent = `Показано проектов: ${visibleCount} из ${projects.length}.`;
    empty.hidden = visibleCount !== 0;
  }

  for (const button of buttons) {
    // Обычная HTML-кнопка вызывает click и мышью, и через Enter/Пробел.
    button.addEventListener("click", () => {
      selectedCategory = button.dataset.filter;
      updateProjects();
    });
  }
  search.addEventListener("input", updateProjects);

  // Без JavaScript карточки остаются доступны, а неработающие фильтры скрыты.
  updateProjects();
  controls.hidden = false;
  count.hidden = false;
})();
