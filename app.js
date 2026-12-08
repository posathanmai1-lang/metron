import { calculateProjection, scheduledPeriods } from './attendance.mjs';

const views = new Map(['today', 'planner', 'resume'].map((name) => [
  name, document.querySelector('#' + name + '-view'),
]));
const tabs = document.querySelectorAll('.tabs a');
const selections = new Map();
const days = document.querySelector('#days');
const reset = document.querySelector('#reset');
const dayButtons = new Map();

function showView(focusHeading) {
  const name = location.hash.slice(1);
  const active = views.has(name) ? name : 'today';
  for (const [key, view] of views) view.hidden = key !== active;
  for (const tab of tabs) {
    if (tab.hash === '#' + active) tab.setAttribute('aria-current', 'page');
    else tab.removeAttribute('aria-current');
  }
  if (focusHeading) views.get(active).querySelector('h1').focus();
}

function updateProjection() {
  const { present, missed, percentage } = calculateProjection(selections);
  document.querySelector('#projected-percent').textContent = percentage.toFixed(1) + '%';
  document.querySelector('#projection-ring').style.setProperty('--progress', percentage + '%');
  document.querySelector('#present-count').textContent = present;
  document.querySelector('#missed-count').textContent = missed;
  reset.disabled = selections.size === 0;
  for (const [day, button] of dayButtons) {
    const status = selections.get(day);
    button.dataset.status = status ?? '';
    button.setAttribute('aria-pressed', String(Boolean(status)));
    button.setAttribute('aria-label', button.title + (status ? ' · Marked ' + status : ''));
    button.querySelector('small').textContent = status === 'present' ? 'Present' : status === 'leave' ? 'Leave' : '';
  }
}

for (const label of ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']) {
  const heading = document.createElement('span');
  heading.className = 'weekday';
  heading.textContent = label;
  days.append(heading);
}
const spacer = document.createElement('span');
spacer.setAttribute('aria-hidden', 'true');
days.append(spacer);

for (let day = 1; day <= 31; day++) {
  const periods = scheduledPeriods(day);
  const button = document.createElement('button');
  const indicator = document.createElement('small');
  button.type = 'button';
  button.className = 'day';
  const description = day < 9 ? 'Past date' : periods ? periods + ' scheduled periods' : 'No scheduled classes';
  button.title = 'December ' + day + ' · ' + description;
  button.textContent = day;
  button.append(indicator);
  button.disabled = periods === 0;
  if (periods) dayButtons.set(day, button);
  button.addEventListener('click', () => {
    const mode = document.querySelector('input[name="mode"]:checked').value;
    if (selections.get(day) === mode) selections.delete(day);
    else selections.set(day, mode);
    updateProjection();
  });
  days.append(button);
}

reset.addEventListener('click', () => {
  selections.clear();
  updateProjection();
  dayButtons.values().next().value?.focus();
});

const resume = document.querySelector('#resume-paper');
const templates = document.querySelectorAll('[data-template]');
for (const button of templates) {
  button.addEventListener('click', () => {
    for (const item of templates) item.setAttribute('aria-pressed', String(button === item));
    resume.className = 'resume-paper ' + button.dataset.template;
  });
}
document.querySelector('#print-resume').addEventListener('click', () => window.print());
window.addEventListener('hashchange', () => showView(true));
showView(false);
updateProjection();
