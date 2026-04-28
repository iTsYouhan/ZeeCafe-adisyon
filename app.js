import { initCloudSync, pushCloudSnapshot } from './firebase-service.js';

const appRoot = document.getElementById('app');

const STORAGE_KEY = 'zee-cafe-adisyon-main-v1';
const DAY_ARCHIVE_KEY = 'zee-cafe-adisyon-archive-v1';
const USERS_KEY = 'zee-cafe-users-v1';
const STORAGE_BACKUP_KEY = `${STORAGE_KEY}-backup`;
const DAY_ARCHIVE_BACKUP_KEY = `${DAY_ARCHIVE_KEY}-backup`;
const USERS_BACKUP_KEY = `${USERS_KEY}-backup`;
const CRASH_BACKUP_KEY = 'zee-cafe-crash-backup-v1';

const baseUsers = [
  { name: 'Nazanin', username: 'nazanin', password: '345678', role: 'admin' },
  { name: 'Youhan', username: 'youhan', password: '1234567890', role: 'personel' },
];

const MENU_CATEGORY_ORDER = ['Waffle', 'Sıcak İçecekler', 'Soğuk Kahveler', 'Diğer İçecekler', 'Meyve Suyu', 'Karışık', 'Milkshake', 'Dondurma', 'Kampanyalar'];

const menuCatalog = [
  { id: 'kamp-waffle-cay', name: 'Waffle + Çay', price: 300, category: 'Kampanyalar', tag: 'kampanya' },
  { id: 'kamp-waffle-turk', name: 'Waffle + Türk Kahvesi', price: 380, category: 'Kampanyalar', tag: 'kampanya' },
  { id: 'kamp-waffle-americano', name: 'Waffle + Americano', price: 380, category: 'Kampanyalar', tag: 'kampanya' },
  { id: 'kamp-waffle-espresso', name: 'Waffle + Espresso', price: 380, category: 'Kampanyalar', tag: 'kampanya' },
  { id: 'kamp-waffle-latte', name: 'Waffle + Latte', price: 400, category: 'Kampanyalar', tag: 'kampanya' },
  { id: 'kamp-waffle-cappuccino', name: 'Waffle + Cappuccino', price: 400, category: 'Kampanyalar', tag: 'kampanya' },
  { id: 'kamp-waffle-mocha', name: 'Waffle + Mocha', price: 420, category: 'Kampanyalar', tag: 'kampanya' },
  { id: 'kamp-waffle-moka-karamel', name: 'Waffle + Moka Karamel', price: 420, category: 'Kampanyalar', tag: 'kampanya' },
  { id: 'kamp-waffle-karamel-latte', name: 'Waffle + Karamel Latte', price: 420, category: 'Kampanyalar', tag: 'kampanya' },

  { id: 'sicak-latte', name: 'Latte', price: 130, category: 'Sıcak İçecekler' },
  { id: 'sicak-espresso', name: 'Espresso', price: 120, category: 'Sıcak İçecekler' },
  { id: 'sicak-cappuccino', name: 'Cappuccino', price: 130, category: 'Sıcak İçecekler' },
  { id: 'sicak-nescafe', name: 'Nescafe', price: 120, category: 'Sıcak İçecekler' },
  { id: 'sicak-americano', name: 'Americano', price: 120, category: 'Sıcak İçecekler' },
  { id: 'sicak-mocha', name: 'Mocha', price: 150, category: 'Sıcak İçecekler' },
  { id: 'sicak-moka-karamel', name: 'Moka Karamel', price: 150, category: 'Sıcak İçecekler' },
  { id: 'sicak-karamel-latte', name: 'Karamel Latte', price: 150, category: 'Sıcak İçecekler' },
  { id: 'sicak-cikolata', name: 'Sıcak Çikolata', price: 150, category: 'Sıcak İçecekler' },
  { id: 'sicak-cay', name: 'Çay', price: 40, category: 'Sıcak İçecekler', quick: true },
  { id: 'sicak-buyuk-cay', name: 'Büyük Çay', price: 60, category: 'Sıcak İçecekler' },
  { id: 'sicak-turk-tek', name: 'Türk Kahvesi (Tek)', price: 100, category: 'Sıcak İçecekler' },
  { id: 'sicak-turk-double', name: 'Türk Kahvesi (Double)', price: 150, category: 'Sıcak İçecekler' },

  { id: 'soguk-ice-latte', name: 'Ice Latte', price: 130, category: 'Soğuk Kahveler' },
  { id: 'soguk-ice-coffee', name: 'Ice Coffee', price: 120, category: 'Soğuk Kahveler' },
  { id: 'soguk-ice-americano', name: 'Ice Americano', price: 120, category: 'Soğuk Kahveler' },
  { id: 'soguk-ice-mocha', name: 'Ice Mocha', price: 150, category: 'Soğuk Kahveler' },
  { id: 'soguk-ice-mocha-karamel', name: 'Ice Mocha Karamel', price: 150, category: 'Soğuk Kahveler' },
  { id: 'soguk-ice-karamel-latte', name: 'Ice Karamel Latte', price: 150, category: 'Soğuk Kahveler' },

  { id: 'diger-limonata', name: 'Limonata', price: 120, category: 'Diğer İçecekler' },
  { id: 'diger-churchill', name: 'Churchill', price: 120, category: 'Diğer İçecekler' },
  { id: 'diger-soda', name: 'Soda', price: 100, category: 'Diğer İçecekler' },
  { id: 'diger-su', name: 'Su', price: 20, category: 'Diğer İçecekler' },
  { id: 'diger-coke', name: 'Coca Cola', price: 100, category: 'Diğer İçecekler' },

  { id: 'meyve-portakal', name: 'Portakal', price: 150, category: 'Meyve Suyu' },
  { id: 'meyve-cilek', name: 'Çilek', price: 180, category: 'Meyve Suyu' },
  { id: 'meyve-ananas', name: 'Ananas', price: 180, category: 'Meyve Suyu' },
  { id: 'meyve-mango', name: 'Mango', price: 180, category: 'Meyve Suyu' },
  { id: 'meyve-karpuz', name: 'Karpuz', price: 180, category: 'Meyve Suyu' },
  { id: 'meyve-nar', name: 'Nar', price: 300, category: 'Meyve Suyu' },

  { id: 'karisik-turkish-atom', name: 'Turkish ATOM', price: 220, category: 'Karışık' },
  { id: 'karisik-golden-atom', name: 'Golden ATOM', price: 220, category: 'Karışık' },
  { id: 'karisik-king-atom', name: 'King ATOM', price: 220, category: 'Karışık' },
  { id: 'karisik-high-protein', name: 'High Protein', price: 300, category: 'Karışık' },
  { id: 'karisik-muzlu-sut', name: 'Muzlu Süt', price: 200, category: 'Karışık' },
  { id: 'karisik-ozel-muzlu-sut', name: 'Özel Muzlu Süt', price: 280, category: 'Karışık' },
  { id: 'karisik-ananas-cilek', name: 'Ananas + Çilek', price: 180, category: 'Karışık' },
  { id: 'karisik-mango-cilek', name: 'Mango + Çilek', price: 180, category: 'Karışık' },
  { id: 'karisik-karpuz-cilek', name: 'Karpuz + Çilek', price: 200, category: 'Karışık' },
  { id: 'karisik-nar-portakal', name: 'Nar + Portakal', price: 250, category: 'Karışık' },
  { id: 'karisik-venom', name: 'Venom', price: 200, category: 'Karışık' },
  { id: 'karisik-papil', name: 'Papil', price: 200, category: 'Karışık' },
  { id: 'karisik-grand-drink', name: 'Grand Drink', price: 200, category: 'Karışık' },
  { id: 'karisik-ozel-karisik', name: 'Özel Karışık', price: 250, category: 'Karışık' },

  { id: 'milk-ozel-macun', name: 'Özel Macun', price: 450, category: 'Milkshake' },
  { id: 'milk-avokado-macun', name: 'Avokado Macun', price: 450, category: 'Milkshake' },
  { id: 'milk-fistik-ezmesi', name: 'Fıstık Ezmesi', price: 250, category: 'Milkshake' },
  { id: 'milk-nutella', name: 'Nutella', price: 200, category: 'Milkshake' },
  { id: 'milk-cikolata', name: 'Çikolata', price: 200, category: 'Milkshake' },
  { id: 'milk-cilek', name: 'Çilek', price: 200, category: 'Milkshake' },
  { id: 'milk-antep-fistikli', name: 'Antep Fıstıklı', price: 200, category: 'Milkshake' },

  { id: 'waffle-meyveli', name: 'Meyveli Waffle', price: 300, category: 'Waffle' },
  { id: 'waffle-dondurmali', name: 'Dondurmalı Waffle', price: 450, category: 'Waffle' },
  { id: 'waffle-kova', name: 'Kova Waffle', price: 200, category: 'Waffle', quick: true },
  { id: 'waffle-patates', name: 'Patates Kızartması', price: 150, category: 'Waffle' },

  { id: 'dondurma-scoop', name: 'Dondurma (1 Scoop)', price: 70, category: 'Dondurma' },
];

const defaultTables = Array.from({ length: 9 }, (_, i) => ({ id: `masa-${i+1}`, name: `Masa ${i+1}` }))
  .concat([
    { id: 'masa-giris', name: 'Giriş Masa' },
    { id: 'disari-1', name: 'Dışarı 1' },
    { id: 'disari-2', name: 'Dışarı 2' },
  ])
  .map(t => ({
    ...t,
    orderType: 'masa',
    status: 'empty',
    label: 'Boş',
    items: [],
    splits: [],
    total: 0,
    kitchenPending: false,
    notifiedDelayed: false,
    updatedAt: null,
    paidAt: null,
    discountTotal: 0,
    paymentDone: false,
    paymentSettledAt: null,
    paymentRecordId: null,
  }));


const defaultPackages = Array.from({ length: 3 }, (_, i) => ({ id: `paket-${i+1}`, name: `Paket ${i+1}` }))
  .map(p => ({
    ...p,
    status: 'empty',
    label: 'Boş',
    items: [],
    splits: [],
    total: 0,
    kitchenPending: false,
    notifiedDelayed: false,
    updatedAt: null,
    paidAt: null,
    discountTotal: 0,
    orderType: 'paket',
    paymentDone: false,
    paymentSettledAt: null,
    paymentRecordId: null,
  }));

let state = loadState();
ensureBusinessDayMeta();
let users = loadUsers();
let archiveDays = loadArchive();
let session = null;
let orderDraft = { tableId: null, items: [] };
let ui = {
  orderDrawerOpen: false,
  orderDrawerMode: 'review',
  historyDrawerOpen: false,
  paymentModalOpen: false,
  splitModalOpen: false,
  splitManualAmount: '',
  activeCategory: 'Kahveler',
  search: '',
  packagePickerOpen: false,
  selectedHistoryId: null,
  activeAdminSection: 'Genel Durum',
  adminSelectedArchiveId: null,
  adminArchiveSearch: '',
  showCashoutForm: false,
  transferTableOpen: false,
  transferSourceTableId: null,
  transferGlowTableId: null,
  kitchenMode: 'table',
  kitchenSound: true,
  selectedPaymentItems: [],
  paymentDiscount: 0,
  showDiscountInline: false,
  showPaymentDiscountInline: false,
  paymentStatusSnapshot: null,
  tableClickLockUntil: 0,
  undoToast: null,
};

function defaultState() {
  return {
    tables: structuredClone(defaultTables),
    packages: structuredClone(defaultPackages),
    history: [],
    todaysPayments: [],
    cashouts: [],
    meta: { updatedAt: nowIso() }
  };
}

function safeParseStorage(primaryKey, backupKey, fallback, validator = null) {
  const tryKey = (key) => {
    if (!key) return null;
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (validator && !validator(parsed)) throw new Error(`invalid storage: ${key}`);
    return parsed;
  };

  try {
    const primary = tryKey(primaryKey);
    if (primary) return primary;
  } catch (error) {
    console.warn('[ZeeCafe] primary storage broken, trying backup:', primaryKey, error);
  }

  try {
    const backup = tryKey(backupKey);
    if (backup) {
      console.warn('[ZeeCafe] recovered from backup:', backupKey);
      return backup;
    }
  } catch (error) {
    console.warn('[ZeeCafe] backup storage broken:', backupKey, error);
  }

  return typeof fallback === 'function' ? fallback() : fallback;
}

function safeSetStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (error) {
    console.error('[ZeeCafe] storage write failed:', key, error);
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch {}
    return false;
  }
}

function normalizeStateShape(parsed) {
  const fallback = defaultState();
  const next = parsed && typeof parsed === 'object' ? parsed : fallback;
  next.tables = Array.isArray(next.tables) && next.tables.length ? next.tables : structuredClone(defaultTables);
  next.packages = Array.isArray(next.packages) && next.packages.length ? next.packages : structuredClone(defaultPackages);
  next.history = Array.isArray(next.history) ? next.history : [];
  next.todaysPayments = Array.isArray(next.todaysPayments) ? next.todaysPayments : [];
  next.cashouts = Array.isArray(next.cashouts) ? next.cashouts : [];
  next.meta = next.meta && typeof next.meta === 'object' ? next.meta : { updatedAt: nowIso() };
  return next;
}

function loadUsers() {
  const usersLoaded = safeParseStorage(
    USERS_KEY,
    USERS_BACKUP_KEY,
    () => structuredClone(baseUsers),
    (value) => Array.isArray(value)
  );
  if (!localStorage.getItem(USERS_KEY)) safeSetStorage(USERS_KEY, usersLoaded);
  return usersLoaded;
}

function loadState() {
  const parsed = safeParseStorage(
    STORAGE_KEY,
    STORAGE_BACKUP_KEY,
    defaultState,
    (value) => value && Array.isArray(value.tables) && value.tables.length
  );
  const loaded = normalizeStateShape(parsed);
  loaded.tables.forEach(protectFreshDelayStatus);
  (loaded.packages || []).forEach(protectFreshDelayStatus);
  return loaded;
}

function loadArchive() {
  return safeParseStorage(
    DAY_ARCHIVE_KEY,
    DAY_ARCHIVE_BACKUP_KEY,
    () => [],
    (value) => Array.isArray(value)
  );
}

