/* panel-common.js — shared utilities */

// ── Auth guard ────────────────────────────────────────────────────────────
(async () => {
  const r = await fetch('/api/me');
  const d = await r.json();
  if (!d.loggedIn) location.href = '/login.html';
})();

// ── Logout ────────────────────────────────────────────────────────────────
async function doLogout() {
  await fetch('/api/logout', { method: 'POST' });
  location.href = '/login.html';
}

// ── Toast ─────────────────────────────────────────────────────────────────
function toast(title, msg, type = 'inf') {
  const icons = { ok: '✅', err: '❌', inf: 'ℹ️' };
  const wrap = document.getElementById('toastWrap');
  const el = document.createElement('div');
  el.className = `toast ${type}`;
  el.innerHTML = `
    <span class="toast-ico">${icons[type]}</span>
    <div class="toast-body">
      <div class="toast-title">${title}</div>
      ${msg ? `<div class="toast-msg">${msg}</div>` : ''}
    </div>`;
  wrap.appendChild(el);
  setTimeout(() => {
    el.classList.add('removing');
    setTimeout(() => el.remove(), 300);
  }, 3800);
}

// ── Modal helpers ─────────────────────────────────────────────────────────
function openModal(id)  { document.getElementById(id).classList.add('open'); }
function closeModal(id) { document.getElementById(id).classList.remove('open'); }

// ── Durasi options (reused in forms) ─────────────────────────────────────
const DURASI_OPTIONS = [
  { val: '1 hari',   lbl: '1 Hari' },
  { val: '1 minggu', lbl: '1 Minggu' },
  { val: '1 bulan',  lbl: '1 Bulan' },
  { val: '1 tahun',  lbl: '1 Tahun' },
  { val: 'permanen', lbl: 'Permanen' },
];

function durasiOptions(selected = '') {
  return DURASI_OPTIONS.map(o =>
    `<option value="${o.val}" ${o.val === selected ? 'selected' : ''}>${o.lbl}</option>`
  ).join('');
}

// ── Time helpers ──────────────────────────────────────────────────────────
function timeSince(iso) {
  if (!iso) return '-';
  const s = Math.floor((Date.now() - new Date(iso)) / 1000);
  if (s < 60)  return 'Baru saja';
  const m = Math.floor(s / 60);
  if (m < 60)  return `${m} mnt lalu`;
  const h = Math.floor(m / 60);
  if (h < 24)  return `${h} jam lalu`;
  return `${Math.floor(h / 24)} hari lalu`;
}

function escHtml(s) {
  if (!s) return '';
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// ── Set loading on button ─────────────────────────────────────────────────
function setBusy(btn, busy) {
  btn.disabled = busy;
  btn.style.opacity = busy ? '.6' : '1';
}
