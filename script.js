/* ===== Mobile menu ===== */
const nav = document.getElementById('nav');
const menu = document.getElementById('menu');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', open);
}
menu.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

/* ===== Semester marks (from your resume) =====
   Change a number here and the bar updates by itself. */
const semesters = [
  { label: 'Sem 1', sgpa: 8.00 },
  { label: 'Sem 2', sgpa: 7.63 },
  { label: 'Sem 3', sgpa: 7.63 },
  { label: 'Sem 4', sgpa: 9.18 },
  { label: 'Sem 5', sgpa: 9.36 }
];

const chart = document.getElementById('chart');
semesters.forEach(s => {
  chart.innerHTML += `
    <div class="row">
      <span>${s.label}</span>
      <div class="bar"><div style="width:${s.sgpa * 10}%"></div></div>
      <span>${s.sgpa.toFixed(2)}</span>
    </div>`;
});

/* ===== Contact form (opens the visitor's email app) ===== */
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.target);
  const subject = encodeURIComponent('Message from ' + data.get('name'));
  const body = encodeURIComponent(data.get('message'));
  location.href = `mailto:yashisahu123098@gmail.com?subject=${subject}&body=${body}`;
});

/* ===== Footer year ===== */
document.getElementById('year').textContent = new Date().getFullYear();