function persistSnapshotToStorage(payload, { backupOnly = false } = {}) {
  const stateData = payload?.state ?? state;
  const usersData = payload?.users ?? users;
  const archiveData = payload?.archiveDays ?? archiveDays;

  if (!backupOnly) {
    safeSetStorage(STORAGE_KEY, stateData);
    safeSetStorage(USERS_KEY, usersData);
    safeSetStorage(DAY_ARCHIVE_KEY, archiveData);
  }

  // Always keep last-known-good copies. These are the automatic safety net.
  safeSetStorage(STORAGE_BACKUP_KEY, stateData);
  safeSetStorage(USERS_BACKUP_KEY, usersData);
  safeSetStorage(DAY_ARCHIVE_BACKUP_KEY, archiveData);
}

function saveAll(pushRemote = true) {
  state.meta = { ...(state.meta || {}), updatedAt: nowIso() };
  const payload = { state: clone(state), users: clone(users), archiveDays: clone(archiveDays) };
  persistSnapshotToStorage(payload);
  if (pushRemote) pushCloudSnapshot(payload);
}

function money(n) { return `₺${Number(n || 0).toLocaleString('tr-TR')}`; }
function nowIso() { return new Date().toISOString(); }
function localDateId(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}
function ensureBusinessDayMeta() {
  state.meta = state.meta || {};
  if (!state.meta.businessDayId) state.meta.businessDayId = localDateId();
  if (!state.meta.businessDayStartedAt) state.meta.businessDayStartedAt = nowIso();
}
function currentBusinessDayLabel() {
  ensureBusinessDayMeta();
  return state.meta.businessDayId;
}
function formatBusinessDay(id) {
  if (!id) return '';
  const [y,m,d] = id.split('-').map(Number);
  if (!y || !m || !d) return id;
  return new Date(y, m - 1, d).toLocaleDateString('tr-TR');
}
function formatTime(iso) { return iso ? new Date(iso).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }) : '--:--'; }
function formatDate(iso) { return iso ? new Date(iso).toLocaleDateString('tr-TR') : ''; }
function minutesSince(iso) {
  if (!iso) return 0;
  const time = new Date(iso).getTime();
  if (!Number.isFinite(time)) return 0;
  return Math.max(0, Math.floor((Date.now() - time) / 60000));
}
function isOlderThanMinutes(iso, minutes) {
  if (!iso) return false;
  const time = new Date(iso).getTime();
  if (!Number.isFinite(time)) return false;
  return Date.now() - time >= minutes * 60 * 1000;
}
function makeDelayDueAt(fromIso = nowIso()) {
  const start = new Date(fromIso).getTime();
  const safeStart = Number.isFinite(start) ? start : Date.now();
  return new Date(safeStart + 10 * 60 * 1000).toISOString();
}
function hasDelayExpired(entity) {
  if (!entity || entity.status !== 'yellow') return false;
  if (!entity.delayDueAt) {
    entity.delayDueAt = makeDelayDueAt(entity.updatedAt || nowIso());
    return false;
  }
  const due = new Date(entity.delayDueAt).getTime();
  if (!Number.isFinite(due)) {
    entity.delayDueAt = makeDelayDueAt(entity.updatedAt || nowIso());
    return false;
  }
  return Date.now() >= due;
}
function protectFreshDelayStatus(entity) {
  if (!entity || !entity.items?.length) return;
  if (entity.status === 'yellow' && !entity.delayDueAt) {
    entity.delayDueAt = makeDelayDueAt(entity.updatedAt || nowIso());
  }
  if (entity.status === 'red') {
    const base = entity.updatedAt || entity.delayDueAt;
    if (!isOlderThanMinutes(base, 10)) {
      entity.status = 'yellow';
      entity.label = 'Hazırlanıyor';
      entity.kitchenPending = true;
      entity.notifiedDelayed = false;
      entity.delayDueAt = makeDelayDueAt(base || nowIso());
    }
  }
}
function uid() { return Math.random().toString(36).slice(2, 10); }
function clone(obj) { return structuredClone(obj); }
function sumOrder(items) { return items.reduce((acc, item) => acc + item.price * item.qty, 0); }
function calcItemsOpenTotal(items = []) { return Math.max(0, sumOrder(items) - getAutoCampaignDiscount(items)); }
function getAutoCampaignDiscount(items = []) {
  const waffleQty = items.filter(i => i.name === 'Meyveli Waffle').reduce((a, i) => a + Number(i.qty || 0), 0);
  const cayQty = items.filter(i => i.name === 'Çay').reduce((a, i) => a + Number(i.qty || 0), 0);
  const pairs = Math.min(waffleQty, cayQty);
  return pairs * 40;
}
function calcOpenTotal(table) { return calcItemsOpenTotal(table.items); }
function getWholeDiscount(table) { return Number(table?.discountTotal || 0); }
function getSplitDiscountTotal(table) { return (table?.splits || []).reduce((a, s) => a + Number(s.discount || 0), 0); }
function getAllDiscountTotal(table) { return getWholeDiscount(table) + getSplitDiscountTotal(table); }
function getPaidNetTotal(table) { return (table?.splits || []).reduce((a, s) => a + Number(s.amount || 0), 0); }
function getRemainingBalance(table) { return Math.max(0, Number(table?.total || 0) - getAllDiscountTotal(table) - getPaidNetTotal(table)); }

function statusMeta(table) {
  if (table.status === 'yellow') return { text: 'Hazırlanıyor', cls: 'pill-yellow', tableCls: 'table-status-yellow' };
  if (table.status === 'green') return { text: 'Sipariş Gönderildi', cls: 'pill-green', tableCls: 'table-status-green' };
  if (table.status === 'red') return { text: 'Gecikti', cls: 'pill-red', tableCls: 'table-status-red' };
  return { text: 'Boş', cls: 'pill-empty', tableCls: 'table-status-empty' };
}

function personelSidebar(active = "tables") {
  return `
    <aside class="sidebar">
      <div class="brand-panel">
        <div class="brand-logo-wrap"><img src="logo.jpeg" alt="Zee Cafe" /></div>
        <div>
          <div class="brand-kicker">Adisyon Sistemi</div>
          <div class="brand-title">Zee Cafe</div>
        </div>
      </div>
      <div class="nav-stack">
        <button class="glass-btn nav-btn ${active === 'tables' ? 'active' : ''}" id="nav-tables">🪑 Masa Ekranı</button>
        <button class="glass-btn nav-btn ${active === 'kitchen' ? 'active' : ''}" id="nav-kitchen">🍳 Mutfak Ekranı</button>
        <button class="glass-btn nav-btn ${active === 'report' ? 'active' : ''}" id="open-history">📊 Rapor</button>
      </div>
      <button class="glass-btn nav-btn fullscreen-btn" id="toggle-fullscreen">⛶ Tam Ekran</button>
      <button class="ghost-btn nav-btn logout-glass-btn" id="logout-btn">❌ Çıkış</button>
    </aside>
  `;
}

function bindSidebarNav() {
  document.getElementById('nav-tables')?.addEventListener('click', () => { session.view = 'tables'; render(); });
  document.getElementById('nav-kitchen')?.addEventListener('click', () => { session.view = 'kitchen'; render(); });
  document.getElementById('logout-btn')?.addEventListener('click', logout);
  document.getElementById('open-history')?.addEventListener('click', toggleHistoryDrawer);
  document.getElementById('open-package-picker')?.addEventListener('click', () => { ui.packagePickerOpen = true; render(); });
  document.getElementById('toggle-fullscreen')?.addEventListener('click', toggleFullscreen);
}

function dismissToast(toast) {
  ui.undoToast = null;
  clearTimeout(showToast.t);
  clearInterval(showToast.i);
  if (toast) {
    toast.classList.remove('show', 'dragging');
    toast.style.removeProperty('--drag-y');
  }
}

function enableToastDragDismiss(toast) {
  if (!toast || toast.dataset.dragDismiss === '1') return;
  toast.dataset.dragDismiss = '1';
  let startY = 0;
  let currentY = 0;
  let dragging = false;

  const pointY = (event) => event.touches?.[0]?.clientY ?? event.clientY;

  const move = (event) => {
    if (!dragging) return;
    currentY = Math.max(0, pointY(event) - startY);
    toast.style.setProperty('--drag-y', `${currentY}px`);
    if (currentY > 4) event.preventDefault();
  };

  const end = () => {
    if (!dragging) return;
    dragging = false;
    toast.classList.remove('dragging');
    window.removeEventListener('mousemove', move);
    window.removeEventListener('mouseup', end);
    window.removeEventListener('touchmove', move);
    window.removeEventListener('touchend', end);
    if (currentY > 48) dismissToast(toast);
    else toast.style.setProperty('--drag-y', '0px');
  };

  const start = (event) => {
    if (event.target.closest('button')) return;
    dragging = true;
    currentY = 0;
    startY = pointY(event);
    toast.classList.add('dragging');
    window.addEventListener('mousemove', move, { passive: false });
    window.addEventListener('mouseup', end);
    window.addEventListener('touchmove', move, { passive: false });
    window.addEventListener('touchend', end);
  };

  toast.addEventListener('mousedown', start);
  toast.addEventListener('touchstart', start, { passive: true });
}

function showToast(text, options = {}) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.style.setProperty('--drag-y', '0px');
  clearTimeout(showToast.t);
  clearInterval(showToast.i);
  ui.undoToast = options.undo ? {
    label: options.undoLabel || 'Geri Al',
    onUndo: options.undo,
  } : null;
  const duration = options.duration || 5000;
  const showCountdown = duration >= 10000;
  const countdownStart = Math.ceil(duration / 1000);
  toast.innerHTML = `<span>${text}</span>${showCountdown ? `<span class="toast-count" id="toast-count">${countdownStart}s</span>` : ''}${ui.undoToast ? `<button class="toast-undo" id="toast-undo-btn">${ui.undoToast.label}</button>` : ''}<span class="toast-progress"><span id="toast-progress-bar"></span></span>`;
  toast.classList.add('show');
  enableToastDragDismiss(toast);
  const progress = document.getElementById('toast-progress-bar');
  if (progress) {
    progress.style.transition = 'none';
    progress.style.width = '100%';
    requestAnimationFrame(() => {
      progress.style.transition = `width ${duration}ms linear`;
      progress.style.width = '0%';
    });
  }
  const undoBtn = document.getElementById('toast-undo-btn');
  if (undoBtn && ui.undoToast) {
    undoBtn.onclick = () => {
      const handler = ui.undoToast?.onUndo;
      dismissToast(toast);
      if (handler) handler();
    };
  }
  if (showCountdown) {
    let left = countdownStart;
    const countEl = document.getElementById('toast-count');
    showToast.i = setInterval(() => {
      left -= 1;
      if (countEl) countEl.textContent = `${Math.max(0, left)}s`;
      if (left <= 0) clearInterval(showToast.i);
    }, 1000);
  }
  showToast.t = setTimeout(() => {
    dismissToast(toast);
  }, duration);
}

function withUndo(message, snapshotBefore, afterMessage = 'Geri alındı', duration = 5000) {
  showToast(message, {
    undo: () => {
      state = clone(snapshotBefore.state);
      users = clone(snapshotBefore.users);
      archiveDays = clone(snapshotBefore.archiveDays);
      saveAll();
      render();
      showToast(afterMessage, { duration: 2000 });
    },
    duration
  });
}

function takeSnapshot() {
  return { state: clone(state), users: clone(users), archiveDays: clone(archiveDays) };
}

function beep(type = 'new') {
  if (ui && ui.kitchenSound === false) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    const map = {
      new: { start: 640, end: 520, vol: 0.03, dur: 0.36 },
      delay: { start: 420, end: 340, vol: 0.04, dur: 0.42 },
      pass: { start: 520, end: 660, vol: 0.022, dur: 0.18 },
      pay: { start: 780, end: 620, vol: 0.026, dur: 0.22 },
      move: { start: 460, end: 590, vol: 0.02, dur: 0.2 },
    };
    const s = map[type] || map.new;
    osc.type = type === 'delay' ? 'triangle' : 'sine';
    osc.frequency.value = s.start;
    gain.gain.value = 0.0001;
    osc.start();
    gain.gain.exponentialRampToValueAtTime(s.vol, ctx.currentTime + 0.02);
    osc.frequency.exponentialRampToValueAtTime(s.end, ctx.currentTime + s.dur * 0.55);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + s.dur);
    osc.stop(ctx.currentTime + s.dur + 0.02);
  } catch {}
}


function isFullscreenActive() {
  return Boolean(document.fullscreenElement);
}

async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) {
      await document.exitFullscreen();
    } else {
      await document.documentElement.requestFullscreen();
    }
  } catch {}
}

document.addEventListener('fullscreenchange', () => {
  document.body.classList.toggle('is-fullscreen', isFullscreenActive());
});

function login(username, password) {
  const found = users.find(u => u.username === username && u.password === password);
  if (!found) return showToast('Kullanıcı adı veya şifre hatalı');
  session = found;
  render();
  showToast(found.role === 'admin' ? 'Yönetici paneline hoş geldin' : 'Masalar hazır');
}

function logout() {
  session = null;
  ui.orderDrawerOpen = false;
  ui.historyDrawerOpen = false;
  ui.transferTableOpen = false;
  ui.transferSourceTableId = null;
  ui.packagePickerOpen = false;
  document.removeEventListener('click', handleGlobalOutsideClick, true);
  render();
}

function getTable(id) { return [...state.tables, ...(state.packages || [])].find(t => t.id === id); }
function isPackageId(id){ return String(id||'').startsWith('paket-'); }
function getOpenPackages(){ return (state.packages||[]).filter(p => p.items.length); }
function getAllEntities(){ return [...state.tables, ...(state.packages||[])]; }

function clearEntity(entity) {
  Object.assign(entity, {
    status: 'empty', label: 'Boş', items: [], splits: [], total: 0,
    kitchenPending: false, notifiedDelayed: false, updatedAt: null, delayDueAt: null, paidAt: null, discountTotal: 0,
    paymentDone: false, paymentSettledAt: null, paymentRecordId: null,
  });
}

function finalizePackageIfReady(tableId) {
  const table = getTable(tableId);
  if (!table || !isPackageId(table.id)) return false;
  const items = table.items || [];
  const allSent = items.length > 0 && items.every(i => Number(i.sentQty || (i.sent ? i.qty : 0)) >= Number(i.qty || 0));
  const kitchenReady = table.kitchenPending === false || allSent || table.status === 'green';
  const fullyPaid = Boolean(table.paymentDone) || getRemainingBalance(table) <= 0;
  if (!fullyPaid || !kitchenReady) return false;
  clearEntity(table);
  saveAll();
  return true;
}

function setDraftFromTable(tableId) {
  const table = getTable(tableId);
  orderDraft = { tableId, items: table?.items?.map(item => ({ ...clone(item), isNew: false })) || [] };
}

