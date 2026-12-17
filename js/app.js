/* =============================================
   NEW TAB DASHBOARD — app.js
   ============================================= */

'use strict';

/* ─────────────────────────────────────────────
   0. THEME
───────────────────────────────────────────── */
const THEME_KEY = 'dashboard_theme';

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const btn = document.getElementById('theme-toggle');
  btn.textContent = theme === 'dark' ? '☀️' : '🌙';
  btn.title = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
}

function initTheme() {
  const saved      = localStorage.getItem(THEME_KEY);
  const preferDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (preferDark ? 'dark' : 'light'));
}

document.getElementById('theme-toggle').addEventListener('click', () => {
  const current = document.documentElement.getAttribute('data-theme') || 'dark';
  const next    = current === 'dark' ? 'light' : 'dark';
  applyTheme(next);
  localStorage.setItem(THEME_KEY, next);
});

initTheme();


/* ─────────────────────────────────────────────
   UTILITIES
───────────────────────────────────────────── */
function showToast(message) {
  const container = document.getElementById('toast-container');
  const toast     = document.createElement('div');
  toast.className   = 'toast';
  toast.textContent = '⚠️ ' + message;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function shakeInput(el) {
  el.classList.remove('input-error');
  void el.offsetWidth; // force reflow
  el.classList.add('input-error');
  el.addEventListener('animationend', () => el.classList.remove('input-error'), { once: true });
}


/* ─────────────────────────────────────────────
   1. CLOCK & GREETING
───────────────────────────────────────────── */
function updateClock() {
  const now = new Date();
  const h   = String(now.getHours()).padStart(2, '0');
  const m   = String(now.getMinutes()).padStart(2, '0');
  const s   = String(now.getSeconds()).padStart(2, '0');
  document.getElementById('time').textContent = `${h}:${m}:${s}`;

  const DAYS   = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const MONTHS = ['January','February','March','April','May','June',
                  'July','August','September','October','November','December'];
  document.getElementById('date').textContent =
    `${DAYS[now.getDay()]}, ${now.getDate()} ${MONTHS[now.getMonth()]} ${now.getFullYear()}`;

  const hour = now.getHours();
  let greet;
  if      (hour >= 5  && hour < 12) greet = 'Good Morning ☀️';
  else if (hour >= 12 && hour < 17) greet = 'Good Afternoon 🌤️';
  else if (hour >= 17 && hour < 21) greet = 'Good Evening 🌆';
  else                              greet = 'Good Night 🌙';
  document.getElementById('greeting').textContent = greet;
}

setInterval(updateClock, 1000);
updateClock();


/* ─────────────────────────────────────────────
   2. FOCUS TIMER
───────────────────────────────────────────── */
const TOTAL_SECONDS  = 25 * 60;
let   timerRemaining = TOTAL_SECONDS;
let   timerInterval  = null;
let   timerRunning   = false;

const elDisplay  = document.getElementById('timer-display');
const elLabel    = document.getElementById('timer-label');
const elBtnStart = document.getElementById('btn-start');
const elBtnStop  = document.getElementById('btn-stop');
const elBtnReset = document.getElementById('btn-reset');

function renderTimer() {
  const mins = String(Math.floor(timerRemaining / 60)).padStart(2, '0');
  const secs = String(timerRemaining % 60).padStart(2, '0');
  elDisplay.textContent = `${mins}:${secs}`;
}

function startTimer() {
  if (timerRunning || timerRemaining === 0) return;
  timerRunning        = true;
  elLabel.textContent = 'FOCUS';
  elBtnStart.disabled = true;
  elBtnStop.disabled  = false;

  timerInterval = setInterval(() => {
    timerRemaining--;
    renderTimer();
    if (timerRemaining === 0) {
      clearInterval(timerInterval);
      timerInterval       = null;
      timerRunning        = false;
      elLabel.textContent = 'DONE 🎉';
      elBtnStart.disabled = false;
      elBtnStop.disabled  = true;
    }
  }, 1000);
}

function stopTimer() {
  if (!timerRunning) return;
  clearInterval(timerInterval);
  timerInterval       = null;
  timerRunning        = false;
  elLabel.textContent = 'PAUSED';
  elBtnStart.disabled = false;
  elBtnStop.disabled  = true;
}

function resetTimer() {
  clearInterval(timerInterval);
  timerInterval       = null;
  timerRunning        = false;
  timerRemaining      = TOTAL_SECONDS;
  elLabel.textContent = 'READY';
  elBtnStart.disabled = false;
  elBtnStop.disabled  = true;
  renderTimer();
}

elBtnStart.addEventListener('click', startTimer);
elBtnStop.addEventListener('click',  stopTimer);
elBtnReset.addEventListener('click', resetTimer);
renderTimer();


/* ─────────────────────────────────────────────
   3. TO-DO LIST
───────────────────────────────────────────── */
const TODO_KEY = 'dashboard_todos';
let   todoSort = null; // null | 'az' | 'za' | 'donelast'

function loadTodos() {
  try { return JSON.parse(localStorage.getItem(TODO_KEY)) || []; }
  catch { return []; }
}

function saveTodos(todos) {
  localStorage.setItem(TODO_KEY, JSON.stringify(todos));
}

function getSortedTodos(todos) {
  const copy = todos.map((t, i) => ({ ...t, _orig: i }));
  if      (todoSort === 'az')       copy.sort((a, b) => a.text.localeCompare(b.text, undefined, { sensitivity: 'base' }));
  else if (todoSort === 'za')       copy.sort((a, b) => b.text.localeCompare(a.text, undefined, { sensitivity: 'base' }));
  else if (todoSort === 'donelast') copy.sort((a, b) => Number(a.done) - Number(b.done));
  return copy;
}

function updateTodoSortButtons() {
  document.querySelectorAll('#todo-section .btn-sort').forEach(btn => btn.classList.remove('active'));
  const map = { az: 'todo-sort-az', za: 'todo-sort-za', donelast: 'todo-sort-donelast' };
  if (todoSort && map[todoSort]) document.getElementById(map[todoSort]).classList.add('active');
}

function renderTodos() {
  const todos  = loadTodos();
  const list   = document.getElementById('todo-list');
  list.innerHTML = '';

  if (todos.length === 0) {
    list.innerHTML = '<li class="list-empty">No tasks yet. Add one above!</li>';
    return;
  }

  getSortedTodos(todos).forEach((todo) => {
    const idx = todo._orig;
    const li  = document.createElement('li');
    li.className = 'todo-item' + (todo.done ? ' done' : '');

    // Checkbox
    const cb   = document.createElement('input');
    cb.type    = 'checkbox';
    cb.checked = todo.done;
    cb.addEventListener('change', () => {
      const t     = loadTodos();
      t[idx].done = !t[idx].done;
      saveTodos(t);
      renderTodos();
    });

    // Text
    const span         = document.createElement('span');
    span.className     = 'task-text';
    span.textContent   = todo.text;

    // Edit button
    const editBtn       = document.createElement('button');
    editBtn.className   = 'btn-icon';
    editBtn.title       = 'Edit';
    editBtn.textContent = '✏️';
    editBtn.addEventListener('click', () => startEditTodo(idx, li, span));

    // Delete button
    const delBtn        = document.createElement('button');
    delBtn.className    = 'btn-delete';
    delBtn.textContent  = 'Delete';
    delBtn.addEventListener('click', () => {
      const t = loadTodos();
      t.splice(idx, 1);
      saveTodos(t);
      renderTodos();
    });

    li.append(cb, span, editBtn, delBtn);
    list.appendChild(li);
  });
}

function startEditTodo(idx, li, span) {
  const input     = document.createElement('input');
  input.className = 'edit-input';
  input.value     = span.textContent;
  li.replaceChild(input, span);
  input.focus();
  input.select();

  function commit() {
    const val = input.value.trim();
    if (val) {
      const t         = loadTodos();
      const duplicate = t.some((item, i) => i !== idx && item.text.toLowerCase() === val.toLowerCase());
      if (duplicate) {
        showToast(`"${val}" already exists in your tasks`);
        shakeInput(input);
        return;
      }
      t[idx].text = val;
      saveTodos(t);
    }
    renderTodos();
  }

  input.addEventListener('blur', commit);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter')  { input.removeEventListener('blur', commit); commit(); }
    if (e.key === 'Escape') { input.removeEventListener('blur', commit); renderTodos(); }
  });
}

