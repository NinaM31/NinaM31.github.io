async function loadData(filename) {
  const response = await fetch(`./data/${filename}`);

  if (!response.ok) {
    throw new Error(`Failed to load ${filename}: ${response.status}`);
  }

  return response.json();
}

// Solid trophy icon
const trophyIcon = '<i class="bi bi-trophy-fill competition-trophy" aria-hidden="true"></i>';

// Research
async function renderResearch() {
  const papers = await loadData("research.json");

  document.getElementById("research-list").innerHTML = papers.map(paper => `
    <article class="paper">
      <div class="artbox ${paper.art}" aria-hidden="true">
        ${paper.artText ? `<span lang="ar" dir="rtl">${paper.artText}</span>` : ""}
      </div>
      <div>
        <div class="eyebrow">${paper.status} · ${paper.venue}</div>
        <h3>${paper.title}</h3>
        <p>${paper.description}</p>
        ${paper.links.length ? `<div class="links" role="group" aria-label="${paper.title}">
          ${paper.links.map(link => `<a href="${link.url}">${link.label}</a>`).join("")}
        </div>` : ""}
      </div>
    </article>
  `).join("");
}

// Research competitions
async function renderCompetitions() {
  const competitions = await loadData("competitions.json");
//   competitions.sort((a, b) => b.date.localeCompare(a.date));

  document.getElementById("competitions-list").innerHTML = competitions.map(item => `
    <article class="task">
      <div class="eyebrow">
        ${new Date(`${item.date}T12:00:00`).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric"
        })} · ${item.meta}
      </div>
      <h3>
        ${trophyIcon}
        ${item.title}
      </h3>
      <p>${item.description}</p>
      <div class="links" role="group" aria-label="${item.title}">
        ${item.links.map(link => `<a href="${link.url}">${link.label}</a>`).join("")}
      </div>
    </article>
  `).join("");
}

// Selected projects
async function renderProjects() {
  const projects = await loadData("projects.json");

  document.getElementById("projects-list").innerHTML = projects.map(project => `
    <article class="project">
      <img class="project-art" src="./art/${project.art}" alt="" loading="lazy">
      <div class="eyebrow">${project.date}</div>
      <h3><a href="${project.url}">${project.title}</a></h3>
      <p>${project.description}</p>
      ${project.links.length ? `<div class="links" role="group" aria-label="${project.title}">
        ${project.links.map(link => `<a href="${link.url}">${link.label}</a>`).join("")}
      </div>` : ""}
    </article>
  `).join("");
}

// Profile
async function renderProfile() {
  const profile = await loadData("profile.json");

  document.getElementById("profile").innerHTML = `
    <h1>${profile.name}</h1>
    <div class="arabic" dir="rtl" lang="ar">${profile.arabicName}</div>
    ${profile.bio.map(text => `<p>${text}</p>`).join("")}
    <div class="links">
      ${profile.links.map(link => `<a href="${link.url}">
        ${link.icon === "kaggle"
          ? `<span class="icon kaggle-icon" aria-hidden="true">K</span>`
          : `<i data-lucide="${link.icon}" class="icon" aria-hidden="true"></i>`
        }
        ${link.label}</a>`).join("")}
    </div>
  `;
}

// Open source contributions
async function renderOpenSource() {
  const contributions = await loadData("open-source.json");
  contributions.sort((a, b) => b.date.localeCompare(a.date));

  document.getElementById("open-source-list").innerHTML = contributions.map(item => `
    <article class="merge">
      <i data-lucide="git-merge" class="icon" aria-hidden="true"></i>
      <div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <div class="links" role="group" aria-label="${item.title}">
          ${item.links.map(link => `<a href="${link.url}">${link.label}</a>`).join("")}
        </div>
      </div>
      <time datetime="${item.date}">
        ${new Date(`${item.date}-01T12:00:00`).toLocaleDateString("en-US", {
          month: "short",
          year: "numeric"
        })}
      </time>
    </article>
  `).join("");
}

// Writing
async function renderWriting() {
  const articles = await loadData("writing.json");
  articles.sort((a, b) => b.date.localeCompare(a.date));

  document.getElementById("writing-list").innerHTML = articles.map(item => `
    <article class="essay">
      <div>
        <h3><a href="${item.url}">${item.title}</a></h3>
        <p>${item.description}</p>
      </div>
      <time datetime="${item.date}">
        ${new Date(`${item.date}-01T12:00:00`).toLocaleDateString("en-US", {
          month: "short",
          year: "numeric"
        })}
      </time>
    </article>
  `).join("");
}

// Academic service
async function renderService() {
  const service = await loadData("service.json");
  service.sort((a, b) => b.date.localeCompare(a.date));

  document.getElementById("service-list").innerHTML = service.map(item => `
    <article class="merge">
      <i data-lucide="book-open-check" class="icon" aria-hidden="true"></i>
      <div>
        <h3>${item.role} — ${item.event}</h3>
        <p>${item.description}</p>
        ${item.links.length ? `<div class="links" role="group" aria-label="${item.event}">
          ${item.links.map(link => `<a href="${link.url}">${link.label}</a>`).join("")}
        </div>` : ""}
      </div>
      <time datetime="${item.date}">
        ${item.dateLabel || item.date.slice(0, 4)}
      </time>
    </article>
  `).join("");
}

// Initialize portfolio
async function initPortfolio() {
  if (document.documentElement.dataset.contentRendered === "static") {
    if (typeof lucide !== "undefined") lucide.createIcons();
    return;
  }
  const sections = [
    ["Research", renderResearch],
    ["Competitions", renderCompetitions],
    ["Projects", renderProjects],
    ["Profile", renderProfile],
    ["Open source", renderOpenSource],
    ["Academic service", renderService]
  ];

  const results = await Promise.allSettled(
    sections.map(([, render]) => render())
  );

  results.forEach((result, index) => {
    if (result.status === "rejected") {
      console.error(`${sections[index][0]} failed:`, result.reason);
    }
  });

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
}

initPortfolio();