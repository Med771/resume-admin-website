/**
 * Конфиг бэкенда через POST /api/config, все API через /api/backend (прокси).
 */
function $(sel, root) {
  return (root || document).querySelector(sel);
}

const UUID_EX = '00000000-0000-0000-0000-000000000001';

const B = {
  filterStudent: {
    findString: null,
    course: [],
    busyness: [],
    bornBefore: null,
    bornAfter: null,
    skillsIds: [],
    specialitiesIds: [],
  },
  filterRequest: { results: [], recruiterId: null, studentId: null },
  filterCompany: { name: null },
  filterEducation: { ids: [], institution: null, additionalInfo: null, webUrl: null },
  filterExperience: { studentId: null, companyId: null },
  filterInstitution: { studentId: null, educationId: null },
  filterPortfolio: { studentId: null },
  filterRecruiter: { name: null },
  filterSkill: { name: null },
  filterSpeciality: { name: null },
  filterUser: { username: null },
  addStudent: {
    city: '',
    hhLink: '',
    birthDate: '2000-01-01',
    bio: '',
    course: 'FIRST',
    busyness: 'FREE',
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    telegramUsername: '',
    specialityId: 1,
    skillsIds: [],
  },
  addRequest: {
    companyName: '',
    firstName: '',
    lastName: '',
    email: '',
    phoneNumber: '',
    telegramUsername: '',
    studentId: UUID_EX,
  },
  addCompany: { name: '' },
  updateCompany: { name: '' },
  addEducation: { institution: '', additionalInfo: '', webUrl: '' },
  updateEducation: { institution: '', additionalInfo: '', webUrl: '' },
  addExperience: {
    companyId: 1,
    studentId: UUID_EX,
    position: '',
    additionalInfo: '',
    startDate: '2020-01-01',
    endDate: null,
  },
  updateExperience: {
    companyId: 1,
    studentId: UUID_EX,
    position: '',
    additionalInfo: '',
    startDate: '2020-01-01',
    endDate: null,
  },
  addInstitution: { educationId: 1, studentId: UUID_EX, startYear: 2020, endYear: 2024 },
  updateInstitution: { educationId: 1, studentId: UUID_EX, startYear: 2020, endYear: 2024 },
  addPortfolio: {
    name: '',
    link: '',
    additionalInfo: '',
    studentId: UUID_EX,
  },
  addSkill: { name: '' },
  updateSkill: { name: '' },
  addSpeciality: { name: '' },
  updateSpeciality: { name: '' },
  addUser: { name: '', username: '', password: '' },
  syncUpdate: { userId: '', type: 'TELEGRAM' },
  updateTelegram: {
    chatId: '',
    result: 'IN_PROGRESS',
    hasRecruiterMessage: false,
    hasStudentMessage: false,
    studentResponseText: '',
  },
};

function j(obj) {
  return JSON.stringify(obj, null, 2);
}

/**
 * @typedef {Object} Ep
 * @property {string} id
 * @property {string} label
 * @property {string} method
 * @property {string} pathTemplate
 * @property {string[]} [pathKeys]
 * @property {string} [query]
 * @property {string|null} [bodyKey] — ключ из B или null
 * @property {boolean} [noBody]
 * @property {boolean} [multipart]
 */

