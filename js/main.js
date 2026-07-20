const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => nav.classList.remove('open'));
  });
}

async function loadProjects() {
  const container = document.getElementById('projectsGrid');
  if (!container) return;

  try {
    const response = await fetch('projects.json');
    const projects = await response.json();

    container.innerHTML = projects.map((project) => `
      <article class="project-card">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <ul class="tag-list">
          ${project.tags.map((tag) => `<li>${tag}</li>`).join('')}
        </ul>
        <p><a href="${project.link}">View approach →</a></p>
      </article>
    `).join('');
  } catch (error) {
    container.innerHTML = '<p class="muted">Project details are loading. Please refresh the page.</p>';
  }
}

loadProjects();

const year = document.getElementById('year');
if (year) {
  year.textContent = new Date().getFullYear();
}