function addTodo() {
  const input = document.getElementById('todo-input');
  const text  = input.value.trim();
  if (!text) { shakeInput(input); return; }

  const t         = loadTodos();
  const duplicate = t.some(item => item.text.toLowerCase() === text.toLowerCase());
  if (duplicate) {
    showToast(`"${text}" already exists in your tasks`);
    shakeInput(input);
    return;
  }

  t.push({ text, done: false });
  saveTodos(t);
  input.value = '';
  renderTodos();
}

// Sort button listeners — Todo
['az', 'za', 'donelast'].forEach(key => {
  document.getElementById(`todo-sort-${key}`).addEventListener('click', () => {
    todoSort = todoSort === key ? null : key;
    updateTodoSortButtons();
    renderTodos();
  });
});

document.getElementById('todo-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') addTodo(); });
document.getElementById('btn-add-todo').addEventListener('click', addTodo);

renderTodos();


/* ─────────────────────────────────────────────
   4. QUICK LINKS
───────────────────────────────────────────── */
const LINKS_KEY = 'dashboard_links';
let   linkSort  = null; // null | 'az' | 'za'

function loadLinks() {
  try { return JSON.parse(localStorage.getItem(LINKS_KEY)) || []; }
  catch { return []; }
}

function saveLinks(links) {
  localStorage.setItem(LINKS_KEY, JSON.stringify(links));
}