function openOrderDrawer(tableId) {
  const table = getTable(tableId);
  setDraftFromTable(tableId);
  ui.orderDrawerMode = table?.items?.length ? 'review' : 'edit';
  ui.activeCategory = ui.activeCategory || 'Waffle';
  ui.search = '';
  if (ui.orderDrawerOpen && (session?.view === 'tables' || session?.view === 'kitchen')) {
    refreshOrderDrawerShell(true);
    return;
  }
  ui.orderDrawerOpen = true;
  render();
}

function switchOrderMode(mode) {
  ui.orderDrawerMode = mode;
  refreshOrderDrawerShell(false);
}

function closeOrderDrawer() {
  const drawer = document.getElementById('order-drawer');
  if (drawer) {
    drawer.classList.remove('show');
    // v38: close drawer without full page re-render to avoid table flicker.
    setTimeout(() => {
      ui.orderDrawerOpen = false;
      drawer.classList.remove('mounted', 'review-mode', 'edit-mode');
      drawer.style.pointerEvents = 'none';
    }, 260);
    return;
  }
  ui.orderDrawerOpen = false;
}
function toggleHistoryDrawer() {
  const drawer = document.getElementById('history-drawer');
  if (ui.historyDrawerOpen && drawer) {
    drawer.classList.remove('show');
    setTimeout(() => { ui.historyDrawerOpen = false; render(); }, 280);
    return;
  }
  ui.historyDrawerOpen = true;
  render();
}

function openTransferTablePicker(tableId) {
  ui.transferSourceTableId = tableId;
  ui.transferTableOpen = true;
  render();
}

function closeTransferTablePicker() {
  ui.transferTableOpen = false;
  ui.transferSourceTableId = null;
  ui.packagePickerOpen = false;
  render();
}

function transferTableData(sourceId, targetId) {
  const source = getTable(sourceId);
  const target = getTable(targetId);
  if (!source || !target || source.id === target.id) return;
  const snapshot = takeSnapshot();
  if (target.items.length) {
    const ok = confirm('Bu masa dolu. Yine de taşımak istiyor musun?');
    if (!ok) return;
  }

  const targetName = target.name;
  const targetIdKeep = target.id;

  Object.assign(target, clone({
    ...source,
    id: targetIdKeep,
    name: targetName,
    updatedAt: nowIso(),
  }));

  Object.assign(source, {
    status: 'empty', label: 'Boş', items: [], splits: [], total: 0,
    kitchenPending: false, notifiedDelayed: false, updatedAt: null, paidAt: null,
  });

  saveAll();
  ui.transferTableOpen = false;
  ui.transferSourceTableId = null;
  ui.packagePickerOpen = false;
  ui.transferGlowTableId = target.id;
  setDraftFromTable(target.id);
  ui.orderDrawerOpen = true;
  ui.orderDrawerMode = target.items.length ? 'review' : 'edit';
  render();
  beep('move');
  withUndo(`${source.name} → ${target.name} taşındı`, snapshot);
  clearTimeout(transferTableData.t);
  transferTableData.t = setTimeout(() => {
    ui.transferGlowTableId = null;
    render();
  }, 1500);
}
function openPaymentModal(tableId) {
  const table = getTable(tableId);
  ui.paymentModalOpen = tableId;
  ui.selectedPaymentItems = [];
  ui.paymentDiscount = 0;
  ui.showPaymentDiscountInline = false;
  ui.paymentStatusSnapshot = table ? {
    tableId,
    status: table.status,
    label: table.label,
    kitchenPending: table.kitchenPending,
    notifiedDelayed: table.notifiedDelayed,
    updatedAt: table.updatedAt,
  } : null;
  render();
}

function closePaymentModal() {
  const snap = ui.paymentStatusSnapshot;
  if (snap && ui.paymentModalOpen === snap.tableId) {
    const table = getTable(snap.tableId);
    if (table && table.items?.length) {
      // Canceling payment is a UI action only. It must not change table/kitchen status.
      table.status = snap.status;
      table.label = snap.label;
      table.kitchenPending = snap.kitchenPending;
      table.notifiedDelayed = snap.notifiedDelayed;
      table.updatedAt = snap.updatedAt;
      saveAll();
    }
  }
  ui.paymentModalOpen = false;
  ui.showPaymentDiscountInline = false;
  ui.paymentStatusSnapshot = null;
  render();
}
function openSplitModal(tableId) {
  ui.splitModalOpen = tableId;
  ui.selectedPaymentItems = [];
  ui.paymentDiscount = 0;
  ui.splitManualAmount = '';
  ui.showDiscountInline = false;
  render();
}
function closeSplitModal() { ui.splitModalOpen = false; ui.selectedPaymentItems = []; ui.paymentDiscount = 0; ui.splitManualAmount = ''; ui.showDiscountInline = false; render(); }

function updateBodyScrollLock() {
  const lock = window.innerWidth <= 700 && (ui.orderDrawerOpen || ui.historyDrawerOpen || ui.paymentModalOpen || ui.splitModalOpen || ui.transferTableOpen || ui.packagePickerOpen);
  document.body.style.overflow = lock ? 'hidden' : '';
}

function togglePaymentItem(itemId) {
  const idx = ui.selectedPaymentItems.indexOf(itemId);
  if (idx >= 0) ui.selectedPaymentItems.splice(idx, 1);
  else ui.selectedPaymentItems.push(itemId);
  refreshSplitModalOnly();
}

function setPaymentDiscount(value) {
  ui.paymentDiscount = Math.max(0, Number(value) || 0);
  refreshSplitModalOnly();
}

function setSplitManualAmount(value) {
  ui.splitManualAmount = value;
  updateSplitSummaryOnly();
}

function updateSplitSummaryOnly() {
  const modal = document.getElementById('split-modal');
  if (!modal || !ui.splitModalOpen) return;
  const table = getTable(ui.splitModalOpen);
  if (!table) return;
  const calc = calculateSplitSelection(table);
  const sub = document.getElementById('split-subtotal');
  const disc = document.getElementById('split-discount');
  const net = document.getElementById('split-final');
  if (sub) sub.textContent = money(calc.subtotal);
  if (disc) disc.textContent = `-${money(calc.discount)}`;
  if (net) net.textContent = money(calc.finalTotal);
}

function getPaymentUnitRows(table) {
  const rows = [];
  (table?.items || []).forEach(item => {
    const paidQty = Number(item.paidQty || 0);
    const remainingQty = Math.max(0, Number(item.qty || 0) - paidQty);
    for (let i = 0; i < remainingQty; i += 1) {
      rows.push({
        key: `${item.id}::${i + paidQty + 1}`,
        itemId: item.id,
        name: item.name,
        price: Number(item.price || 0),
        note: item.note || '',
        displayQty: 1,
      });
    }
  });
  return rows;
}

function groupedSelectedUnits(table) {
  const rows = getPaymentUnitRows(table);
  const selectedRows = rows.filter(r => ui.selectedPaymentItems.includes(r.key));
  const grouped = new Map();
  selectedRows.forEach(row => {
    const g = grouped.get(row.itemId) || { itemId: row.itemId, name: row.name, note: row.note, qty: 0, price: row.price };
    g.qty += 1;
    grouped.set(row.itemId, g);
  });
  return [...grouped.values()];
}

function setWholeTableDiscount(value) {
  const table = getTable(ui.paymentModalOpen);
  if (!table) return;
  const snapshot = takeSnapshot();
  const paid = getPaidNetTotal(table);
  const splitDiscounts = getSplitDiscountTotal(table);
  const maxDiscount = Math.max(0, Number(table.total || 0) - paid - splitDiscounts);
  table.discountTotal = Math.min(Math.max(0, Number(value) || 0), maxDiscount);
  saveAll();
  render();
  withUndo('İndirim güncellendi', snapshot, 'İndirim geri alındı');
}

function calculateSplitSelection(table) {
  const selected = groupedSelectedUnits(table);
  const itemSubtotal = selected.reduce((a, i) => a + i.price * i.qty, 0);
  const manualAmount = Math.max(0, Number(String(ui.splitManualAmount || '').replace(',', '.')) || 0);
  const subtotal = itemSubtotal > 0 ? itemSubtotal : manualAmount;
  const discount = Math.min(ui.paymentDiscount || 0, subtotal);
  const finalTotal = Math.max(0, subtotal - discount);
  return { selected, subtotal, discount, finalTotal, manualAmount, mode: itemSubtotal > 0 ? 'items' : (manualAmount > 0 ? 'amount' : 'empty') };
}

function saveSplitItemsPayment(tableId, method) {
  const table = getTable(tableId);
  const snapshot = takeSnapshot();
  if (!table) return;
  const { selected, subtotal, discount, finalTotal, mode, manualAmount } = calculateSplitSelection(table);
  if (mode === 'empty') return showToast('Önce ürün seç veya tutar gir');

  if (mode === 'items') {
    selected.forEach(sel => {
      const item = table.items.find(i => i.id === sel.itemId);
      if (!item) return;
      item.paidQty = Number(item.paidQty || 0) + sel.qty;
      item.isPaid = item.paidQty >= item.qty;
      item.paidMethod = method;
      item.paidAt = nowIso();
    });
  }

  table.splits.push({
    id: uid(),
    amount: finalTotal,
    subtotal,
    discount,
    method,
    paidAt: nowIso(),
    mode,
    manualAmount: mode === 'amount' ? manualAmount : 0,
    items: mode === 'items' ? selected.map(i => ({ itemId: i.itemId, name: i.name, qty: i.qty, price: i.price, note: i.note || '' })) : []
  });

  saveAll();
  closeSplitModal();
  const remainingTotal = getRemainingBalance(table);
  const unpaid = table.items.filter(i => !i.isPaid);
  if (!unpaid.length || remainingTotal <= 0) {
    closeTable(tableId, method);
    return;
  }
  beep('pay');
  withUndo('Ayrı ödeme kaydedildi', snapshot, 'Ödeme geri alındı', 30000);
  render();
}

function approveKitchenItem(tableId, itemId) {
  const table = getTable(tableId);
  const snapshot = takeSnapshot();
  if (!table) return;
  const item = table.items.find(i => i.id === itemId);
  if (!item) return;
  const currentSent = Number(item.sentQty || (item.sent ? item.qty : 0));
  item.sentQty = Math.min(item.qty, currentSent + 1);
  item.sent = item.sentQty >= item.qty;
  item.isNew = false;
  const waiting = table.items.some(i => Number(i.sentQty || (i.sent ? i.qty : 0)) < i.qty);
  table.kitchenPending = waiting;
  table.status = waiting ? 'yellow' : 'green';
  table.label = waiting ? 'Hazırlanıyor' : 'Sipariş Gönderildi';
  table.updatedAt = nowIso();
  saveAll();
  const finalized = finalizePackageIfReady(table.id);
  if (!finalized) render();
}

function sortedKitchenTables() {
  return getAllEntities().filter(t => t.items.length).slice().sort((a,b) => new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0));
}
function sortedKitchenOnlyTables(){ return state.tables.filter(t=>t.items.length).slice().sort((a,b)=> new Date(b.updatedAt||0)-new Date(a.updatedAt||0)); }
function sortedKitchenPackages(){ return (state.packages||[]).filter(t=>t.items.length).slice().sort((a,b)=> new Date(b.updatedAt||0)-new Date(a.updatedAt||0)); }

function addMenuItem(itemId) {
  const found = menuCatalog.find(m => m.id === itemId);
  if (!found) return;

  // Quick add items must increase the quantity of the existing draft row
  // instead of creating duplicated cards. One click = exactly +1.
  const existing = orderDraft.items.find(i => i.menuId === found.id);
  if (existing) {
    existing.qty = Number(existing.qty || 0) + 1;
    existing.price = found.price;
    if (!existing.createdAt) existing.createdAt = nowIso();
    if (typeof existing.sentQty !== 'number') existing.sentQty = 0;
    if (typeof existing.isNew === 'undefined') existing.isNew = true;
  } else {
    orderDraft.items.push({
      id: uid(),
      menuId: found.id,
      name: found.name,
      price: found.price,
      qty: 1,
      note: '',
      sent: false,
      sentQty: 0,
      createdAt: nowIso(),
      isNew: true,
    });
  }

  if (ui.orderDrawerMode === 'edit') refreshOrderEditorPanels();
  else renderOrderDrawerOnly();
}


function updateDraftQty(itemId, delta) {
  const item = orderDraft.items.find(i => i.id === itemId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) orderDraft.items = orderDraft.items.filter(i => i.id !== itemId);
  if (ui.orderDrawerMode === 'edit') refreshOrderEditorPanels();
  else renderOrderDrawerOnly();
}

function updateDraftNote(itemId, value) {
  const item = orderDraft.items.find(i => i.id === itemId);
  if (!item) return;
  item.note = value;
}

function addExtraChargeToDraft() {
  const rawAmount = prompt('Ek ücret tutarı (TL)');
  if (rawAmount === null) return;
  const amount = Number(String(rawAmount).replace(',', '.'));
  if (!amount || amount <= 0) return showToast('Geçerli ek ücret gir');
  const note = prompt('Açıklama (örn: Nar limon ekleme)', '') || 'Ek ücret';
  orderDraft.items.push({
    id: uid(),
    menuId: 'extra-charge',
    name: 'Ek Ücret',
    price: amount,
    qty: 1,
    note,
    sent: true,
    sentQty: 1,
    createdAt: nowIso(),
    isNew: false,
    isPaid: false,
    isExtraCharge: true,
  });
  if (ui.orderDrawerMode === 'edit') refreshOrderEditorPanels();
  else renderOrderDrawerOnly();
}

function emptyEntityFromDraft(table, snapshot) {
  clearEntity(table);
  saveAll();
  beep('click');
  ui.orderDrawerMode = 'review';
  closeOrderDrawer();
  render();
  withUndo(`${table.name} boşaltıldı`, snapshot);
}

