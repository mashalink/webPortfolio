document.addEventListener("DOMContentLoaded", () => {
  const projectsShortData = {
    en: [
      {
        label: "Featured app from FullStack Open",
        title: "Bloglist",
        description:
          "Featured full-stack app from my Full Stack Open coursework. Bloglist combines a React frontend with a Node.js/Express API and MongoDB, and lets authenticated users create, like, comment on, and delete their own blogs. It also includes persisted auth, routing, state management, and automated test coverage.",
        loginNote: "Demo login: demo / demopass",
        liveLabel: "Live Demo",
        repoLabel: "GitHub Repo",
      },
      {
        label: "Personal project",
        title: "HR App",
        description:
          "Full-stack employee management app with a separate React/Vite frontend and Express API backed by PostgreSQL and Sequelize. It supports browsing employees, adding and editing records, and highlighting probation and anniversary reminders in a clean admin interface.",
        liveLabel: "Live Demo",
        repoLabel: "GitHub Repo",
      },
    ],
    ru: [
      {
        label: "Приложение из FullStack Open",
        title: "Bloglist",
        description:
          "Избранный full-stack проект из моего курса Full Stack Open. Bloglist сочетает React-фронтенд с Node.js/Express API и MongoDB, и позволяет авторизованным пользователям создавать, лайкать, комментировать и удалять свои блоги. Также реализованы сохранённая авторизация, роутинг, управление состоянием и автоматическое тестовое покрытие.",
        loginNote: "Демо-вход: demo / demopass",
        liveLabel: "Открыть демо",
        repoLabel: "GitHub репозиторий",
      },
      {
        label: "Личный проект",
        title: "HR App",
        description:
          "Full-stack приложение для управления сотрудниками с отдельным React/Vite фронтендом и Express API на PostgreSQL и Sequelize. Поддерживает просмотр сотрудников, добавление и редактирование записей, а также выделение напоминаний об испытательном сроке и годовщинах в аккуратном admin-интерфейсе.",
        liveLabel: "Открыть демо",
        repoLabel: "GitHub репозиторий",
      },
    ],
    fi: [
      {
        label: "FullStack Open -sovellus",
        title: "Bloglist",
        description:
          "Full Stack Open -opintojen esitelty full-stack-sovellus. Bloglist yhdistää React-frontendin Node.js/Express-APIin ja MongoDB:hen, ja antaa tunnistautuneiden käyttäjien luoda, tykätä, kommentoida ja poistaa omia blogejaan. Mukana ovat myös pysyvä kirjautuminen, reititys, tilanhallinta ja automatisoitu testikattavuus.",
        loginNote: "Demo-kirjautuminen: demo / demopass",
        liveLabel: "Avaa demo",
        repoLabel: "GitHub-repo",
      },
      {
        label: "Oma projekti",
        title: "HR App",
        description:
          "Full-stack työntekijähallintasovellus, jossa on erillinen React/Vite-frontend ja Express-API PostgreSQL- ja Sequelize-taustalla. Sovellus tukee työntekijöiden selaamista, tietueiden lisäämistä ja muokkaamista sekä koeajan ja vuosipäivien muistutusten korostamista selkeässä admin-käyttöliittymässä.",
        liveLabel: "Avaa demo",
        repoLabel: "GitHub-repo",
      },
    ],
  };

  const sectionTranslations = {
    en: "Selected Projects",
    ru: "Избранные проекты",
    fi: "Valitut projektit",
  };

  function applyProjectsLang(lang) {
    const list = projectsShortData[lang] || projectsShortData.en;

    document
      .querySelectorAll(".projects-grid .project-card")
      .forEach((card, i) => {
        const item = list[i];
        if (!item) return;
        const label = card.querySelector('[data-project-field="label"]');
        const h3 = card.querySelector('[data-project-field="title"]');
        const p = card.querySelector('[data-project-field="description"]');
        const loginNote = card.querySelector(
          '[data-project-field="loginNote"]'
        );
        const liveLabel = card.querySelector(
          '[data-project-field="liveLabel"]'
        );
        const repoLabel = card.querySelector(
          '[data-project-field="repoLabel"]'
        );
        if (label) label.textContent = item.label;
        if (h3) h3.textContent = item.title;
        if (p) p.textContent = item.description;
        if (loginNote && item.loginNote) loginNote.textContent = item.loginNote;
        if (liveLabel) liveLabel.textContent = item.liveLabel;
        if (repoLabel) repoLabel.textContent = item.repoLabel;
      });

    const h2 = document.getElementById("projects-title");
    if (h2)
      h2.textContent = sectionTranslations[lang] || sectionTranslations.en;
  }

  applyProjectsLang(localStorage.getItem("lang") || "en");

  document.addEventListener("lang:change", (e) => {
    applyProjectsLang(e.detail?.lang || "en");
  });
});