/** @type {{ group: string, items: Ep[] }[]} */
const CATALOG = [
  {
    group: 'Auth',
    items: [
      { id: 'auth-login', label: 'POST /auth/login', method: 'POST', pathTemplate: '/auth/login', bodyKey: null, noBody: false, customBody: j({ username: '', password: '' }) },
      { id: 'auth-refresh', label: 'POST /auth/refresh', method: 'POST', pathTemplate: '/auth/refresh', noBody: true },
      { id: 'auth-logout', label: 'POST /auth/logout', method: 'POST', pathTemplate: '/auth/logout', noBody: true },
    ],
  },
  {
    group: 'Main',
    items: [
      { id: 'main-status', label: 'GET /main/status', method: 'GET', pathTemplate: '/main/status' },
      { id: 'main-photo', label: 'GET /main/photo/{image_path}', method: 'GET', pathTemplate: '/main/photo/{image_path}', pathKeys: ['image_path'] },
    ],
  },
  {
    group: 'Student',
    items: [
      { id: 'student-get', label: 'GET /student/{id}', method: 'GET', pathTemplate: '/student/{id}', pathKeys: ['id'] },
      { id: 'student-cards', label: 'POST /student/cardsFilter', method: 'POST', pathTemplate: '/student/cardsFilter', query: 'page=0&size=20', bodyKey: 'filterStudent' },
      { id: 'student-filter', label: 'POST /student/filter', method: 'POST', pathTemplate: '/student/filter', query: 'page=0&size=20', bodyKey: 'filterStudent' },
      { id: 'student-photo', label: 'POST /student/photo/{id}', method: 'POST', pathTemplate: '/student/photo/{id}', pathKeys: ['id'], multipart: true },
      { id: 'student-add', label: 'POST /student', method: 'POST', pathTemplate: '/student', bodyKey: 'addStudent' },
      { id: 'student-extended', label: 'POST /student/extended', method: 'POST', pathTemplate: '/student/extended', bodyKey: null, customBody: j({ ...B.addStudent, skills: [], portfolio: [], experiences: [], institutions: [] }) },
      { id: 'student-put', label: 'PUT /student/{id}', method: 'PUT', pathTemplate: '/student/{id}', pathKeys: ['id'], bodyKey: 'addStudent' },
      { id: 'student-patch', label: 'PATCH /student/{id}', method: 'PATCH', pathTemplate: '/student/{id}', pathKeys: ['id'], bodyKey: null, customBody: j({ firstName: null, lastName: null }) },
      { id: 'student-del', label: 'DELETE /student/{id}', method: 'DELETE', pathTemplate: '/student/{id}', pathKeys: ['id'] },
    ],
  },
  {
    group: 'Request',
    items: [
      { id: 'req-get', label: 'GET /request/{id}', method: 'GET', pathTemplate: '/request/{id}', pathKeys: ['id'] },
      { id: 'req-filter', label: 'POST /request/filter', method: 'POST', pathTemplate: '/request/filter', query: 'page=0&size=20', bodyKey: 'filterRequest' },
      { id: 'req-add', label: 'POST /request', method: 'POST', pathTemplate: '/request', bodyKey: 'addRequest' },
      { id: 'req-del', label: 'DELETE /request/{id}', method: 'DELETE', pathTemplate: '/request/{id}', pathKeys: ['id'] },
    ],
  },
  {
    group: 'Company',
    items: [
      { id: 'co-get', label: 'GET /company/{id}', method: 'GET', pathTemplate: '/company/{id}', pathKeys: ['id'] },
      { id: 'co-filter', label: 'POST /company/filter', method: 'POST', pathTemplate: '/company/filter', query: 'page=0&size=20', bodyKey: 'filterCompany' },
      { id: 'co-add', label: 'POST /company', method: 'POST', pathTemplate: '/company', bodyKey: 'addCompany' },
      { id: 'co-put', label: 'PUT /company/{id}', method: 'PUT', pathTemplate: '/company/{id}', pathKeys: ['id'], bodyKey: 'updateCompany' },
      { id: 'co-del', label: 'DELETE /company/{id}', method: 'DELETE', pathTemplate: '/company/{id}', pathKeys: ['id'] },
    ],
  },
  {
    group: 'Education',
    items: [
      { id: 'ed-get', label: 'GET /education/{id}', method: 'GET', pathTemplate: '/education/{id}', pathKeys: ['id'] },
      { id: 'ed-filter', label: 'POST /education/filter', method: 'POST', pathTemplate: '/education/filter', query: 'page=0&size=20', bodyKey: 'filterEducation' },
      { id: 'ed-add', label: 'POST /education', method: 'POST', pathTemplate: '/education', bodyKey: 'addEducation' },
      { id: 'ed-put', label: 'PUT /education/{id}', method: 'PUT', pathTemplate: '/education/{id}', pathKeys: ['id'], bodyKey: 'updateEducation' },
      { id: 'ed-del', label: 'DELETE /education/{id}', method: 'DELETE', pathTemplate: '/education/{id}', pathKeys: ['id'] },
    ],
  },
  {
    group: 'Experience',
    items: [
      { id: 'ex-get', label: 'GET /experience/{id}', method: 'GET', pathTemplate: '/experience/{id}', pathKeys: ['id'] },
      { id: 'ex-filter', label: 'POST /experience/filter', method: 'POST', pathTemplate: '/experience/filter', query: 'page=0&size=20', bodyKey: 'filterExperience' },
      { id: 'ex-add', label: 'POST /experience', method: 'POST', pathTemplate: '/experience', bodyKey: 'addExperience' },
      { id: 'ex-put', label: 'PUT /experience/{id}', method: 'PUT', pathTemplate: '/experience/{id}', pathKeys: ['id'], bodyKey: 'updateExperience' },
      { id: 'ex-del', label: 'DELETE /experience/{id}', method: 'DELETE', pathTemplate: '/experience/{id}', pathKeys: ['id'] },
    ],
  },
  {
    group: 'Institution',
    items: [
      { id: 'in-get', label: 'GET /institution/{id}', method: 'GET', pathTemplate: '/institution/{id}', pathKeys: ['id'] },
      { id: 'in-filter', label: 'POST /institution/filter', method: 'POST', pathTemplate: '/institution/filter', query: 'page=0&size=20', bodyKey: 'filterInstitution' },
      { id: 'in-add', label: 'POST /institution', method: 'POST', pathTemplate: '/institution', bodyKey: 'addInstitution' },
      { id: 'in-put', label: 'PUT /institution/{id}', method: 'PUT', pathTemplate: '/institution/{id}', pathKeys: ['id'], bodyKey: 'updateInstitution' },
      { id: 'in-del', label: 'DELETE /institution/{id}', method: 'DELETE', pathTemplate: '/institution/{id}', pathKeys: ['id'] },
    ],
  },
  {
    group: 'Portfolio',
    items: [
      { id: 'pf-get', label: 'GET /portfolio/{id}', method: 'GET', pathTemplate: '/portfolio/{id}', pathKeys: ['id'] },
      { id: 'pf-filter', label: 'POST /portfolio/filter', method: 'POST', pathTemplate: '/portfolio/filter', query: 'page=0&size=20', bodyKey: 'filterPortfolio' },
      { id: 'pf-add', label: 'POST /portfolio', method: 'POST', pathTemplate: '/portfolio', bodyKey: 'addPortfolio' },
      { id: 'pf-put', label: 'PUT /portfolio/{id}', method: 'PUT', pathTemplate: '/portfolio/{id}', pathKeys: ['id'], bodyKey: 'addPortfolio' },
      { id: 'pf-del', label: 'DELETE /portfolio/{id}', method: 'DELETE', pathTemplate: '/portfolio/{id}', pathKeys: ['id'] },
    ],
  },
  {
    group: 'Recruiter',
    items: [
      { id: 'rc-get', label: 'GET /recruiter/{id}', method: 'GET', pathTemplate: '/recruiter/{id}', pathKeys: ['id'] },
      { id: 'rc-filter', label: 'POST /recruiter/filter', method: 'POST', pathTemplate: '/recruiter/filter', query: 'page=0&size=20', bodyKey: 'filterRecruiter' },
      { id: 'rc-put', label: 'PUT /recruiter/{id}', method: 'PUT', pathTemplate: '/recruiter/{id}', pathKeys: ['id'], bodyKey: null, customBody: j({ companyName: '', firstName: '', lastName: '', email: '', phoneNumber: '', telegramUsername: '' }) },
      { id: 'rc-del', label: 'DELETE /recruiter/{id}', method: 'DELETE', pathTemplate: '/recruiter/{id}', pathKeys: ['id'] },
    ],
  },
  {
    group: 'Skill',
    items: [
      { id: 'sk-get', label: 'GET /skill/{id}', method: 'GET', pathTemplate: '/skill/{id}', pathKeys: ['id'] },
      { id: 'sk-filter', label: 'POST /skill/filter', method: 'POST', pathTemplate: '/skill/filter', query: 'page=0&size=20', bodyKey: 'filterSkill' },
      { id: 'sk-add', label: 'POST /skill', method: 'POST', pathTemplate: '/skill', bodyKey: 'addSkill' },
      { id: 'sk-put', label: 'PUT /skill/{id}', method: 'PUT', pathTemplate: '/skill/{id}', pathKeys: ['id'], bodyKey: 'updateSkill' },
      { id: 'sk-del', label: 'DELETE /skill/{id}', method: 'DELETE', pathTemplate: '/skill/{id}', pathKeys: ['id'] },
    ],
  },
  {
    group: 'Speciality',
    items: [
      { id: 'sp-get', label: 'GET /speciality/{id}', method: 'GET', pathTemplate: '/speciality/{id}', pathKeys: ['id'] },
      { id: 'sp-filter', label: 'POST /speciality/filter', method: 'POST', pathTemplate: '/speciality/filter', query: 'page=0&size=20', bodyKey: 'filterSpeciality' },
      { id: 'sp-add', label: 'POST /speciality', method: 'POST', pathTemplate: '/speciality', bodyKey: 'addSpeciality' },
      { id: 'sp-put', label: 'PUT /speciality/{id}', method: 'PUT', pathTemplate: '/speciality/{id}', pathKeys: ['id'], bodyKey: 'updateSpeciality' },
      { id: 'sp-del', label: 'DELETE /speciality/{id}', method: 'DELETE', pathTemplate: '/speciality/{id}', pathKeys: ['id'] },
    ],
  },
  {
    group: 'User',
    items: [
      { id: 'us-filter', label: 'POST /user/filter', method: 'POST', pathTemplate: '/user/filter', query: 'page=0&size=20', bodyKey: 'filterUser' },
      { id: 'us-add', label: 'POST /user', method: 'POST', pathTemplate: '/user', bodyKey: 'addUser' },
      { id: 'us-del', label: 'DELETE /user/{id}', method: 'DELETE', pathTemplate: '/user/{id}', pathKeys: ['id'] },
    ],
  },
  {
    group: 'Sync',
    items: [
      { id: 'sy-get', label: 'GET /sync/{userId}', method: 'GET', pathTemplate: '/sync/{userId}', pathKeys: ['userId'] },
      { id: 'sy-post', label: 'POST /sync/{id}', method: 'POST', pathTemplate: '/sync/{id}', pathKeys: ['id'], bodyKey: 'syncUpdate' },
    ],
  },
  {
    group: 'Telegram',
    items: [
      { id: 'tg-put', label: 'PUT /telegram/{id}', method: 'PUT', pathTemplate: '/telegram/{id}', pathKeys: ['id'], bodyKey: 'updateTelegram' },
    ],
  },
];