function submitOrder() {
  const table = getTable(orderDraft.tableId);
  const snapshot = takeSnapshot();
  if (!table) return;
  if (!orderDraft.items.length) {
    emptyEntityFromDraft(table, snapshot);
    return;
  }

  const incoming = orderDraft.items.filter(i => i.isNew || !table.items.some(ti => ti.id === i.id));
  const existingMap = new Map(orderDraft.items.map(i => [i.id, i]));

  table.items = table.items
    .map(old => existingMap.has(old.id) ? { ...old, ...clone(existingMap.get(old.id)) } : old)
    .filter(Boolean);

  incoming.forEach(item => {
    if (!table.items.some(t => t.id === item.id)) table.items.push(clone(item));
  });

  table.items = orderDraft.items.map(item => ({ ...clone(item), createdAt: item.createdAt || nowIso(), sentQty: Number(item.sentQty || (item.sent ? item.qty : 0)), sent: Number(item.sentQty || (item.sent ? item.qty : 0)) >= item.qty, isNew: item.isNew ?? false, isPaid: item.isPaid || false }));
  table.total = calcOpenTotal(table);
  const submittedAt = nowIso();
  table.status = 'yellow';
  table.label = 'Hazırlanıyor';
  table.kitchenPending = true;
  table.updatedAt = submittedAt;
  table.delayDueAt = makeDelayDueAt(submittedAt);
  table.notifiedDelayed = false;
  table.items = table.items.map(item => ({ ...item, isNew: item.isNew || false }));
  saveAll();
  beep('new');
  if (isPackageId(table.id)) {
    ui.packagePickerOpen = false;
    ui.orderDrawerMode = 'review';
    ui.orderDrawerOpen = true;
    render();
  } else {
    // v41: update only the table card, then close the drawer.
    // Do not full-render here; full render reopens the drawer through the animation frame.
    refreshTableCardDom(table);
    closeOrderDrawer();
  }
  withUndo(`${table.name} siparişi mutfağa düştü`, snapshot);
}

function approveKitchen(tableId) {
  const table = getTable(tableId);
  const snapshot = takeSnapshot();
  if (!table) return;
  table.status = 'green';
  table.label = 'Sipariş Gönderildi';
  table.kitchenPending = false;
  table.items = table.items.map(item => ({ ...item, sentQty: item.qty, sent: true, isNew: false }));
  table.updatedAt = nowIso();
  saveAll();
  finalizePackageIfReady(table.id);
  beep('pass');
  render();
  withUndo(`${table.name} hazır görünüyor`, snapshot);
}

function saveSplitPayment(tableId, amount, method) {
  const table = getTable(tableId);
  if (!table) return;
  const numeric = Number(amount);
  if (!numeric || numeric <= 0) return showToast('Geçerli tutar gir');
  const remaining = getRemainingBalance(table);
  if (numeric > remaining) return showToast('Kalan tutardan büyük olamaz');
  table.splits.push({ id: uid(), amount: numeric, method, paidAt: nowIso() });
  saveAll();
  closeSplitModal();
  render();
  showToast('Ayrı ödeme kaydedildi');
}

function closeTable(tableId, method) {
  const table = getTable(tableId);
  const snapshot = takeSnapshot();
  if (!table) return;
  const totalDiscount = getAllDiscountTotal(table);
  const remaining = table.items.every(i => i.isPaid) ? 0 : getRemainingBalance(table);
  const paymentBreakdown = [...(table.splits || [])];
  if (remaining > 0) paymentBreakdown.push({ id: uid(), amount: remaining, method, paidAt: nowIso(), discount: 0 });

  const collectedTotal = paymentBreakdown.reduce((a,p)=>a + Number(p.amount || 0), 0);
  const paymentRecord = {
    id: uid(),
    tableId: table.id,
    tableName: table.name,
    total: collectedTotal,
    discount: totalDiscount,
    originalTotal: table.total,
    items: clone(table.items),
    payments: clone(paymentBreakdown),
    paidAt: nowIso(),
    businessDayId: currentBusinessDayLabel(),
    orderType: table.orderType || 'masa',
  };

  state.history.unshift(paymentRecord);
  state.history = state.history.slice(0, 300);
  state.todaysPayments.push(paymentRecord);

  if (isPackageId(table.id)) {
    clearEntity(table);
    table.paidAt = paymentRecord.paidAt;
    saveAll();
    ui.paymentModalOpen = false;
    ui.splitModalOpen = false;
    ui.orderDrawerOpen = false;
    ui.historyDrawerOpen = false;
    ui.packagePickerOpen = false;
    if (session && session.role === 'personel') session.view = 'tables';
    beep('pay');
    render();
    withUndo(`${paymentRecord.tableName} ödemesi alındı`, snapshot, 'Ödeme geri alındı', 30000);
    return;
  }

  clearEntity(table);
  table.paidAt = paymentRecord.paidAt;
  saveAll();
  ui.paymentModalOpen = false;
  ui.paymentStatusSnapshot = null;
  ui.splitModalOpen = false;
  ui.orderDrawerOpen = false;
  ui.historyDrawerOpen = false;
  if (session && session.role === 'personel') session.view = 'tables';
  beep('pay');
  render();
  withUndo(`${paymentRecord.tableName} hesabı kapandı`, snapshot, 'Ödeme geri alındı', 30000);
}

function addUser(name, username, password) {
  if (!name || !username || !password) return showToast('Alanlar boş olamaz');
  if (users.some(u => u.username === username)) return showToast('Bu kullanıcı adı zaten var');
  users.push({ name, username, password, role: 'personel' });
  saveAll();
  render();
  showToast('Yeni personel eklendi');
}

function updateUserPassword(username, nextPassword) {
  const user = users.find(u => u.username === username);
  if (!user) return;
  user.password = nextPassword;
  saveAll();
  render();
  showToast('Şifre güncellendi');
}

function changeAdminPassword(oldPassword, nextPassword) {
  const admin = users.find(u => u.role === 'admin' && u.username === session.username);
  if (!admin) return;
  if (admin.password !== oldPassword) return showToast('Eski şifre yanlış');
  admin.password = nextPassword;
  session.password = nextPassword;
  saveAll();
  render();
  showToast('Yönetici şifresi güncellendi');
}

function closeDay() {
  const openTables = getAllEntities().filter(t => t.status !== 'empty');
  if (openTables.length) {
    showToast(`Açık masa var: ${openTables.map(t => t.name).join(', ')}`);
    return;
  }
  ensureBusinessDayMeta();
  const todays = state.todaysPayments;
  const total = todays.reduce((a, p) => a + p.total, 0);
  const card = todays.flatMap(p => p.payments).filter(p => p.method === 'Kart').reduce((a, p) => a + p.amount, 0);
  const cash = todays.flatMap(p => p.payments).filter(p => p.method === 'Nakit').reduce((a, p) => a + p.amount, 0);
  archiveDays.unshift({
    id: uid(),
    date: state.meta.businessDayStartedAt || nowIso(),
    businessDayId: state.meta.businessDayId,
    closedAt: nowIso(),
    total,
    payments: clone(todays),
    cashouts: clone(state.cashouts || []),
    summary: { totalOrders: todays.length, avgPrep: averagePrepTime(todays), card, cash, discounts: getTodayDiscountTotal(), cashout: (state.cashouts || []).reduce((a,c)=>a+Number(c.amount||0),0) },
  });
  state.todaysPayments = [];
  state.cashouts = [];
  state.history = [];
  ui.selectedHistoryId = null;
  ui.adminSelectedArchiveId = archiveDays[0]?.id || null;
  state.meta.businessDayId = localDateId();
  state.meta.businessDayStartedAt = nowIso();
  saveAll();
  render();
  showToast('Bugün arşive alındı');
}

function averagePrepTime(paymentsList = state.history) {
  const approved = paymentsList;
  if (!approved.length) return 0;
  const all = approved.map(p => {
    const first = p.items?.[0]?.createdAt;
    return first ? Math.max(1, Math.round((new Date(p.paidAt) - new Date(first)) / 60000)) : 0;
  }).filter(Boolean);
  if (!all.length) return 0;
  return Math.round(all.reduce((a,b) => a+b, 0) / all.length);
}

function getTodayPackageStats(){ const payments = state.todaysPayments || []; const paketPayments = payments.filter(p => isPackageId(p.tableId)); return { count: paketPayments.length, total: paketPayments.reduce((a,p)=>a+Number(p.total||0),0)}; }

function computeReport() {
  const payments = state.todaysPayments;
  const totalSales = payments.reduce((a, p) => a + p.total, 0);
  const totalOrders = payments.length;
  const avgPrep = averagePrepTime();
  const itemCount = new Map();
  let card = 0, cash = 0;
  payments.forEach(p => {
    p.items.forEach(item => itemCount.set(item.name, (itemCount.get(item.name) || 0) + item.qty));
    p.payments.forEach(pay => { if (pay.method === 'Kart') card += pay.amount; else cash += pay.amount; });
  });
  const topItems = [...itemCount.entries()].sort((a,b) => b[1] - a[1]);
  return { totalSales, totalOrders, avgPrep, topItems, card, cash };
}

function getTodayDiscountTotal() {
  return state.todaysPayments.reduce((a, p) => a + Number(p.discount || 0), 0);
}

function buildHourlySales(payments = state.todaysPayments) {
  const baseHours = Array.from({ length: 13 }, (_, i) => 11 + i);
  const extraHours = [...new Set(payments.map(p => {
    const d = p.paidAt ? new Date(p.paidAt) : null;
    if (!d || Number.isNaN(d.getTime())) return null;
    const h = d.getHours();
    return h < 11 ? 24 + h : h;
  }).filter(v => v !== null && v >= 24))].sort((a,b)=>a-b);
  const hours = [...baseHours, ...extraHours];
  const map = new Map(hours.map(h => [h, 0]));
  payments.forEach(p => {
    const d = p.paidAt ? new Date(p.paidAt) : null;
    if (!d || Number.isNaN(d.getTime())) return;
    const hourKey = d.getHours() < 11 ? 24 + d.getHours() : d.getHours();
    if (map.has(hourKey)) map.set(hourKey, map.get(hourKey) + Number(p.total || 0));
  });
  return hours.map(h => ({ label: `${String(h >= 24 ? h - 24 : h).padStart(2,'0')}:00`, value: map.get(h) || 0 }));
}

function buildDiscountHours(payments = state.todaysPayments) {
  const baseHours = Array.from({ length: 13 }, (_, i) => 11 + i);
  const extraHours = [...new Set(payments.map(p => {
    const d = p.paidAt ? new Date(p.paidAt) : null;
    if (!d || Number.isNaN(d.getTime())) return null;
    const h = d.getHours();
    return h < 11 ? 24 + h : h;
  }).filter(v => v !== null && v >= 24))].sort((a,b)=>a-b);
  const hours = [...baseHours, ...extraHours];
  const map = new Map(hours.map(h => [h, 0]));
  payments.forEach(p => {
    const d = p.paidAt ? new Date(p.paidAt) : null;
    const discount = Number(p.discount || 0);
    if (!d || !discount) return;
    const hourKey = d.getHours() < 11 ? 24 + d.getHours() : d.getHours();
    if (map.has(hourKey)) map.set(hourKey, map.get(hourKey) + discount);
  });
  return hours.map(h => ({ label: `${String(h >= 24 ? h - 24 : h).padStart(2,'0')}:00`, value: map.get(h) || 0 }));
}


function buildDiscountByItem(payments = state.todaysPayments) {
  const map = new Map();
  payments.forEach(p => {
    const totalDiscount = Number(p.discount || 0);
    if (!totalDiscount) return;
    const items = Array.isArray(p.items) ? p.items : [];
    const subtotal = items.reduce((a, i) => a + Number(i.price || 0) * Number(i.qty || 0), 0) || 1;
    items.forEach(item => {
      const share = ((Number(item.price || 0) * Number(item.qty || 0)) / subtotal) * totalDiscount;
      map.set(item.name, (map.get(item.name) || 0) + share);
    });
  });
  return [...map.entries()].map(([name, amount]) => ({ label: name, value: Math.round(amount) })).sort((a,b) => b.value - a.value);
}

function buildTopProducts(payments = state.todaysPayments) {
  const itemCount = new Map();
  payments.forEach(p => (p.items || []).forEach(item => itemCount.set(item.name, (itemCount.get(item.name) || 0) + Number(item.qty || 0))));
  return [...itemCount.entries()].sort((a,b) => b[1]-a[1]).slice(0, 8).map(([name, count]) => ({ name, count }));
}

function getTableOccupancy() {
  const active = state.tables.filter(t => t.items.length > 0).length;
  const total = state.tables.length || 1;
  const percent = Math.round((active / total) * 100);
  return { active, total, percent };
}

function buildCashoutCategoryData() {
  const map = new Map();
  (state.cashouts || []).forEach(c => map.set(c.category || 'Diğer', (map.get(c.category || 'Diğer') || 0) + Number(c.amount || 0)));
  return [...map.entries()].map(([name, amount]) => ({ name, amount })).sort((a,b) => b.amount - a.amount);
}

function addCashout(amount, category, note) {
  const numeric = Number(amount);
  const snapshot = takeSnapshot();
  if (!numeric || numeric <= 0) return showToast('Geçerli gider tutarı gir');
  state.cashouts = state.cashouts || [];
  state.cashouts.unshift({ id: uid(), amount: numeric, category: category || 'Diğer', note: note || '', createdAt: nowIso(), by: session?.username || 'admin' });
  state.cashouts = state.cashouts.slice(0, 200);
  saveAll();
  ui.showCashoutForm = false;
  render();
  withUndo('Kasa çıkışı eklendi', snapshot);
}

function renderMiniBars(data, valueKey='value', suffix='') {
  const max = Math.max(1, ...data.map(d => Number(d[valueKey] || 0)));
  return data.map(d => `
    <div class="mini-bar-row">
      <div class="mini-bar-label">${d.label || d.name}</div>
      <div class="mini-bar-track"><span style="width:${Math.max(6, Math.round((Number(d[valueKey] || 0)/max)*100))}%"></span></div>
      <div class="mini-bar-value">${suffix}${Number(d[valueKey] || 0).toLocaleString('tr-TR')}</div>
    </div>
  `).join('');
}

function renderArchiveDetail(dayId) {
  const day = archiveDays.find(d => d.id === dayId) || archiveDays[0];
  if (!day) return '<div class="empty-state">Henüz arşivlenen gün yok.</div>';
  const payments = day.payments || [];
  return `
    <div class="admin-detail-card">
      <div class="section-head compact-head">
        <div>
          <h3>${formatBusinessDay(day.businessDayId) || formatDate(day.date)}</h3>
          <p>${payments.length} ödeme kaydı</p>
        </div>
      </div>
      <div class="report-grid admin-payments-grid">
        ${payments.map(p => `
          <article class="report-box admin-payment-box">
            <div class="history-top"><strong>${p.tableName}</strong><span>${formatTime(p.paidAt)}</span></div>
            <div class="amount">${money(p.total)}</div>
            <div class="small">${p.orderType === 'paket' ? '🛍️ Paket' : '🪑 Masa'} · ${p.payments?.map(pay => `${pay.method} ${money(pay.amount)}`).join(' · ') || ''}</div>
            ${p.discount ? `<div class="small">🎁 İndirim: -${money(p.discount)}</div>` : ''}
          </article>
        `).join('') || '<div class="empty-state">Kayıt yok.</div>'}
      </div>
    </div>
  `;
}

