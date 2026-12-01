
const projectsGrid = document.getElementById("projects-grid");
const cardTemplate = document.getElementById("project-card-template");

function renderProjects(list) {
  if (!projectsGrid || !cardTemplate) return;

  projectsGrid.replaceChildren();

  list.forEach(project => {
    const clone = cardTemplate.content.cloneNode(true);

    const img = clone.querySelector(".project-img");
    img.src = project.image;
    img.alt = `غلاف مشروع ${project.title}`;

    img.onerror = () => {
      img.style.display = "none";
    };

    clone.querySelector(".project-title").textContent = project.title;
    clone.querySelector(".project-desc").textContent = project.description;
    clone.querySelector(".project-highlight").textContent =
      project.highlight || "";
    clone.querySelector(".project-category").textContent =
      project.categoryLabel || "";

    const tags = clone.querySelector(".project-tags");

    project.tags.forEach(tag => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tag;
      tags.appendChild(span);
    });

    const link = clone.querySelector(".demo-link");

    if (project.file) {
      link.href = project.file;
      link.target = "_blank";
      link.textContent = "عرض المشروع";
    } else {
      link.style.display = "none";
    }

    projectsGrid.appendChild(clone);
  });
}

// عرض المشاريع السبعة
renderProjects(projects);

// تصفية المشاريع
document.querySelectorAll(".filter-btn").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(item => {
      item.setAttribute("aria-pressed", "false");
      item.classList.remove("active");
    });

    button.setAttribute("aria-pressed", "true");
    button.classList.add("active");

    const category = button.dataset.category;

    renderProjects(
      category === "all"
        ? projects
        : projects.filter(project => project.category === category)
    );
  });
});

// الوضع الداكن والفاتح
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;

  if (themeToggle) {
    themeToggle.textContent =
      theme === "dark"
        ? "الوضع الفاتح ☀️"
        : "الوضع الداكن 🌙";
  }
}

let savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

themeToggle?.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "dark"
      ? "light"
      : "dark";

  applyTheme(nextTheme);
  localStorage.setItem("theme", nextTheme);
});

// ظهور الأقسام عند التمرير
const sections = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  sections.forEach(section => observer.observe(section));
} else {
  sections.forEach(section => section.classList.add("visible"));
}

// السنة الحالية
const year = document.getElementById("year");

if (year) {
  year.textContent = new Date().getFullYear();
}

// رسالة الترحيب
const greeting = document.getElementById("greeting-text");

if (greeting) {
  greeting.textContent =
    new Date().getHours() < 12
      ? "صباح الخير، أهلاً بك في ملفي المهني"
      : "مساء الخير، أهلاً بك في ملفي المهني";
}

// نسخ البريد الإلكتروني
const copyButton = document.getElementById("copy-email-btn");
const feedback = document.getElementById("copy-feedback");

copyButton?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyButton.dataset.email);
    feedback.textContent = "تم نسخ البريد الإلكتروني بنجاح ✓";
  } catch (error) {
    feedback.textContent =
      "تعذر النسخ؛ البريد هو TaleenA2020@hotmail.com";
  }
});