const epById = new Map();
CATALOG.forEach((g) => g.items.forEach((it) => epById.set(it.id, it)));

/** Path `{id}` — числовой long (не UUID) */
const LONG_ID_EPS = new Set([
  'req-get',
  'req-del',
  'co-get',
  'co-put',
  'co-del',
  'ed-get',
  'ed-put',
  'ed-del',
  'ex-get',
  'ex-put',
  'ex-del',
  'in-get',
  'in-put',
  'in-del',
  'pf-get',
  'pf-put',
  'pf-del',
  'sk-get',
  'sk-put',
  'sk-del',
  'sp-get',
  'sp-put',
  'sp-del',
  'tg-put',
]);

let currentEpId = null;

function defaultPathValues(keys, ep) {
  const o = {};
  (keys || []).forEach((k) => {
    if (k === 'id') {
      const eid = ep && ep.id;
      o[k] = eid && LONG_ID_EPS.has(eid) ? '1' : UUID_EX;
    } else if (k === 'userId') o[k] = 'ext-user-1';
    else if (k === 'image_path') o[k] = 'avatar.png';
    else o[k] = '';
  });
  return o;
}

function buildPath(template, values) {
  let p = template;
  const keys = template.match(/\{([^}]+)\}/g) || [];
  keys.forEach((raw) => {
    const k = raw.slice(1, -1);
    const v = values[k];
    if (v === undefined || v === '') throw new Error('Заполните параметр пути: ' + k);
    p = p.split(raw).join(encodeURIComponent(v));
  });
  return p;
}