function renderLogin() {
  appRoot.innerHTML = `
    <section class="login-screen">
      <div class="login-card">
        <div class="brand-logo-wrap"><img src="logo.jpeg" alt="Zee Cafe" /></div>
        <h2>Zee Cafe Adisyon</h2>
        <p>Hızlı, akıcı ve gerçek kullanım için hazırlanmış ana panel.</p>
        <form class="login-form" id="login-form">
          <input class="input" name="username" placeholder="Kullanıcı adı" autocomplete="username" />
          <input class="input" name="password" type="password" placeholder="Şifre" autocomplete="current-password" />
          <button class="primary-btn" type="submit">Giriş Yap</button>
        </form>
      </div>
    </section>
  `;
  document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    login(e.target.username.value.trim(), e.target.password.value.trim());
  });
}

function renderPersonelView() {
  const upperTables = state.tables.slice(0, 9);
  const lowerTables = state.tables.slice(9);
  appRoot.innerHTML = `
    <div class="sidebar-layout">
      ${personelSidebar('tables')}
      <main class="workspace">
        <div class="page-head page-head-with-actions">
          <div><div class="eyebrow">Garson Paneli</div><h2>Masa Düzeni</h2></div>
          <button class="primary-btn package-launch-btn package-hero-btn" id="open-package-picker">🛍️ Paket</button>
        </div>

        <section class="main-card floor-card">
          <div class="floor-head"><h3>Üst Kat</h3><span class="small">9 masa</span></div>
          <div class="floor-grid-top">
            ${upperTables.map(table => renderTableCard(table, true)).join('')}
          </div>
        </section>

        <section class="main-card floor-card">
          <div class="floor-head"><h3>Alt Kat</h3><span class="small">3 masa</span></div>
          <div class="floor-grid-bottom">
            ${lowerTables.map(table => renderTableCard(table, true)).join('')}
          </div>
        </section>
      </main>

      <aside class="drawer drawer-right glass-drawer ${ui.orderDrawerOpen ? `mounted ${ui.orderDrawerMode === 'review' ? 'review-mode' : 'edit-mode'}` : ''}" id="order-drawer">
        <div class="drawer-head order-drawer-head" id="order-drawer-head">${renderOrderDrawerHeader()}</div>
        <div class="drawer-body" id="order-drawer-body">${renderOrderDrawerContent()}</div>
      </aside>

      <aside class="drawer drawer-left ${ui.historyDrawerOpen ? 'mounted' : ''}" id="history-drawer">
        <div class="drawer-head">
          <div><h3>Rapor</h3></div>
          <button class="icon-btn close-btn" id="close-history">×</button>
        </div>
        <div class="drawer-body">
          <div class="report-grid">
            ${state.history.map(h => `
              <article class="report-box" data-history="${h.id}">
                <strong>${h.tableName}</strong>
                <div class="amount">${money(h.total)}</div>
                <div class="small">${formatTime(h.paidAt)} · ${h.orderType === 'paket' ? '🛍️ Paket' : '🪑 Masa'}</div>
                ${h.discount ? `<div class="small">İndirim: -${money(h.discount)}</div>` : ''}
              </article>
            `).join('') || '<div class="small">Henüz kapanan masa yok.</div>'}
          </div>
          ${ui.selectedHistoryId ? renderHistoryDetail(ui.selectedHistoryId) : ''}
        </div>
      </aside>

      ${renderPaymentModal()}
      ${renderSplitModal()}
      ${renderTransferModal()}
      ${renderPackageModal()}
    </div>
  `;

  bindPersonelEvents();
  updateBodyScrollLock();
  animateVisibleDrawers();
}

function animateVisibleDrawers() {
  const order = document.getElementById('order-drawer');
  const history = document.getElementById('history-drawer');
  requestAnimationFrame(() => {
    if (ui.orderDrawerOpen && order) order.classList.add('show');
    if (ui.historyDrawerOpen && history) history.classList.add('show');
  });
}

function renderTableCard(table, large = false) {
  const meta = statusMeta(table);
  const subtitle = table.items.length ? `${table.items.length} ürün` : 'Henüz sipariş yok';
  return `
    <article class="table-card ${large ? 'large' : ''} ${meta.tableCls} ${table.status === 'empty' ? 'table-card-empty' : ''} ${table.kitchenPending ? 'wave' : ''} ${ui.transferGlowTableId === table.id ? 'transfer-glow' : ''}" data-table="${table.id}">
      <div class="table-top">
        <div>
          <div class="table-name">${table.name}</div>
          <div class="table-total">${subtitle}</div>
        </div>
      </div>
      <div class="table-foot">
        <div class="status-pill ${meta.cls}">${meta.text}</div>
        <div class="table-items-count">${table.total ? money(table.total) : ''}</div>
      </div>
    </article>`;
}

function refreshTableCardDom(table) {
  if (!table) return;
  const card = document.querySelector(`[data-table="${table.id}"]`);
  if (!card) return;
  const meta = statusMeta(table);
  card.classList.remove('table-status-empty', 'table-status-yellow', 'table-status-green', 'table-status-red', 'table-card-empty', 'wave');
  card.classList.add(meta.tableCls);
  if (table.status === 'empty') card.classList.add('table-card-empty');
  if (table.kitchenPending) card.classList.add('wave');
  const total = card.querySelector('.table-total');
  if (total) total.textContent = table.items.length ? `${table.items.length} ürün` : 'Henüz sipariş yok';
  const pill = card.querySelector('.status-pill');
  if (pill) {
    pill.className = `status-pill ${meta.cls}`;
    pill.textContent = meta.text;
  }
  const amount = card.querySelector('.table-items-count');
  if (amount) amount.textContent = table.total ? money(table.total) : '';
}

function renderOrderDrawerHeader() {
  const table = getTable(orderDraft.tableId);
  if (!table) return `<div><h3>Masa</h3></div><button class="icon-btn close-btn" id="close-order">×</button>`;
  const meta = statusMeta(table);
  return `
    <div>
      <div class="drawer-kicker">${meta.text.toUpperCase()}</div>
      <h3>${table.name}</h3>
    </div>
    <div class="drawer-head-actions">
      <button class="icon-btn transfer-btn" id="open-transfer-table" title="Masa Taşı">⇄</button>
      <button class="icon-btn close-btn" id="close-order">×</button>
    </div>
  `;
}

function renderHistoryDetail(historyId) {
  const h = state.history.find(x => x.id === historyId);
  if (!h) return '';
  return `
    <div class="history-card" style="margin-top:16px;">
      <div class="history-top"><strong>${h.tableName}</strong><span class="ticket-meta">${formatTime(h.paidAt)}</span></div>
      <div class="history-detail-list">
        ${h.items.map(item => `
          <div class="history-line">
            <div>
              <strong>${item.qty}x ${item.name}</strong>
              ${item.note ? `<div class="item-note">${item.note}</div>` : ''}
            </div>
            <div>${money(item.qty * item.price)}</div>
          </div>
        `).join('')}
      </div>
      <div class="history-detail-list" style="margin-top:12px;">
        ${h.discount ? `<div class="split-line"><span>İndirim</span><strong>-${money(h.discount)}</strong></div>` : ''}
        ${h.payments.map(pay => `<div class="split-line"><span>${pay.method}${pay.discount ? ` • İndirim -${money(pay.discount)}` : ''}${pay.mode === 'amount' ? ' • Tutarla' : ''}</span><strong>${money(pay.amount)}</strong></div>`).join('')}
      </div>
    </div>
  `;
}


function renderPackageModal() {
  if (!ui.packagePickerOpen) return '';
  const packs = state.packages || [];
  return `
    <div class="modal transfer-modal-wrap">
      <div class="modal-backdrop transfer-backdrop" data-close-package></div>
      <div class="modal-card transfer-card package-card-modal">
        <div class="drawer-head">
          <div><div class="drawer-kicker">PAKETLER</div><h3>Aktif Paketler</h3></div>
          <button class="icon-btn close-btn" id="close-package-picker">×</button>
        </div>
        <div class="transfer-grid">
          ${packs.map(p => `
            <button class="transfer-target package-target ${p.items.length ? 'occupied' : ''}" data-open-package="${p.id}">
              <strong>${p.name}</strong>
              <span>${p.items.length ? `${p.items.length} ürün • ${p.paymentDone ? 'Ödendi' : money(p.total)}` : '➕ Yeni paket oluştur'}</span>
            </button>`).join('')}
        </div>
      </div>
    </div>`;
}