function normalizeUrl(url) {
  return url.startsWith('http://') || url.startsWith('https://') ? url : 'https://' + url;
}

function getFavicon(url) {
  try {
    const origin = new URL(url).origin;
    return `https://www.google.com/s2/favicons?sz=16&domain=${origin}`;
  } catch { return null; }
}

function getSortedLinks(links) {
  const copy = links.map((l, i) => ({ ...l, _orig: i }));
  if      (linkSort === 'az') copy.sort((a, b) => a.name.localeCompare(b.name, undefined, { sensitivity: 'base' }));
  else if (linkSort === 'za') copy.sort((a, b) => b.name.localeCompare(a.name, undefined, { sensitivity: 'base' }));
  return copy;
}

function updateLinkSortButtons() {
  document.querySelectorAll('#links-section .btn-sort').forEach(btn => btn.classList.remove('active'));
  const map = { az: 'link-sort-az', za: 'link-sort-za' };
  if (linkSort && map[linkSort]) document.getElementById(map[linkSort]).classList.add('active');
}

function renderLinks() {
  const links = loadLinks();
  const grid  = document.getElementById('links-grid');
  grid.innerHTML = '';

  if (links.length === 0) {
    grid.innerHTML = '<p class="list-empty">No links yet. Add one above!</p>';
    return;
  }

  getSortedLinks(links).forEach((link) => {
    const idx  = link._orig;
    const chip = document.createElement('div');
    chip.className = 'link-chip';

    const a    = document.createElement('a');
    a.href     = link.url;
    a.target   = '_blank';
    a.rel      = 'noopener noreferrer';
    a.title    = link.url;

    const faviconUrl = getFavicon(link.url);
    if (faviconUrl) {
      const img     = document.createElement('img');
      img.src       = faviconUrl;
      img.className = 'favicon';
      img.alt       = '';
      img.onerror   = () => img.remove();
      a.appendChild(img);
    }

    const label       = document.createElement('span');
    label.textContent = link.name || link.url;
    a.appendChild(label);

    const delBtn       = document.createElement('button');
    delBtn.className   = 'btn-remove';
    delBtn.title       = 'Remove';
    delBtn.textContent = '✕';
    delBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const l = loadLinks();
      l.splice(idx, 1);
      saveLinks(l);
      renderLinks();
    });

    chip.append(a, delBtn);
    grid.appendChild(chip);
  });
}

function addLink() {
  const nameInput = document.getElementById('link-name');
  const urlInput  = document.getElementById('link-url');
  const url       = urlInput.value.trim();
  if (!url) { shakeInput(urlInput); return; }

  const normalized = normalizeUrl(url);
  const l          = loadLinks();
  const duplicate  = l.some(item => item.url.toLowerCase() === normalized.toLowerCase());
  if (duplicate) {
    showToast(`"${normalized}" is already in your Quick Links`);
    shakeInput(urlInput);
    return;
  }

  l.push({ name: nameInput.value.trim() || url, url: normalized });
  saveLinks(l);
  nameInput.value = '';
  urlInput.value  = '';
  renderLinks();
}

// Sort button listeners — Links
['az', 'za'].forEach(key => {
  document.getElementById(`link-sort-${key}`).addEventListener('click', () => {
    linkSort = linkSort === key ? null : key;
    updateLinkSortButtons();
    renderLinks();
  });
});

document.getElementById('btn-add-link').addEventListener('click', addLink);
document.getElementById('link-url').addEventListener('keydown', (e) => { if (e.key === 'Enter') addLink(); });

renderLinks();
