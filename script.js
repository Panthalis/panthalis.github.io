// Employer filter: dims every line and entry that was not used at the chosen employer.
const buttons = [...document.querySelectorAll('[data-pick]')];
const entries = [...document.querySelectorAll('[data-e]')];
const status = document.getElementById('say');

function applyFilter(employer) {
  document.body.dataset.f = employer;

  for (const button of buttons) {
    button.setAttribute('aria-pressed', String(button.dataset.pick === employer));
  }

  let count = 0;
  for (const entry of entries) {
    const matches = !employer || entry.dataset.e.split(' ').includes(employer);
    entry.classList.toggle('off', !matches);
    // data-x marks a product that is already counted in another category
    if (matches && !entry.dataset.x) count += 1;
  }

  const chosen = buttons.find((button) => button.dataset.pick === employer);
  status.textContent = employer ? `${count} linked to ${chosen.dataset.n}` : status.dataset.all;
}

for (const button of buttons) {
  button.addEventListener('click', () => {
    const { pick } = button.dataset;
    // Selecting the active employer again clears the filter
    applyFilter(document.body.dataset.f === pick ? '' : pick);
  });
}