function renderTransferModal() {
  if (!ui.transferTableOpen || !ui.transferSourceTableId) return '';
  const source = getTable(ui.transferSourceTableId);
  if (!source) return '';
  return `
    <div class="modal transfer-modal-wrap">
      <div class="modal-backdrop transfer-backdrop" data-close-transfer></div>
      <div class="modal-card transfer-card">
        <div class="drawer-head">
          <div>
            <div class="drawer-kicker">MASA TAŞI</div>
            <h3>${source.name} nereye taşınsın?</h3>
          </div>
          <button class="icon-btn close-btn" id="close-transfer">×</button>
        </div>
        <div class="transfer-grid">
          ${state.tables.filter(t => t.id !== source.id).map(t => `
            <button class="transfer-target ${t.items.length ? 'occupied' : ''}" data-transfer-target="${t.id}">
              <strong>${t.name}</strong>
              <span>${t.items.length ? `${t.items.length} ürün • ${money(t.total)}` : 'Boş masa'}</span>
            </button>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function renderOrderSummary(table) {
  return `
    <div class="summary-card current-order-card table-overview-card">
      <div class="overview-empty ${table.items.length ? 'hidden' : ''}">Bu masa için henüz sipariş yok.</div>
      ${table.items.length ? `
        <div class="overview-items">
          ${table.items.map(item => `
            <article class="overview-line ${item.isNew ? 'new-item-mark' : ''}">
              <div>
                <strong>${item.qty}x ${item.name}</strong>
                ${item.note ? `<div class="item-note">${item.note}</div>` : ''}
              </div>
              <div class="item-time">${formatTime(item.createdAt)}</div>
            </article>
          `).join('')}
        </div>` : ''}
      <div class="summary-row overview-total"><span>Toplam</span><strong>${money(table.total)}</strong></div>
    </div>
    <div class="order-footer sticky-footer split-actions two-actions">
      <button class="glass-btn" id="add-more-order">➕ Yeni Sipariş</button>
      <button class="primary-btn" id="edit-existing-order">✏️ Düzenle</button>
      ${table.items.length ? '<button class="ghost-btn full-row-action" id="open-payment-from-drawer">💳 Ödeme Al</button>' : ''}
    </div>
  `;
}

function renderOrderEditor(activeTable) {
  const categories = MENU_CATEGORY_ORDER.filter(cat => menuCatalog.some(item => item.category === cat));
  const activeCategory = ui.activeCategory || categories[0];
  const searchTerm = (ui.search || '').toLowerCase().trim();
  const filtered = menuCatalog.filter(item => searchTerm ? item.name.toLowerCase().includes(searchTerm) : item.category === activeCategory);
  const quickItems = menuCatalog.filter(item => item.quick);
  const selectedTotal = calcItemsOpenTotal(orderDraft.items);
  return `
    <div class="editor-layout">
      <div class="editor-cats">
        <div class="quick-add-strip">
          ${quickItems.map(item => `<button class="glass-btn quick-add-btn" data-add-item="${item.id}">${item.name === 'Kova Waffle' ? '🧇 Kova' : '🍵 Çay'}</button>`).join('')}
        </div>
        <input class="input menu-search" id="menu-search" placeholder="🔎 Ürün ara" value="${ui.search || ''}" />
        ${categories.map(cat => `<button class="glass-btn cat-btn ${cat === activeCategory ? 'active' : ''}" data-cat="${cat}">${cat}</button>`).join('')}
      </div>
      <div class="editor-items" id="editor-items-panel">
        ${renderEditorMenuItems()}
      </div>
      <div class="editor-selection summary-card">
        <div class="selection-head">
          <strong class="selection-title">Seçilen Ürünler</strong>
          <button class="ghost-btn mini-extra-btn" id="add-extra-charge" title="Ek ücret ekle">➕ Ek Ücret</button>
        </div>
        <div class="selected-list" id="selected-list-panel">
          ${renderSelectedDraftList()}
        </div>
        <div class="summary-row overview-total"><span>Toplam</span><strong id="selected-total-amount">${money(selectedTotal)}</strong></div>
        <div class="order-footer column-footer">
          <button class="primary-btn" id="submit-order">Kaydet</button>
          <button class="ghost-btn" id="back-to-review">Geri</button>
        </div>
      </div>
    </div>
  `;
}

function renderEditorMenuItems() {
  const categories = MENU_CATEGORY_ORDER.filter(cat => menuCatalog.some(item => item.category === cat));
  const activeCategory = ui.activeCategory || categories[0];
  const searchTerm = (ui.search || '').toLowerCase().trim();
  const filtered = menuCatalog.filter(item => searchTerm ? item.name.toLowerCase().includes(searchTerm) : item.category === activeCategory);
  return filtered.map(item => `
    <article class="menu-item product-card">
      <div>
        <strong>${item.name}</strong>
        <div class="product-price">${money(item.price)}</div>
      </div>
      <button class="primary-btn product-add-btn" data-add-item="${item.id}">Ekle</button>
    </article>
  `).join('') || '<div class="empty-state">Ürün bulunamadı.</div>';
}

function renderSelectedDraftList() {
  return orderDraft.items.map(item => `
    <article class="order-item ${item.isNew ? 'new-item-mark' : ''}">
      <div class="order-row">
        <div>
          <strong>${item.name}</strong>
          <div class="small">${money(item.price)}</div>
        </div>
        <div class="qty-group">
          <button class="qty-btn" data-qty="down" data-item-id="${item.id}">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" data-qty="up" data-item-id="${item.id}">+</button>
        </div>
      </div>
      <textarea class="note-area" data-note-for="${item.id}" placeholder="Not ekle...">${item.note || ''}</textarea>
    </article>
  `).join('') || '<div class="overview-empty">Henüz ürün eklenmedi.</div>';
}

function refreshOrderEditorPanels(preserveFocus = false) {
  const itemsPanel = document.getElementById('editor-items-panel');
  const selectedPanel = document.getElementById('selected-list-panel');
  const totalNode = document.getElementById('selected-total-amount');
  if (itemsPanel) itemsPanel.innerHTML = renderEditorMenuItems();
  if (selectedPanel) selectedPanel.innerHTML = renderSelectedDraftList();
  if (totalNode) totalNode.textContent = money(calcItemsOpenTotal(orderDraft.items));
  bindOrderDrawerInnerEvents();
  if (preserveFocus) {
    const searchInput = document.getElementById('menu-search');
    if (searchInput) {
      const pos = searchInput.value.length;
      searchInput.focus();
      searchInput.setSelectionRange(pos, pos);
    }
  }
}

function renderOrderDrawerContent() {
  const activeTable = getTable(orderDraft.tableId);
  if (!activeTable) return '<div class="small">Masa seç.</div>';
  return ui.orderDrawerMode === 'review' ? renderOrderSummary(activeTable) : renderOrderEditor(activeTable);
}

function refreshOrderDrawerShell(animate = false) {
  const drawer = document.getElementById('order-drawer');
  if (drawer) {
    drawer.classList.toggle('review-mode', ui.orderDrawerMode === 'review');
    drawer.classList.toggle('edit-mode', ui.orderDrawerMode !== 'review');
  }
  const head = document.getElementById('order-drawer-head');
  if (head) head.innerHTML = renderOrderDrawerHeader();
  const body = document.getElementById('order-drawer-body');
  if (!body) return;
  if (animate) {
    body.classList.remove('content-switch');
    void body.offsetWidth;
    body.classList.add('content-switch');
  }
  body.innerHTML = renderOrderDrawerContent();
  bindOrderDrawerInnerEvents();
}

function renderOrderDrawerOnly() {
  refreshOrderDrawerShell(false);
}

function refreshHistoryDrawerOnly() {
  const body = document.querySelector('#history-drawer .drawer-body');
  if (!body) return render();
  body.innerHTML = `
    <div class="report-grid">
      ${state.history.map(h => `
        <article class="report-box" data-history="${h.id}">
          <strong>${h.tableName}</strong>
          <div class="amount">${money(h.total)}</div>
          <div class="small">${formatTime(h.paidAt)} · ${h.orderType === 'paket' ? '🛍️ Paket' : '🪑 Masa'}</div>
          ${h.discount ? `<div class="small">İndirim: -${money(h.discount)}</div>` : ''}
        </article>
      `).join('') || '<div class="small">Henüz kapanan masa yok.</div>'}
    </div>
    ${ui.selectedHistoryId ? renderHistoryDetail(ui.selectedHistoryId) : ''}
  `;
  document.querySelectorAll('[data-history]').forEach(card => card.addEventListener('click', () => {
    ui.selectedHistoryId = ui.selectedHistoryId === card.dataset.history ? null : card.dataset.history;
    refreshHistoryDrawerOnly();
  }));
}

function renderKitchenView() {
  const tables = sortedKitchenOnlyTables();
  const packages = sortedKitchenPackages();
  const entities = sortedKitchenTables();
  const pendingItems = [];
  const readyItems = [];
  entities.forEach(table => {
    table.items.forEach(item => {
      const sentQty = Number(item.sentQty || (item.sent ? item.qty : 0));
      const pendingQty = Math.max(0, item.qty - sentQty);
      for (let i = 0; i < pendingQty; i += 1) pendingItems.push({ tableId: table.id, tableName: table.name, item, unitKey: `${item.id}-pending-${i}` });
      for (let i = 0; i < sentQty; i += 1) readyItems.push({ tableId: table.id, tableName: table.name, item, unitKey: `${item.id}-ready-${i}` });
    });
  });
  appRoot.innerHTML = `
    <div class="sidebar-layout">
      ${personelSidebar('kitchen')}
      <main class="workspace">
        <div class="page-head">
          <div class="eyebrow">Mutfak / Bar</div>
          <h2>Canlı Sipariş Akışı</h2>
        </div>
        <section class="main-card floor-card">
          <div class="kitchen-toolbar">
            <div class="view-toggle">
              <button class="glass-btn chip ${ui.kitchenMode === 'table' ? 'active' : ''}" id="kitchen-mode-table">🪑 Masaya Göre</button>
              <button class="glass-btn chip ${ui.kitchenMode === 'order' ? 'active' : ''}" id="kitchen-mode-order">📋 Siparişe Göre</button>
              <button class="glass-btn chip ${ui.kitchenMode === 'paket' ? 'active' : ''}" id="kitchen-mode-paket">🛍️ Paketler</button>
            </div>
            <button class="icon-btn bell-btn ${ui.kitchenSound ? 'active' : 'muted'}" id="toggle-kitchen-sound">🔔${ui.kitchenSound ? '' : '<span class="bell-slash"></span>'}</button>
          </div>
          ${ui.kitchenMode === 'table' ? `
            <div class="kitchen-grid-modern">
              ${tables.map(table => {
                const firstWave = table.kitchenPending && table.items.some(i=>!i.sent) && table.items.every(item => !item.sent || item.isNew);
                return `
                <article class="kitchen-ticket modern-ticket ${firstWave ? 'first-wave-ticket' : ''}">
                  <div class="kitchen-ticket-top modern-ticket-top">
                    <strong>${table.name}</strong>
                    <span class="ticket-meta">${formatTime(table.updatedAt)}</span>
                  </div>
                  <div class="ticket-waves">
                    ${table.items.map(item => `
                      <div class="ticket-item modern-ticket-item ${item.isNew && !firstWave && !item.sent ? 'new-item-text' : ''} ${item.sent ? 'item-ready' : ''}">
                        <div class="item-left"><strong>${item.qty}x ${item.name}</strong>${item.note ? `<span class="item-note">${item.note}</span>` : ''}</div>
                        <div class="k-item-actions">
                          <span class="item-time">${formatTime(item.createdAt)}</span>
                          ${item.sent ? '<span class="mini-ready">Hazır</span>' : `<button class="mini-pass-btn" data-item-approve="${table.id}|${item.id}">✔</button>`}
                        </div>
                      </div>`).join('')}
                  </div>
                  <div class="ticket-actions modern-ticket-actions">
                    <button class="glass-btn" data-approve="${table.id}">✅ Tümünü Geç</button>
                  </div>
                </article>`;
              }).join('') || '<div class="small">Şu an aktif sipariş yok.</div>'}
            </div>
          ` : ui.kitchenMode === 'paket' ? `
            <div class="kitchen-grid-modern">
              ${packages.map(table => `
                <article class="kitchen-ticket modern-ticket">
                  <div class="kitchen-ticket-top modern-ticket-top"><strong>${table.name}</strong><span class="ticket-meta">${formatTime(table.updatedAt)}</span></div>
                  <div class="ticket-waves">
                    ${table.items.map(item => `
                      <div class="ticket-item modern-ticket-item ${item.sent ? 'item-ready' : ''} ${item.isNew && !item.sent ? 'new-item-text' : ''}">
                        <div class="item-left"><strong>${item.qty}x ${item.name}</strong>${item.note ? `<span class="item-note">${item.note}</span>` : ''}</div>
                        <div class="k-item-actions"><span class="item-time">${formatTime(item.createdAt)}</span>${item.sent ? '<span class="mini-ready">Hazır</span>' : `<button class="mini-pass-btn" data-item-approve="${table.id}|${item.id}">✔</button>`}</div>
                      </div>`).join('')}
                  </div>
                  <div class="ticket-actions modern-ticket-actions"><button class="glass-btn" data-approve="${table.id}">✅ Tümünü Geç</button></div>
                </article>`).join('') || '<div class="small">Aktif paket yok.</div>'}
            </div>
          ` : `
            <div class="kitchen-order-columns">
              <section class="kitchen-order-col">
                <div class="section-head compact-head"><div><h3>Bekleyenler</h3></div></div>
                <div class="order-stream">
                  ${pendingItems.map(({tableId,tableName,item,unitKey}) => `
                    <article class="order-stream-item ${item.isNew ? 'new-item-text' : ''}">
                      <div><strong>${item.name}</strong><div class="small">${tableName}</div></div>
                      <div class="k-item-actions"><span class="item-time">${formatTime(item.createdAt)}</span><button class="mini-pass-btn" data-item-approve="${tableId}|${item.id}|${unitKey}">✔</button></div>
                    </article>`).join('') || '<div class="small">Bekleyen yok.</div>'}
                </div>
              </section>
              <section class="kitchen-order-col">
                <div class="section-head compact-head"><div><h3>Hazır</h3></div></div>
                <div class="order-stream">
                  ${readyItems.map(({tableName,item,unitKey}) => `
                    <article class="order-stream-item item-ready" data-unit-key="${unitKey}">
                      <div><strong>${item.name}</strong><div class="small">${tableName}</div></div>
                      <span class="item-time">${formatTime(item.createdAt)}</span>
                    </article>`).join('') || '<div class="small">Hazır yok.</div>'}
                </div>
              </section>
            </div>
          `}
        </section>
      </main>

      <aside class="drawer drawer-left ${ui.historyDrawerOpen ? 'mounted' : ''}" id="history-drawer">
        <div class="drawer-head">
          <div><h3>Rapor</h3></div>
          <button class="icon-btn close-btn" id="close-history">×</button>
        </div>
        <div class="drawer-body">
          <div class="report-grid">
            ${state.history.map(h => `
              <article class="report-box" data-history="${h.id}">
                <strong>${h.tableName}</strong>
                <div class="amount">${money(h.total)}</div>
                <div class="small">${formatTime(h.paidAt)} · ${h.orderType === 'paket' ? '🛍️ Paket' : '🪑 Masa'}</div>
          ${h.discount ? `<div class="small">İndirim: -${money(h.discount)}</div>` : ''}
                ${h.discount ? `<div class="small">İndirim: -${money(h.discount)}</div>` : ''}
              </article>
            `).join('') || '<div class="small">Henüz kapanan masa yok.</div>'}
          </div>
          ${ui.selectedHistoryId ? renderHistoryDetail(ui.selectedHistoryId) : ''}
        </div>
      </aside>
    </div>
  `;
  bindSidebarNav();
  document.getElementById('kitchen-mode-table')?.addEventListener('click', () => { ui.kitchenMode = 'table'; render(); });
  document.getElementById('kitchen-mode-order')?.addEventListener('click', () => { ui.kitchenMode = 'order'; render(); });
  document.getElementById('kitchen-mode-paket')?.addEventListener('click', () => { ui.kitchenMode = 'paket'; render(); });
  document.getElementById('toggle-kitchen-sound')?.addEventListener('click', () => { ui.kitchenSound = !ui.kitchenSound; render(); });
  document.getElementById('close-history')?.addEventListener('click', toggleHistoryDrawer);
  document.querySelectorAll('[data-history]').forEach(card => card.addEventListener('click', () => {
    ui.selectedHistoryId = ui.selectedHistoryId === card.dataset.history ? null : card.dataset.history;
    refreshHistoryDrawerOnly();
  }));
  document.querySelectorAll('[data-approve]').forEach(btn => btn.addEventListener('click', () => approveKitchen(btn.dataset.approve)));
  document.querySelectorAll('[data-item-approve]').forEach(btn => btn.addEventListener('click', () => {
    const raw = btn.dataset.itemApprove;
    let tableId = raw.split('|')[0];
    const itemId = raw.split('|')[1];
    const t = getTable(tableId);
    if (t) approveKitchenItem(t.id, itemId);
  }));
  animateVisibleDrawers();
}

function renderAdminView() {
  const report = computeReport();
  const discountTotal = getTodayDiscountTotal();
  const hourlySales = buildHourlySales();
  const topProducts = buildTopProducts();
  const occupancy = getTableOccupancy();
  const discountByItem = buildDiscountByItem();
  const cashoutData = buildCashoutCategoryData();
  const totalCashout = (state.cashouts || []).reduce((a, c) => a + Number(c.amount || 0), 0);
  const expectedCash = Math.max(0, report.cash - totalCashout);
  const archiveSearch = String(ui.adminArchiveSearch || '').trim().toLowerCase();
  const filteredArchiveDays = archiveDays.filter(day => {
    if (!archiveSearch) return true;
    const businessDay = String(day.businessDayId || '').toLowerCase();
    const pretty = formatBusinessDay(day.businessDayId).toLowerCase();
    const fullDate = formatDate(day.date).toLowerCase();
    const dateObj = new Date(day.date || day.closedAt || Date.now());
    const monthYear = `${dateObj.getMonth()+1},${dateObj.getFullYear()}`;
    const monthYearDot = `${dateObj.getMonth()+1}.${dateObj.getFullYear()}`;
    const year = `${dateObj.getFullYear()}`;
    return [businessDay, pretty, fullDate, monthYear, monthYearDot, year].some(v => String(v).includes(archiveSearch));
  });
  const archiveTarget = filteredArchiveDays.find(d => d.id === ui.adminSelectedArchiveId) || filteredArchiveDays[0] || archiveDays[0];
  const paketStats = getTodayPackageStats();
  const adminSections = [
    ['Genel Durum','📊'],
    ['Geçmiş Satışlar','📅'],
    ['Ürün Analizi','📈'],
    ['İndirimler','🎁'],
    ['Kasa Çıkışı','💸'],
    ['Personel','👤'],
    ['Ayarlar','⚙️'],
  ];

  appRoot.innerHTML = `
    <div class="sidebar-layout admin-shell">
      <aside class="sidebar">
        <div class="brand-panel">
          <div class="brand-logo-wrap"><img src="logo.jpeg" alt="Zee Cafe" /></div>
          <div>
            <div class="brand-kicker">Yönetici Paneli</div>
            <div class="brand-title">Zee Cafe</div>
          </div>
        </div>
        <div class="nav-stack">
          ${adminSections.map(([label, icon]) => `
            <button class="glass-btn nav-btn ${ui.activeAdminSection === label ? 'active' : ''}" data-admin-section="${label}">${icon} ${label}</button>
          `).join('')}
        </div>
        <button class="glass-btn nav-btn fullscreen-btn" id="toggle-fullscreen">⛶ Tam Ekran</button>
        <button class="glass-btn nav-btn admin-close-day" id="close-day">🌙 Günü Kapat</button>
        <button class="ghost-btn nav-btn logout-glass-btn" id="logout-btn">❌ Çıkış</button>
      </aside>

      <main class="workspace admin-workspace">
        ${ui.activeAdminSection === 'Genel Durum' ? `
          <section class="main-card floor-card admin-panel-card">
            <div class="page-head admin-head">
              <div class="eyebrow">Genel Bakış</div>
              <h2>Bugünkü Durum</h2>
            </div>
            <div class="metric-grid admin-metric-grid">
              <div class="metric-card neon-violet"><span>💰 Bugünkü Satış</span><strong>${money(report.totalSales)}</strong></div>
              <div class="metric-card neon-blue"><span>🧾 Sipariş Sayısı</span><strong>${report.totalOrders}</strong></div>
              <div class="metric-card neon-green"><span>💳 Kart / 💵 Nakit</span><strong>${money(report.card)} / ${money(report.cash)}</strong></div>
              <div class="metric-card neon-orange"><span>🎁 İndirim</span><strong>-${money(discountTotal)}</strong></div>
              <div class="metric-card neon-pink"><span>🛍️ Paket</span><strong>${paketStats.count} / ${money(paketStats.total)}</strong></div>
            </div>
            <div class="admin-two-col">
              <article class="summary-card chart-card">
                <div class="history-top"><strong>Satış Saatleri</strong><span>Bugün</span></div>
                <div class="mini-bars">${renderMiniBars(hourlySales)}</div>
              </article>
              <article class="summary-card chart-card">
                <div class="history-top"><strong>En Çok Satanlar</strong><span>İlk 8</span></div>
                <div class="mini-bars">${renderMiniBars(topProducts.map(i => ({label: i.name, value: i.count})), 'value')}</div>
              </article>
            </div>
            <div class="admin-two-col">
              <article class="summary-card occupancy-card">
                <div class="history-top"><strong>Masa Yoğunluğu</strong><span>${occupancy.active}/${occupancy.total}</span></div>
                <div class="occupancy-ring"><span>${occupancy.percent}%</span></div>
                <div class="small">Aktif masalar şu an toplam alanın ${occupancy.percent}% kısmını dolduruyor.</div>
              </article>
              <article class="summary-card chart-card">
                <div class="history-top"><strong>Canlı Özet</strong><span>Bugün</span></div>
                <div class="admin-stat-list">
                  <div class="admin-stat-line"><span>🍳 Ort. Hazırlanma</span><strong>${report.avgPrep} dk</strong></div>
                  <div class="admin-stat-line"><span>🎁 İndirimli İşlem</span><strong>${state.todaysPayments.filter(p => Number(p.discount || 0) > 0).length}</strong></div>
                  <div class="admin-stat-line"><span>💸 Kasa Çıkışı</span><strong>${money(totalCashout)}</strong></div>
                  <div class="admin-stat-line"><span>🧮 Beklenen Nakit</span><strong>${money(expectedCash)}</strong></div>
                </div>
              </article>
            </div>
          </section>
        ` : ''}

        ${ui.activeAdminSection === 'Geçmiş Satışlar' ? `
          <section class="main-card floor-card admin-panel-card">
            <div class="page-head admin-head">
              <div class="eyebrow">Arşiv</div>
              <h2>Geçmiş Satışlar</h2>
            </div>
            <div class="admin-two-col archive-layout">
              <div class="admin-list-col">
                <div class="admin-inline-form" style="margin-bottom:12px;"><input class="input" id="archive-search" placeholder="📅 Tarih / ay / yıl ara (örn: 4,2026)" value="${ui.adminArchiveSearch || ''}" /></div>
                <div class="report-grid admin-archive-grid">
                  ${filteredArchiveDays.map(day => `
                    <article class="report-box ${archiveTarget?.id === day.id ? 'active-archive' : ''}" data-archive-select="${day.id}">
                      <strong>${formatBusinessDay(day.businessDayId) || formatDate(day.date)}</strong>
                      <div class="amount">${money(day.total)}</div>
                      <div class="small">${day.summary?.totalOrders || 0} sipariş</div>
                      <div class="small">💳 ${money(day.summary?.card || 0)} · 💵 ${money(day.summary?.cash || 0)}</div>
                      <div class="small">🛍️ ${(day.payments || []).filter(p => p.orderType === 'paket').length} paket</div>
                    </article>
                  `).join('') || '<div class="empty-state">Eşleşen geçmiş satış yok.</div>'}
                </div>
              </div>
              <div class="admin-detail-col">${renderArchiveDetail(archiveTarget?.id)}</div>
            </div>
          </section>
        ` : ''}

        ${ui.activeAdminSection === 'Ürün Analizi' ? `
          <section class="main-card floor-card admin-panel-card">
            <div class="page-head admin-head">
              <div class="eyebrow">Ürünler</div>
              <h2>Ürün Analizi</h2>
            </div>
            <div class="admin-two-col">
              <article class="summary-card chart-card">
                <div class="history-top"><strong>En Çok Satanlar</strong><span>Bugün</span></div>
                <div class="mini-bars tall">${renderMiniBars(topProducts.map(i => ({label: i.name, value: i.count})), 'value')}</div>
              </article>
              <article class="summary-card chart-card">
                <div class="history-top"><strong>Ürün Listesi</strong><span>Detay</span></div>
                <div class="report-list">
                  ${topProducts.map((item, idx) => `
                    <div class="report-item">
                      <div class="history-top"><strong>${idx+1}. ${item.name}</strong><span>${item.count} adet</span></div>
                      <div class="small">Toplam satış içindeki payı yaklaşık %${report.totalOrders ? Math.max(1, Math.round((item.count / topProducts.reduce((a,b)=>a+b.count,0))*100)) : 0}</div>
                    </div>
                  `).join('') || '<div class="empty-state">Henüz ürün satışı yok.</div>'}
                </div>
              </article>
            </div>
          </section>
        ` : ''}

        ${ui.activeAdminSection === 'İndirimler' ? `
          <section class="main-card floor-card admin-panel-card">
            <div class="page-head admin-head">
              <div class="eyebrow">Kontrol</div>
              <h2>İndirimler</h2>
            </div>
            <div class="metric-grid admin-metric-grid two-wide">
              <div class="metric-card neon-orange"><span>🎁 Toplam İndirim</span><strong>-${money(discountTotal)}</strong></div>
              <div class="metric-card neon-blue"><span>🧾 İndirimli İşlem</span><strong>${state.todaysPayments.filter(p => Number(p.discount || 0) > 0).length}</strong></div>
            </div>
            <div class="admin-two-col">
              <article class="summary-card chart-card">
                <div class="history-top"><strong>Ürüne Göre İndirim</strong><span>Bugün</span></div>
                <div class="mini-bars">${renderMiniBars(discountByItem)}</div>
              </article>
              <article class="summary-card chart-card">
                <div class="history-top"><strong>İndirim Kayıtları</strong><span>Detay</span></div>
                <div class="report-list">
                  ${state.todaysPayments.filter(p => Number(p.discount || 0) > 0).map(p => `
                    <div class="report-item">
                      <div class="history-top"><strong>${p.tableName}</strong><span>${formatTime(p.paidAt)}</span></div>
                      <div class="small">Toplam: ${money(p.originalTotal || p.total)} · Ödenen: ${money(p.total)}</div>
                      <div class="small">🎁 İndirim: -${money(p.discount)}</div>
                    </div>
                  `).join('') || '<div class="empty-state">Bugün indirim yok.</div>'}
                </div>
              </article>
            </div>
          </section>
        ` : ''}

        ${ui.activeAdminSection === 'Kasa Çıkışı' ? `
          <section class="main-card floor-card admin-panel-card">
            <div class="page-head admin-head">
              <div class="eyebrow">Kasa</div>
              <h2>Kasa Çıkışı</h2>
            </div>
            <div class="metric-grid admin-metric-grid two-wide">
              <div class="metric-card neon-red"><span>💸 Toplam Gider</span><strong>${money(totalCashout)}</strong></div>
              <div class="metric-card neon-green"><span>🧮 Beklenen Nakit</span><strong>${money(expectedCash)}</strong></div>
            </div>
            <div class="admin-two-col">
              <article class="summary-card chart-card">
                <div class="history-top"><strong>Gider Kategorileri</strong><span>Bugün</span></div>
                <div class="mini-bars">${renderMiniBars(cashoutData.map(i => ({label: i.name, value: i.amount}))) || '<div class="empty-state">Henüz kasa çıkışı yok.</div>'}</div>
              </article>
              <article class="summary-card chart-card">
                <div class="history-top"><strong>Çıkış Listesi</strong><span><button class="primary-btn compact-btn" id="toggle-cashout-form">➕ Gider Ekle</button></span></div>
                ${ui.showCashoutForm ? `
                  <div class="admin-inline-form">
                    <input class="input" id="cashout-amount" type="number" placeholder="Tutar" />
                    <select class="input" id="cashout-category">
                      <option>Malzeme</option><option>Market</option><option>Temizlik</option><option>Personel</option><option>Diğer</option>
                    </select>
                    <input class="input" id="cashout-note" placeholder="Açıklama" />
                    <button class="primary-btn" id="save-cashout">💸 Kaydet</button>
                  </div>
                ` : ''}
                <div class="report-list">
                  ${(state.cashouts || []).map(c => `
                    <div class="report-item">
                      <div class="history-top"><strong>${money(c.amount)}</strong><span>${formatTime(c.createdAt)}</span></div>
                      <div class="small">${c.category} · ${c.note || 'Açıklama yok'}</div>
                    </div>
                  `).join('') || '<div class="empty-state">Henüz kasa çıkışı yok.</div>'}
                </div>
              </article>
            </div>
          </section>
        ` : ''}

        ${ui.activeAdminSection === 'Personel' ? `
          <section class="main-card floor-card admin-panel-card">
            <div class="page-head admin-head">
              <div class="eyebrow">Takım</div>
              <h2>Personel</h2>
            </div>
            <div class="admin-two-col">
              <article class="summary-card chart-card">
                <div class="history-top"><strong>Çalışanlar</strong><span>${users.filter(u => u.role === 'personel').length} kişi</span></div>
                <div class="report-list">
                  ${users.filter(u => u.role === 'personel').map(u => `
                    <div class="report-item">
                      <div class="history-top"><strong>${u.name}</strong><span>${u.username}</span></div>
                      <div class="payment-row admin-pass-row">
                        <input class="input" data-user-pass="${u.username}" placeholder="Yeni şifre" />
                        <button class="glass-btn" data-update-user="${u.username}">💾 Kaydet</button><button class="ghost-btn cancel-btn" data-delete-user="${u.username}">🗑️ Sil</button>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </article>
              <article class="summary-card chart-card">
                <div class="history-top"><strong>Yeni Personel</strong><span>Hızlı ekle</span></div>
                <div class="admin-inline-form stack">
                  <input class="input" id="new-name" placeholder="İsim" />
                  <input class="input" id="new-user" placeholder="Username" />
                  <input class="input" id="new-pass" placeholder="Password" />
                  <button class="primary-btn" id="add-user">➕ Personel Ekle</button>
                </div>
              </article>
            </div>
          </section>
        ` : ''}

        ${ui.activeAdminSection === 'Ayarlar' ? `
          <section class="main-card floor-card admin-panel-card">
            <div class="page-head admin-head">
              <div class="eyebrow">Sistem</div>
              <h2>Ayarlar</h2>
            </div>
            <div class="admin-two-col">
              <article class="summary-card chart-card">
                <div class="history-top"><strong>Yönetici Şifresi</strong><span>Güvenlik</span></div>
                <div class="admin-inline-form stack">
                  <input class="input" id="admin-old" placeholder="Eski şifre" />
                  <input class="input" id="admin-new" placeholder="Yeni şifre" />
                  <button class="primary-btn" id="change-admin-pass">🔐 Şifreyi Güncelle</button>
                </div>
              </article>
              <article class="summary-card chart-card">
                <div class="history-top"><strong>Sistem Notu</strong><span>Zee Cafe</span></div>
                <div class="small">Bu panel sade bırakıldı. Gerekirse sonraki sürümde masa düzeni, ses ve tema ayarları eklenebilir.</div>
              </article>
            </div>
          </section>
        ` : ''}
      </main>
    </div>
  `;
  bindAdminEvents();
}

function renderPaymentModal() {
  if (!ui.paymentModalOpen) return '';
  const table = getTable(ui.paymentModalOpen);
  const paid = getPaidNetTotal(table);
  const discount = getAllDiscountTotal(table);
  const remaining = getRemainingBalance(table);
  return `
    <div class="modal-overlay show" id="payment-modal">
      <div class="modal-card">
        <div class="section-head compact-head"><div><h3>${table.name} Hesabı</h3></div></div>
        <div class="summary-card">
          <div class="summary-row"><span>Toplam</span><strong>${money(table.total)}</strong></div>
          <div class="summary-row"><span>Ödenen</span><strong>${money(paid)}</strong></div>
          <div class="summary-row"><span>İndirim</span><strong>-${money(discount)}</strong></div>
          <div class="summary-row"><span>Kalan</span><strong>${money(remaining)}</strong></div>
        </div>
        ${table.splits.length ? `<div class="history-detail-list" style="margin-top:12px;">${table.splits.map(s => `<div class="split-line"><span>${s.method}${s.discount ? ` • İndirim -${money(s.discount)}` : ''}</span><strong>${money(s.amount)}</strong></div>`).join('')}</div>` : ''}
        <div class="payment-row" style="margin-top:16px;">
          <button class="glass-btn gift-btn" id="open-payment-discount">🎁 İndirim</button>
          <button class="payment-btn cash-btn" data-close-table="Nakit">💵 Nakit</button>
          <button class="payment-btn card-btn" data-close-table="Kart">💳 Kart</button>
          <button class="glass-btn split-btn" id="open-split-from-payment">🧾 Ayrı Ödeme</button>
        </div>
        ${ui.showPaymentDiscountInline ? `<div class="payment-row" style="margin-top:12px;"><input class="input" id="payment-discount-amount" type="number" placeholder="İndirim tutarı" value="${table.discountTotal || ''}" /><button class="primary-btn" id="save-payment-discount">✨ Uygula</button></div>` : ''}
        <div class="payment-row" style="margin-top:16px;">
          <button class="ghost-btn cancel-btn" id="close-payment">Vazgeç</button>
          ${remaining <= 0 ? '<button class="primary-btn" id="confirm-paid-close">✅ Onayla</button>' : ''}
        </div>
      </div>
    </div>
  `;
}

function renderSplitModal() {
  if (!ui.splitModalOpen) return '';
  const table = getTable(ui.splitModalOpen);
  const unpaidUnits = getPaymentUnitRows(table);
  const calc = calculateSplitSelection(table);
  return `
    <div class="modal-overlay show" id="split-modal">
      <div class="modal-card split-big-card">
        <div class="section-head"><div><h3>Ayrı Ödeme</h3><p>${table.name}</p></div></div>
        <div class="split-item-grid">
          ${unpaidUnits.map(unit => `
            <button class="split-item-card ${ui.selectedPaymentItems.includes(unit.key) ? 'selected' : ''}" data-toggle-pay-item="${unit.key}">
              <div><strong>${unit.name}</strong>${unit.note ? `<div class="item-note">${unit.note}</div>` : ''}</div>
              <div>${money(unit.price)}</div>
            </button>`).join('') || '<div class="small">Ödenecek ürün kalmadı.</div>'}
        </div>
        <div class="summary-card" style="margin-top:16px;">
          <div class="summary-row"><span>Seçilen / Girilen</span><strong id="split-subtotal">${money(calc.subtotal)}</strong></div>
          <div class="summary-row"><span>İndirim</span><strong id="split-discount">-${money(calc.discount)}</strong></div>
          <div class="summary-row"><span>Net Tutar</span><strong id="split-final">${money(calc.finalTotal)}</strong></div>
        </div>
        <div class="payment-row" style="margin-top:12px;">
          <input class="input" id="split-manual-amount" type="number" placeholder="Veya tutar yaz" value="${ui.splitManualAmount || ''}" />
        </div>
        <div class="small" style="margin-top:8px;">Ürün seçebilir veya direkt tutar yazabilirsin.</div>
        <div class="payment-row" style="margin-top:16px;">
          <button class="glass-btn gift-btn" id="open-discount-inline">🎁 İndirim</button>
          <button class="payment-btn cash-btn" id="split-pay-cash">💵 Nakit</button>
          <button class="payment-btn card-btn" id="split-pay-card">💳 Kart</button>
        </div>
        ${ui.showDiscountInline ? `<div class="payment-row" style="margin-top:12px;"><input class="input" id="discount-amount" type="number" placeholder="İndirim tutarı" value="${ui.paymentDiscount || ''}" /><button class="primary-btn" id="save-discount-inline">✨ Uygula</button></div>` : ''}
        <div class="payment-row" style="margin-top:16px;"><button class="ghost-btn cancel-btn" id="close-split">Vazgeç</button></div>
      </div>
    </div>
  `;
}

function refreshSplitModalOnly() {
  const current = document.getElementById('split-modal');
  if (!current || !ui.splitModalOpen) return render();
  const host = current.parentElement;
  current.outerHTML = renderSplitModal().replace(/^\s*/, '');
  bindSplitModalEvents();
}

function bindPersonelEvents() {
  bindSidebarNav();
  document.getElementById('close-history')?.addEventListener('click', toggleHistoryDrawer);
  document.getElementById('close-order')?.addEventListener('click', closeOrderDrawer);
  document.querySelectorAll('[data-table]').forEach(card => card.addEventListener('click', () => {
    if (Date.now() < (ui.tableClickLockUntil || 0)) return;
    ui.tableClickLockUntil = Date.now() + 180;
    openOrderDrawer(card.dataset.table);
  }));
  document.querySelectorAll('[data-history]').forEach(card => card.addEventListener('click', () => {
    ui.selectedHistoryId = ui.selectedHistoryId === card.dataset.history ? null : card.dataset.history;
    refreshHistoryDrawerOnly();
  }));
  bindOrderDrawerInnerEvents();
  document.removeEventListener('click', handleGlobalOutsideClick, true);
  document.addEventListener('click', handleGlobalOutsideClick, true);
  bindPackageModalEvents();
  bindTransferEvents();
  bindPaymentModalEvents();
  bindSplitModalEvents();
}

function bindOnce(el, key, event, handler) {
  if (!el || el.dataset[key] === '1') return;
  el.dataset[key] = '1';
  el.addEventListener(event, handler);
}

function bindOrderDrawerInnerEvents() {
  bindOnce(document.getElementById('close-order'), 'boundCloseOrder', 'click', closeOrderDrawer);
  bindOnce(document.getElementById('open-transfer-table'), 'boundOpenTransfer', 'click', () => openTransferTablePicker(orderDraft.tableId));
  document.querySelectorAll('[data-add-item]').forEach(btn => bindOnce(btn, 'boundAddItem', 'click', () => addMenuItem(btn.dataset.addItem)));
  document.querySelectorAll('[data-cat]').forEach(btn => bindOnce(btn, 'boundCat', 'click', () => { ui.activeCategory = btn.dataset.cat; ui.search = ''; renderOrderDrawerOnly(); }));
  bindOnce(document.getElementById('menu-search'), 'boundSearch', 'input', (e) => { ui.search = e.target.value; refreshOrderEditorPanels(true); });
  document.querySelectorAll('[data-qty]').forEach(btn => bindOnce(btn, 'boundQty', 'click', () => updateDraftQty(btn.dataset.itemId, btn.dataset.qty === 'up' ? 1 : -1)));
  document.querySelectorAll('[data-note-for]').forEach(el => bindOnce(el, 'boundNote', 'input', () => updateDraftNote(el.dataset.noteFor, el.value)));
  bindOnce(document.getElementById('add-extra-charge'), 'boundExtraCharge', 'click', addExtraChargeToDraft);
  bindOnce(document.getElementById('submit-order'), 'boundSubmitOrder', 'click', submitOrder);
  bindOnce(document.getElementById('open-payment-from-drawer'), 'boundOpenPayment', 'click', () => openPaymentModal(orderDraft.tableId));
  bindOnce(document.getElementById('edit-existing-order'), 'boundEditOrder', 'click', () => switchOrderMode('edit'));
  bindOnce(document.getElementById('add-more-order'), 'boundAddMoreOrder', 'click', () => switchOrderMode('edit'));
  bindOnce(document.getElementById('back-to-review'), 'boundBackReview', 'click', () => switchOrderMode('review'));
}



function handleGlobalOutsideClick(event) {
  if (!ui.orderDrawerOpen || ui.paymentModalOpen || ui.splitModalOpen || ui.transferTableOpen) return;
  const target = event.target;
  if (target.closest('#order-drawer') || target.closest('[data-table]') || target.closest('.sidebar') || target.closest('#history-drawer') || target.closest('.modal-card') || target.closest('.modal-backdrop')) return;
  closeOrderDrawer();
}

function bindPackageModalEvents() {
  document.getElementById('close-package-picker')?.addEventListener('click', () => { ui.packagePickerOpen = false; render(); });
  document.querySelector('[data-close-package]')?.addEventListener('click', () => { ui.packagePickerOpen = false; render(); });
  document.querySelectorAll('[data-open-package]').forEach(btn => btn.addEventListener('click', () => { ui.packagePickerOpen = false; openOrderDrawer(btn.dataset.openPackage); }));
}

function bindTransferEvents() {
  document.getElementById('close-transfer')?.addEventListener('click', closeTransferTablePicker);
  document.querySelector('[data-close-transfer]')?.addEventListener('click', closeTransferTablePicker);
  document.querySelectorAll('[data-transfer-target]').forEach(btn => btn.addEventListener('click', () => {
    transferTableData(ui.transferSourceTableId, btn.dataset.transferTarget);
  }));
}

function bindPaymentModalEvents() {
  document.getElementById('close-payment')?.addEventListener('click', closePaymentModal);
  document.getElementById('open-split-from-payment')?.addEventListener('click', () => openSplitModal(ui.paymentModalOpen));
  document.getElementById('open-payment-discount')?.addEventListener('click', () => { ui.showPaymentDiscountInline = !ui.showPaymentDiscountInline; render(); });
  document.getElementById('save-payment-discount')?.addEventListener('click', () => setWholeTableDiscount(document.getElementById('payment-discount-amount').value));
  document.getElementById('confirm-paid-close')?.addEventListener('click', () => {
    const ok = confirm('Hesap kapatılsın mı?');
    if (!ok) return;
    const table = getTable(ui.paymentModalOpen);
    const lastMethod = table?.splits?.length ? table.splits[table.splits.length - 1].method : 'Kart';
    closeTable(ui.paymentModalOpen, lastMethod);
  });
  document.querySelectorAll('[data-close-table]').forEach(btn => btn.addEventListener('click', () => {
    const ok = confirm('Hesap kapatılsın mı?');
    if (ok) closeTable(ui.paymentModalOpen, btn.dataset.closeTable);
  }));
}

function bindSplitModalEvents() {
  document.getElementById('close-split')?.addEventListener('click', closeSplitModal);
  document.querySelectorAll('[data-toggle-pay-item]').forEach(btn => btn.addEventListener('click', () => togglePaymentItem(btn.dataset.togglePayItem)));
  document.getElementById('open-discount-inline')?.addEventListener('click', () => { ui.showDiscountInline = !ui.showDiscountInline; refreshSplitModalOnly(); });
  document.getElementById('save-discount-inline')?.addEventListener('click', () => setPaymentDiscount(document.getElementById('discount-amount').value));
  document.getElementById('split-manual-amount')?.addEventListener('input', (e) => setSplitManualAmount(e.target.value));
  document.getElementById('split-pay-cash')?.addEventListener('click', () => saveSplitItemsPayment(ui.splitModalOpen, 'Nakit'));
  document.getElementById('split-pay-card')?.addEventListener('click', () => saveSplitItemsPayment(ui.splitModalOpen, 'Kart'));
}

function bindAdminEvents() {
  document.getElementById('logout-btn')?.addEventListener('click', logout);
  document.getElementById('toggle-fullscreen')?.addEventListener('click', toggleFullscreen);
  document.querySelectorAll('[data-admin-section]').forEach(btn => btn.addEventListener('click', () => { ui.activeAdminSection = btn.dataset.adminSection; render(); }));
  document.getElementById('close-day')?.addEventListener('click', () => {
    const ok = confirm('Bugünü kapatmak istediğinize emin misiniz?\nBu işlemden sonra gün arşivlenecektir.');
    if (ok) closeDay();
  });
  document.getElementById('toggle-cashout-form')?.addEventListener('click', () => { ui.showCashoutForm = !ui.showCashoutForm; render(); });
  document.getElementById('save-cashout')?.addEventListener('click', () => addCashout(document.getElementById('cashout-amount').value, document.getElementById('cashout-category').value, document.getElementById('cashout-note').value.trim()));
  document.getElementById('add-user')?.addEventListener('click', () => addUser(
    document.getElementById('new-name').value.trim(),
    document.getElementById('new-user').value.trim(),
    document.getElementById('new-pass').value.trim(),
  ));
  document.querySelectorAll('[data-update-user]').forEach(btn => btn.addEventListener('click', () => {
    const input = document.querySelector(`[data-user-pass="${btn.dataset.updateUser}"]`);
    updateUserPassword(btn.dataset.updateUser, input.value.trim());
  }));
  document.querySelectorAll('[data-delete-user]').forEach(btn => btn.addEventListener('click', () => {
    const ok = confirm('Bu personel silinsin mi?');
    if (!ok) return;
    users = users.filter(u => u.username !== btn.dataset.deleteUser);
    saveAll();
    render();
    showToast('Personel silindi');
  }));
  document.getElementById('archive-search')?.addEventListener('input', (e) => {
    ui.adminArchiveSearch = e.target.value;
    ui.adminSelectedArchiveId = null;
    render();
  });
  document.getElementById('change-admin-pass')?.addEventListener('click', () => changeAdminPassword(
    document.getElementById('admin-old').value.trim(),
    document.getElementById('admin-new').value.trim(),
  ));
  document.querySelectorAll('[data-archive-select]').forEach(card => card.addEventListener('click', () => {
    ui.adminSelectedArchiveId = card.dataset.archiveSelect;
    render();
  }));
}


function tickStatuses() {
  let changed = false;
  const checkEntity = (table) => {
    if (!table.items?.length || table.status !== 'yellow') return;
    const beforeDue = table.delayDueAt;
    if (!hasDelayExpired(table)) {
      if (beforeDue !== table.delayDueAt) changed = true;
      return;
    }
    table.status = 'red';
    table.label = 'Gecikti';
    changed = true;
    if (!table.notifiedDelayed) {
      beep('delay');
      table.notifiedDelayed = true;
    }
  };
  state.tables.forEach(checkEntity);
  (state.packages || []).forEach(checkEntity);
  if (changed) { saveAll(); render(); }
}

function applyRemotePayload(payload) {
  if (!payload?.state?.tables?.length) {
    console.warn('[ZeeCafe] invalid server payload ignored');
    return;
  }

  // v49: Server source of truth.
  // Any valid Firestore snapshot replaces local state. localStorage is only a backup cache.
  state = normalizeStateShape(payload.state);
  state.packages = (state.packages || []).map(p => ({ paymentDone: false, paymentSettledAt: null, paymentRecordId: null, ...p }));
  state.tables.forEach(protectFreshDelayStatus);
  (state.packages || []).forEach(protectFreshDelayStatus);

  if (Array.isArray(payload.users) && payload.users.length) users = payload.users;
  if (Array.isArray(payload.archiveDays)) archiveDays = payload.archiveDays;

  persistSnapshotToStorage({ state: clone(state), users: clone(users), archiveDays: clone(archiveDays) });
  render();
}

function saveCrashBackup(reason = 'unknown') {
  try {
    const payload = {
      reason,
      savedAt: nowIso(),
      state: clone(state),
      users: clone(users),
      archiveDays: clone(archiveDays)
    };
    safeSetStorage(CRASH_BACKUP_KEY, payload);
    persistSnapshotToStorage(payload, { backupOnly: true });
  } catch (error) {
    console.error('[ZeeCafe] crash backup failed:', error);
  }
}

window.addEventListener('error', (event) => {
  saveCrashBackup(event?.message || 'window-error');
});

window.addEventListener('unhandledrejection', (event) => {
  saveCrashBackup(event?.reason?.message || 'unhandled-rejection');
});

window.addEventListener('beforeunload', () => {
  saveCrashBackup('beforeunload');
});

window.addEventListener('storage', (event) => {
  if ([STORAGE_KEY, USERS_KEY, DAY_ARCHIVE_KEY].includes(event.key)) {
    state = loadState();
    users = loadUsers();
    archiveDays = loadArchive();
    render();
  }
});

window.addEventListener('online', () => showToast('Bağlantı geri geldi'));
window.addEventListener('offline', () => showToast('Bağlantı koptu, yerel mod devam ediyor'));

function render() {
  if (!session) { updateBodyScrollLock(); return renderLogin(); }
  let result;
  if (session.role === 'admin') result = renderAdminView();
  else {
    if (!session.view) session.view = 'tables';
    result = session.view === 'kitchen' ? renderKitchenView() : renderPersonelView();
  }
  updateBodyScrollLock();
  return result;
}

setInterval(tickStatuses, 5000);
initCloudSync({ onRemote: applyRemotePayload, getLocal: () => ({ state, users, archiveDays }) });
render();