function renderCatalog(filterText) {
  const root = $('#ep-catalog');
  if (!root) return;
  const q = (filterText || '').trim().toLowerCase();
  root.innerHTML = '';
  CATALOG.forEach((g) => {
    const items = g.items.filter((it) => !q || it.label.toLowerCase().includes(q) || g.group.toLowerCase().includes(q));
    if (!items.length) return;
    const title = document.createElement('div');
    title.className = 'ep-group-title';
    title.textContent = g.group;
    root.appendChild(title);
    items.forEach((it) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'ep-item' + (it.id === currentEpId ? ' active' : '');
      b.textContent = it.label;
      b.dataset.id = it.id;
      b.addEventListener('click', () => selectEndpoint(it.id));
      root.appendChild(b);
    });
  });
}

function selectEndpoint(id) {
  const ep = epById.get(id);
  if (!ep) return;
  currentEpId = id;
  $('#req-method').value = ep.method;
  $('#req-query').value = ep.query || '';

  const keys = ep.pathKeys || [];
  const vals = defaultPathValues(keys, ep);
  const wrap = $('#path-params-wrap');
  const grid = $('#path-params');
  if (keys.length) {
    wrap.classList.remove('hidden');
    grid.innerHTML = '';
    keys.forEach((k) => {
      const row = document.createElement('div');
      row.className = 'path-param-row';
      row.innerHTML =
        '<label>' +
        k +
        '</label><input type="text" class="mono pp-in" data-key="' +
        k +
        '" value="' +
        (vals[k] ?? '').replace(/"/g, '&quot;') +
        '" spellcheck="false" />';
      grid.appendChild(row);
    });
  } else {
    wrap.classList.add('hidden');
    grid.innerHTML = '';
  }

  try {
    const pv = collectPathValues();
    $('#req-path').value = buildPath(ep.pathTemplate, pv);
  } catch {
    $('#req-path').value = ep.pathTemplate;
  }

  const multipart = !!ep.multipart;
  $('#multipart-wrap').classList.toggle('hidden', !multipart);
  $('#body-wrap').classList.toggle('hidden', multipart);
  $('#req-body').disabled = multipart;

  if (multipart) {
    $('#req-body').value = '';
  } else if (ep.noBody) {
    $('#req-body').value = '';
  } else if (ep.customBody != null) {
    $('#req-body').value = ep.customBody;
  } else if (ep.bodyKey && B[ep.bodyKey]) {
    $('#req-body').value = j(B[ep.bodyKey]);
  } else {
    $('#req-body').value = '{}';
  }

  $('#send-hint').textContent = ep.multipart ? 'Отправка multipart (avatarFile)' : '';
  renderCatalog($('#ep-search')?.value || '');
}

function collectPathValues() {
  const inputs = document.querySelectorAll('.pp-in');
  const o = {};
  inputs.forEach((el) => {
    o[el.dataset.key] = el.value;
  });
  return o;
}

function attachPathInputsSync() {
  const grid = $('#path-params');
  if (!grid) return;
  grid.addEventListener('input', () => {
    const ep = epById.get(currentEpId);
    if (!ep) return;
    try {
      $('#req-path').value = buildPath(ep.pathTemplate, collectPathValues());
    } catch {
      /* ждём ввода */
    }
  });
}

async function refreshBackendInfo() {
  const el = $('#backend-effective');
  if (!el) return;
  try {
    const r = await fetch('/api/config');
    const d = await r.json();
    el.textContent = 'Текущий бэкенд на сервере: ' + (d.backendUrl || '—');
  } catch {
    el.textContent = '';
  }
}

async function saveBackendUrl() {
  const input = $('#server-backend-url');
  const msg = $('#backend-msg');
  if (!input || !msg) return;
  const urlStr = input.value.trim();
  try {
    new URL(urlStr);
  } catch {
    msg.textContent = 'Некорректный URL.';
    msg.className = 'status-msg err';
    return;
  }
  msg.textContent = 'Сохранение…';
  msg.className = 'status-msg';
  try {
    const r = await fetch('/api/config', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ backendUrl: urlStr }),
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error || r.statusText);
    msg.textContent = 'Сохранено. Все запросы ниже идут на ' + d.backendUrl;
    msg.className = 'status-msg ok';
    await refreshBackendInfo();
  } catch (e) {
    msg.textContent = String(e.message);
    msg.className = 'status-msg err';
  }
}

