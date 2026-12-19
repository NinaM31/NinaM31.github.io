async function renderKaggle() {
  const response = await fetch("./data/kaggle.json");
  if (!response.ok) throw new Error("Could not load Kaggle data");

  const data = await response.json();
  const format = number => number.toLocaleString("en-US");

  document.getElementById("kaggle-summary").innerHTML = `
    <p class="byline">
      <strong>${data.rank}</strong>
      · ${data.notebookCount} notebooks
      · ${data.datasetCount} datasets
      · ${data.modelCount} model
    </p>

    <div class="stats">
      <div>
        <strong>
          <i data-lucide="git-fork" class="stat-icon" aria-hidden="true"></i>
          ${format(data.forks)}
        </strong>
        Forks
      </div>

      <div>
        <strong>
          <i data-lucide="thumbs-up" class="stat-icon" aria-hidden="true"></i>
          ${format(data.upvotes)}
        </strong>
        Upvotes
      </div>

      <div>
        <strong>
          <i class="silver"></i>
          ${data.silver}
        </strong>
        Silver medals
      </div>

      <div>
        <strong>
          <i class="bronze"></i>
          ${data.bronze}
        </strong>
        Bronze medals
      </div>
    </div>
  `;

  const maxVotes = Math.max(...data.notebooks.map(item => item.votes));

  document.getElementById("notebooks").innerHTML = data.notebooks
    .sort((a, b) => b.votes - a.votes)
    .map(item => `
      <li data-topic="${item.category}">
        <a href="https://www.kaggle.com/code/ninamaamary/${item.slug}">
          ${item.title}
        </a>
        <progress aria-hidden="true" value="${item.votes}" max="${maxVotes}"></progress>
        <span class="votes">${item.votes}</span>
      </li>
    `).join("");

  document.getElementById("kaggle-updated").textContent =
    `Kaggle profile statistics from ${data.updated}.`;

  if (window.lucide) {
    lucide.createIcons();
  }
}

function setupNotebookFilters() {
  const list = document.getElementById("notebooks");
  const filters = document.getElementById("filters");
  const more = document.getElementById("show-all");
  const count = document.getElementById("count");

  const previewSize = 5;
  let category = "All";
  let expanded = false;

  function render() {
    const showAllTopics = category === "All";
    let shown = 0;

    for (const item of list.children) {
      const visible = showAllTopics
        ? expanded || shown < previewSize
        : item.dataset.topic === category;

      item.hidden = !visible;

      if (visible) {
        shown++;
      }
    }

    for (const button of filters.querySelectorAll("button")) {
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.category === category)
      );
    }

    const total = list.childElementCount;

    count.textContent = `${shown} of ${total} notebooks`;

    more.hidden = !showAllTopics || total <= previewSize;
    more.textContent = expanded
      ? "Show fewer notebooks"
      : `View all ${total} notebooks`;

    more.setAttribute("aria-expanded", String(expanded));
  }

  filters.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");

    if (!button || !filters.contains(button)) {
      return;
    }

    category = button.dataset.category;
    expanded = false;

    render();
  });

  more.addEventListener("click", () => {
    expanded = !expanded;
    render();

    if (!expanded) {
      filters.scrollIntoView({ block: "start" });
    }
  });

  render();

  filters.hidden = false;
  more.parentElement.hidden = false;
}

async function initKaggle() {
  try {
    if (document.documentElement.dataset.contentRendered !== "static") {
      await renderKaggle();
    }
    setupNotebookFilters();
  } catch (error) {
    console.error("Kaggle section failed:", error);
  }
}

initKaggle();