const bounties = [
  {
    title: "Solana quest card UI",
    skill: "frontend",
    payout: 250,
    effort: 2,
    days: 2,
    summary: "Build a clean bounty card component with filters, tags, and responsive layout.",
  },
  {
    title: "Bounty CSV cleaner",
    skill: "script",
    payout: 180,
    effort: 1,
    days: 1,
    summary: "Parse task exports, remove duplicates, and generate a ready-to-review report.",
  },
  {
    title: "Creator analytics panel",
    skill: "data",
    payout: 400,
    effort: 3,
    days: 4,
    summary: "Turn raw signups and submissions into a compact dashboard with useful trends.",
  },
  {
    title: "Rust log parser",
    skill: "rust",
    payout: 600,
    effort: 4,
    days: 5,
    summary: "Extract structured data from runtime logs and expose a simple CLI summary.",
  },
  {
    title: "Frontend QA checklist",
    skill: "frontend",
    payout: 120,
    effort: 1,
    days: 1,
    summary: "Create a reusable review checklist for bounty submissions and UI changes.",
  },
  {
    title: "Task triage automation",
    skill: "script",
    payout: 320,
    effort: 2,
    days: 2,
    summary: "Sort tasks by scope, effort, and fit so contributors can move faster.",
  },
];

const state = {
  search: "",
  skill: "all",
  effort: 3,
};

const els = {
  cards: document.getElementById("cards"),
  search: document.getElementById("search"),
  skill: document.getElementById("skill"),
  effort: document.getElementById("effort"),
  effortValue: document.getElementById("effortValue"),
  bountyCount: document.getElementById("bountyCount"),
  avgPayout: document.getElementById("avgPayout"),
  bestFit: document.getElementById("bestFit"),
};

function fitScore(item) {
  const skillBonus =
    state.skill === "all" || item.skill === state.skill ? 2 : 0;
  const effortBonus = item.effort <= state.effort ? 2 : 0;
  const searchText = `${item.title} ${item.summary} ${item.skill}`.toLowerCase();
  const searchBonus = state.search && searchText.includes(state.search) ? 1 : 0;
  return skillBonus + effortBonus + searchBonus;
}

function money(value) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

function render() {
  const filtered = bounties
    .map((item) => ({ ...item, score: fitScore(item) }))
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.payout - a.payout);

  els.cards.innerHTML = filtered
    .map(
      (item) => `
      <article class="card">
        <div class="card-top">
          <div>
            <h3>${item.title}</h3>
            <p>${item.summary}</p>
          </div>
          <div class="score">+${item.score}</div>
        </div>
        <div class="meta">
          <span class="tag good">${item.skill}</span>
          <span class="tag blue">${money(item.payout)}</span>
          <span class="tag warn">${item.days} day deadline</span>
          <span class="tag">effort ${item.effort}/5</span>
        </div>
      </article>
    `,
    )
    .join("");

  const avg = filtered.length
    ? Math.round(filtered.reduce((sum, item) => sum + item.payout, 0) / filtered.length)
    : 0;

  els.bountyCount.textContent = filtered.length;
  els.avgPayout.textContent = money(avg);
  els.bestFit.textContent = filtered.filter((item) => item.score >= 4).length;
}

function sync() {
  state.search = els.search.value.trim().toLowerCase();
  state.skill = els.skill.value;
  state.effort = Number(els.effort.value);
  els.effortValue.textContent = state.effort;
  render();
}

els.search.addEventListener("input", sync);
els.skill.addEventListener("change", sync);
els.effort.addEventListener("input", sync);

render();