async function checkProxyStatus() {
  const msg = $('#backend-msg');
  if (!msg) return;
  msg.textContent = 'Проверка через прокси…';
  msg.className = 'status-msg';
  try {
    const r = await fetch('/api/backend/main/status', { method: 'GET', credentials: 'include' });
    if (r.status === 204 || r.ok) {
      msg.textContent = 'Доступен (HTTP ' + r.status + ') через прокси.';
      msg.className = 'status-msg ok';
    } else {
      const t = await r.text();
      msg.textContent = 'HTTP ' + r.status + (t ? ' — ' + t.slice(0, 180) : '');
      msg.className = 'status-msg err';
    }
  } catch (e) {
    msg.textContent = String(e.message);
    msg.className = 'status-msg err';
  }
}

function formatResp(text) {
  try {
    const o = JSON.parse(text);
    return JSON.stringify(o, null, 2);
  } catch {
    return text;
  }
}

async function sendRequest() {
  const method = $('#req-method').value;
  let path = $('#req-path').value.trim();
  const q = $('#req-query').value.trim();
  const out = $('#resp-out');
  const st = $('#resp-status');
  if (!path.startsWith('/')) path = '/' + path;
  const qs = q ? (q.startsWith('?') ? q : '?' + q) : '';
  const url = '/api/backend' + path + qs;

  const ep = epById.get(currentEpId);
  const multipart = ep && ep.multipart;

  st.textContent = '…';
  out.textContent = '';

  const opts = { method, credentials: 'include' };

  if (multipart) {
    const fileEl = $('#req-file');
    if (!fileEl || !fileEl.files || !fileEl.files[0]) {
      st.textContent = 'Ошибка';
      out.textContent = 'Выберите файл (avatarFile).';
      return;
    }
    const fd = new FormData();
    fd.append('avatarFile', fileEl.files[0]);
    opts.body = fd;
  } else if (method !== 'GET' && method !== 'HEAD' && method !== 'DELETE') {
    const raw = ($('#req-body').value || '').trim();
    if (raw) {
      try {
        JSON.parse(raw);
      } catch (e) {
        st.textContent = 'Ошибка';
        out.textContent = 'Невалидный JSON: ' + e.message;
        return;
      }
      opts.headers = { 'Content-Type': 'application/json' };
      opts.body = raw;
    }
  }

  try {
    const r = await fetch(url, opts);
    st.textContent = r.status + ' ' + (r.statusText || '');
    const ct = (r.headers.get('content-type') || '').toLowerCase();
    const buf = await r.text();
    if (ct.includes('application/json') || buf.trim().startsWith('{') || buf.trim().startsWith('[')) {
      out.textContent = formatResp(buf);
    } else {
      out.textContent = buf || '(пусто)';
    }
  } catch (e) {
    st.textContent = 'Ошибка';
    out.textContent = String(e.message);
  }
}

function initLogin() {
  const form = $('#login-form');
  const out = $('#login-msg');
  if (!form || !out) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const username = $('#username')?.value?.trim();
    const password = $('#password')?.value ?? '';
    if (!username) return;
    out.textContent = 'Вход…';
    out.className = 'status-msg';
    try {
      const r = await fetch('/api/backend/auth/login', {
        method: 'POST',
        credentials: 'include',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      if (r.status === 204) {
        out.textContent = 'Успешный вход (cookie для этого origin).';
        out.className = 'status-msg ok';
        $('#password').value = '';
      } else {
        out.textContent = 'HTTP ' + r.status + ' — ' + (await r.text()).slice(0, 300);
        out.className = 'status-msg err';
      }
    } catch (err) {
      out.textContent = String(err.message);
      out.className = 'status-msg err';
    }
  });

  $('#logout-btn')?.addEventListener('click', async () => {
    out.textContent = 'Выход…';
    try {
      const r = await fetch('/api/backend/auth/logout', { method: 'POST', credentials: 'include' });
      out.textContent = r.status === 204 ? 'Выход выполнен.' : 'HTTP ' + r.status;
      out.className = r.status === 204 ? 'status-msg ok' : 'status-msg err';
    } catch (e) {
      out.textContent = String(e.message);
      out.className = 'status-msg err';
    }
  });

  $('#refresh-btn')?.addEventListener('click', async () => {
    out.textContent = 'Refresh…';
    try {
      const r = await fetch('/api/backend/auth/refresh', { method: 'POST', credentials: 'include' });
      out.textContent = r.status === 204 ? 'Токен обновлён.' : 'HTTP ' + r.status;
      out.className = r.status === 204 ? 'status-msg ok' : 'status-msg err';
    } catch (e) {
      out.textContent = String(e.message);
      out.className = 'status-msg err';
    }
  });
}

async function loadMarkdownInto(containerSelector, file) {
  const el = $(containerSelector);
  if (!el) return;
  el.innerHTML = '<p class="md-loading">Загрузка…</p>';
  try {
    const r = await fetch('/api/md?file=' + encodeURIComponent(file));
    const data = await r.json();
    if (!r.ok) throw new Error(data.error || r.statusText);
    el.innerHTML = '<div class="md-body">' + data.html + '</div>';
  } catch (e) {
    el.innerHTML = '<p class="status-msg err">' + String(e.message) + '</p>';
  }
}

function initPanel() {
  const root = $('#ep-catalog');
  if (!root) return;

  $('#btn-save-backend')?.addEventListener('click', saveBackendUrl);
  $('#btn-proxy-status')?.addEventListener('click', checkProxyStatus);
  $('#btn-send')?.addEventListener('click', sendRequest);

  $('#ep-search')?.addEventListener('input', (e) => renderCatalog(e.target.value));

  fetch('/api/config')
    .then((r) => r.json())
    .then((d) => {
      const input = $('#server-backend-url');
      if (input && d.backendUrl) input.value = d.backendUrl;
      refreshBackendInfo();
    })
    .catch(() => {});

  renderCatalog('');
  attachPathInputsSync();
  selectEndpoint('main-status');
  initLogin();
}

function boot() {
  const page = document.body?.dataset?.page;
  if (page === 'panel') initPanel();
  else {
    initLogin();
    if (page === 'dto') loadMarkdownInto('#md-root', 'DTO_REFERENCE.md');
    if (page === 'api') loadMarkdownInto('#md-root', 'API_ENDPOINTS.md');
  }
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
