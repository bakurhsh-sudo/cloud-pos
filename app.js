const STORAGE_KEY = "najmat_dimashq_montazah_pos_v4";
const BACKUP_EMAIL = "bakur.hsh@gmail.com";
const SYNC_CHANNEL_NAME = "najmat_dimashq_pos_sync_v4";
const AUTH_KEY = "najmat_dimashq_auth_v4";
const TABLE_COUNT = 15;

const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD4GXzWUQwN1Uhi9b6aJTZ6SKE6IBQGggA",
  authDomain: "dmascus-star-resturant.firebaseapp.com",
  databaseURL: "https://dmascus-star-resturant-default-rtdb.firebaseio.com",
  projectId: "dmascus-star-resturant",
  storageBucket: "dmascus-star-resturant.firebasestorage.app",
  messagingSenderId: "432431245852",
  appId: "1:432431245852:web:cd2f6609c066a67f430dd9"
};

const AUTH_USERS = [
  { u: "hossam", p: "12345", e: "bakur.hsh@gmail.com", nAr: "حسام", nEn: "Hossam" },
  { u: "admin", p: "123", e: "bakur.hsh@gmail.com", nAr: "المدير العام", nEn: "Admin" },
  { u: "cashier1", p: "111", e: "bakur.hsh@gmail.com", nAr: "كاشير 1", nEn: "Cashier 1" },
  { u: "waiter1", p: "222", e: "bakur.hsh@gmail.com", nAr: "ويتر 1", nEn: "Waiter 1" }
];

const DEFAULT_CATEGORIES = [
  { ar: "المقبلات", en: "Appetizers" },
  { ar: "السندويشات", en: "Sandwiches" },
  { ar: "المشاوي", en: "Grills" },
  { ar: "الشاورما", en: "Shawarma" },
  { ar: "الوجبات الخفيفة", en: "Snacks" },
  { ar: "المشروبات", en: "Beverages" },
  { ar: "وجبات السبت", en: "Saturday Meals" },
  { ar: "وجبات الاحد", en: "Sunday Meals" },
  { ar: "وجبات الاثنين", en: "Monday Meals" },
  { ar: "وجبات الثلاثاء", en: "Tuesday Meals" },
  { ar: "وجبات الاربعاء", en: "Wednesday Meals" },
  { ar: "وجبات الخميس", en: "Thursday Meals" },
  { ar: "وجبات الجمعه", en: "Friday Meals" },
  { ar: "الاضافات", en: "Add-ons" }
];

const DEFAULT_ITEMS = [
  { id: 1, cat: "المقبلات", ar: "حمص", en: "Hummus", price: 14 },
  { id: 2, cat: "المقبلات", ar: "متبل", en: "Mutabbal", price: 15 },
  { id: 3, cat: "السندويشات", ar: "سندويش فلافل", en: "Falafel Sandwich", price: 10 },
  { id: 4, cat: "المشاوي", ar: "مشكل مشاوي", en: "Mixed Grill", price: 55 },
  { id: 5, cat: "الشاورما", ar: "شاورما دجاج", en: "Chicken Shawarma", price: 16 },
  { id: 6, cat: "الشاورما", ar: "شاورما لحم", en: "Beef Shawarma", price: 18 },
  { id: 7, cat: "الوجبات الخفيفة", ar: "بطاطا مقلية", en: "French Fries", price: 10 },
  { id: 8, cat: "المشروبات", ar: "عصير ليمون بالنعناع", en: "Lemon Mint", price: 14 },
  { id: 9, cat: "الاضافات", ar: "ثوم / مخلل", en: "Garlic / Pickles", price: 3 }
];

const SALES_CHANNELS = [
  { k: "tables", ar: "الطاولات", en: "Tables" },
  { k: "takeaway", ar: "السفري", en: "Takeaway" },
  { k: "snoonu", ar: "سنونو", en: "Snoonu" },
  { k: "keeta", ar: "كيتا", en: "Keeta" },
  { k: "orders", ar: "طلبات", en: "Orders" }
];

function createDefaultState() {
  const tables = {};
  for (let i = 1; i <= TABLE_COUNT; i++) tables[String(i)] = [];
  return {
    lang: "ar",
    channel: "tables",
    tables,
    categories: DEFAULT_CATEGORIES.map((c) => ({ ...c })),
    items: DEFAULT_ITEMS.map((it) => ({ ...it })),
    sales: [],
    expenses: []
  };
}

function loadInitialState() {
  const base = createDefaultState();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return base;
    const p = JSON.parse(raw);
    return {
      ...base,
      ...p,
      tables: p.tables && typeof p.tables === "object" ? p.tables : base.tables,
      categories: Array.isArray(p.categories) && p.categories.length ? p.categories : base.categories,
      items: Array.isArray(p.items) ? p.items : base.items,
      sales: Array.isArray(p.sales) ? p.sales : [],
      expenses: Array.isArray(p.expenses) ? p.expenses : []
    };
  } catch (e) {
    return base;
  }
}

let state = loadInitialState();
let activeTable = "1";
let activeCat = state.categories[0]?.ar || "المقبلات";
let paidCash = 0;
let cloudOk = false;
let dbRef = null;
let syncChannel = null;
let applyingRemote = false;

const isEn = () => state.lang === "en";
const cur = () => (isEn() ? "QAR" : "ر.ق");

function ensureState() {
  const base = createDefaultState();
  if (!state.tables || typeof state.tables !== "object") state.tables = {};
  for (let i = 1; i <= TABLE_COUNT; i++) {
    if (!Array.isArray(state.tables[String(i)])) state.tables[String(i)] = [];
  }
  if (!Array.isArray(state.categories) || !state.categories.length) state.categories = base.categories;
  if (!Array.isArray(state.items)) state.items = base.items;
  if (!Array.isArray(state.sales)) state.sales = [];
  if (!Array.isArray(state.expenses)) state.expenses = [];
  if (!state.categories.some((c) => c.ar === activeCat)) {
    activeCat = state.categories[0]?.ar || "المقبلات";
  }
}

function setCloudBadge() {
  const b = document.getElementById("cloudBadge");
  if (!b) return;
  b.textContent = isEn()
    ? (cloudOk ? "Cloud: Connected" : "Cloud: Local Mode")
    : (cloudOk ? "السحابة: متصل" : "السحابة: وضع محلي");
  b.style.borderColor = cloudOk ? "#22c55e" : "#f59e0b";
  b.style.color = cloudOk ? "#4ade80" : "#fbbf24";
  b.style.background = cloudOk ? "rgba(34,197,94,0.12)" : "rgba(245,158,11,0.12)";
}

function save(push = true) {
  ensureState();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
  if (syncChannel && !applyingRemote) {
    try {
      syncChannel.postMessage({ type: "POS_SYNC", payload: state });
    } catch (e) {}
  }
  if (push && dbRef && !applyingRemote) {
    dbRef.set(state).then(() => {
      cloudOk = true;
      setCloudBadge();
    }).catch(() => {});
  }
}

function initSync() {
  setCloudBadge();
  try {
    if ("BroadcastChannel" in window) {
      syncChannel = new BroadcastChannel(SYNC_CHANNEL_NAME);
      syncChannel.onmessage = (ev) => {
        if (ev.data?.type === "POS_SYNC" && ev.data.payload) {
          applyingRemote = true;
          state = { ...createDefaultState(), ...ev.data.payload };
          ensureState();
          render();
          applyingRemote = false;
        }
      };
    }
  } catch (e) {}

  try {
    if (typeof firebase !== "undefined") {
      if (!firebase.apps.length) firebase.initializeApp(FIREBASE_CONFIG);
      dbRef = firebase.database().ref("najmat_dimashq_montazah/pos_v4");
      firebase.database().ref(".info/connected").on("value", (s) => {
        cloudOk = Boolean(s.val());
        setCloudBadge();
      });
      dbRef.on("value", (s) => {
        const val = s.val();
        if (val && typeof val === "object") {
          applyingRemote = true;
          cloudOk = true;
          state = { ...createDefaultState(), ...val };
          ensureState();
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          } catch (e) {}
          render();
          applyingRemote = false;
        }
      });
    }
  } catch (e) {
    setCloudBadge();
  }
}

function recoverPass(inputVal) {
  const clean = (inputVal || "").trim().toLowerCase();
  const acc = AUTH_USERS.find((x) => x.u === clean || x.e.toLowerCase() === clean);
  const recipient = (clean.includes("@") ? clean : acc?.e) || BACKUP_EMAIL;
  const subject = encodeURIComponent(
    `استعادة كلمة المرور - مطعم نجمة دمشق (${acc ? acc.u : "POS"})`
  );
  const body = encodeURIComponent(
    [
      "مرحباً،",
      "بيانات الدخول لنظام مطعم نجمة دمشق - فرع المنتزه:",
      `اسم المستخدم: ${acc ? acc.u : "hossam"}`,
      `الاسم: ${acc ? acc.nAr : "حسام"}`,
      `كلمة المرور: ${acc ? acc.p : "12345"}`,
      `التاريخ: ${new Date().toLocaleString("ar-QA")}`
    ].join("\n")
  );
  window.location.href = `mailto:${encodeURIComponent(recipient)}?subject=${subject}&body=${body}`;
}

function showLogin() {
  document.getElementById("loginOverlay")?.remove();
  const o = document.createElement("div");
  o.id = "loginOverlay";
  o.style.cssText = `
    position:fixed; inset:0; z-index:99999;
    background:radial-gradient(circle at top, #172554 0%, #070b14 65%);
    display:flex; align-items:center; justify-content:center; padding:16px;
  `;
  o.innerHTML = `
    <div style="width:100%; max-width:360px; background:#111827; border:1px solid #334155; border-radius:16px; padding:24px; box-shadow:0 24px 60px rgba(0,0,0,0.75);">
      <div style="text-align:center; font-size:34px; color:#fbbf24; line-height:1;">★</div>
      <h2 style="margin:8px 0 2px; text-align:center; font-size:20px; font-weight:900;">مطعم نجمة دمشق</h2>
      <div style="text-align:center; font-size:12px; color:#94a3b8; margin-bottom:18px;">فرع المنتزه — هاتف 44255336-44355227</div>

      <label style="display:block; font-size:12px; color:#cbd5e1; margin-bottom:5px;">اسم المستخدم</label>
      <input id="lu" type="text" autocomplete="username" placeholder="hossam" style="width:100%; padding:10px 12px; margin-bottom:12px; border-radius:9px; border:1px solid #475569; background:#0f172a; color:#fff; font-size:14px;" />

      <label style="display:block; font-size:12px; color:#cbd5e1; margin-bottom:5px;">كلمة المرور</label>
      <input id="lp" type="password" autocomplete="current-password" placeholder="•••••" style="width:100%; padding:10px 12px; margin-bottom:8px; border-radius:9px; border:1px solid #475569; background:#0f172a; color:#fff; font-size:14px;" />

      <div style="display:flex; justify-content:flex-end; margin-bottom:10px;">
        <button id="lf" type="button" style="background:none; border:none; color:#60a5fa; font-size:12px; cursor:pointer; text-decoration:underline; padding:0;">نسيت كلمة المرور؟</button>
      </div>

      <div id="le" style="min-height:18px; color:#f87171; font-size:12px; text-align:center; margin-bottom:10px;"></div>

      <button id="lb" type="button" style="width:100%; padding:11px; border:none; border-radius:10px; background:#22c55e; color:#052e16; font-weight:900; font-size:15px; cursor:pointer;">دخول إلى النظام</button>
    </div>
  `;
  document.body.appendChild(o);

  const uEl = o.querySelector("#lu");
  const pEl = o.querySelector("#lp");
  const errEl = o.querySelector("#le");

  o.querySelector("#lf").onclick = () => recoverPass(uEl.value.trim() || BACKUP_EMAIL);

  const submitLogin = () => {
    const u = uEl.value.trim().toLowerCase();
    const p = pEl.value.trim();
    const hit = AUTH_USERS.find((x) => x.u === u && x.p === p);
    if (!hit) {
      errEl.textContent = "اسم المستخدم أو كلمة المرور غير صحيحة";
      return;
    }
    sessionStorage.setItem(AUTH_KEY, JSON.stringify(hit));
    o.remove();
    bootApp();
  };

  o.querySelector("#lb").onclick = submitLogin;
  pEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") submitLogin();
  });
  setTimeout(() => uEl.focus(), 50);
}

function attachLongPress(el, onLong, onTap) {
  let timer = null;
  let didLong = false;
  const start = () => {
    didLong = false;
    timer = setTimeout(() => {
      didLong = true;
      onLong();
    }, 550);
  };
  const cancel = () => {
    if (timer) clearTimeout(timer);
  };
  el.addEventListener("mousedown", start);
  el.addEventListener("touchstart", start, { passive: true });
  el.addEventListener("mouseup", cancel);
  el.addEventListener("mouseleave", cancel);
  el.addEventListener("touchend", cancel);
  el.addEventListener("click", () => {
    if (!didLong) onTap();
  });
}

function editItemModal(item) {
  document.getElementById("editItemBox")?.remove();
  const catOptions = state.categories
    .map((c) => `<option value="${c.ar}" ${c.ar === item.cat ? "selected" : ""}>${c.ar} / ${c.en}</option>`)
    .join("");

  const box = document.createElement("div");
  box.id = "editItemBox";
  box.style.cssText = `
    position:fixed; inset:0; z-index:99995; background:rgba(2,6,23,0.82);
    display:flex; align-items:center; justify-content:center; padding:16px;
  `;
  box.innerHTML = `
    <div style="width:100%; max-width:380px; background:#111827; border:1px solid #475569; border-radius:14px; padding:18px; box-shadow:0 20px 50px #000;">
      <div style="font-size:15px; font-weight:900; color:#fbbf24; margin-bottom:12px;">تعديل نوع الصنف والاسم والسعر</div>

      <label style="display:block; font-size:12px; color:#cbd5e1; margin-bottom:4px;">النوع / القسم</label>
      <select id="eiCat" style="width:100%; padding:9px; margin-bottom:10px; border-radius:8px; border:1px solid #475569; background:#0f172a; color:#fff;">${catOptions}</select>

      <label style="display:block; font-size:12px; color:#cbd5e1; margin-bottom:4px;">اسم الصنف (عربي)</label>
      <input id="eiAr" type="text" value="${item.ar || ""}" style="width:100%; padding:9px; margin-bottom:10px; border-radius:8px; border:1px solid #475569; background:#0f172a; color:#fff;" />

      <label style="display:block; font-size:12px; color:#cbd5e1; margin-bottom:4px;">اسم الصنف (إنجليزي)</label>
      <input id="eiEn" type="text" value="${item.en || ""}" style="width:100%; padding:9px; margin-bottom:10px; border-radius:8px; border:1px solid #475569; background:#0f172a; color:#fff;" />

      <label style="display:block; font-size:12px; color:#cbd5e1; margin-bottom:4px;">السعر (${cur()})</label>
      <input id="eiPrice" type="number" step="0.5" value="${Number(item.price || 0)}" style="width:100%; padding:9px; margin-bottom:14px; border-radius:8px; border:1px solid #475569; background:#0f172a; color:#fff;" />

      <div style="display:flex; gap:8px;">
        <button id="eiSave" type="button" style="flex:1; padding:10px; border:none; border-radius:8px; background:#22c55e; color:#052e16; font-weight:900; cursor:pointer;">حفظ</button>
        <button id="eiDel" type="button" style="padding:10px 12px; border:none; border-radius:8px; background:#dc2626; color:#fff; font-weight:bold; cursor:pointer;">حذف</button>
        <button id="eiCancel" type="button" style="padding:10px 12px; border:1px solid #475569; border-radius:8px; background:#1e293b; color:#fff; cursor:pointer;">إلغاء</button>
      </div>
    </div>
  `;
  document.body.appendChild(box);

  box.querySelector("#eiCancel").onclick = () => box.remove();
  box.querySelector("#eiDel").onclick = () => {
    state.items = state.items.filter((x) => x.id !== item.id);
    save();
    box.remove();
    renderItems();
  };
  box.querySelector("#eiSave").onclick = () => {
    const nextCat = box.querySelector("#eiCat").value;
    const nextAr = box.querySelector("#eiAr").value.trim();
    const nextEn = box.querySelector("#eiEn").value.trim();
    const nextPr = parseFloat(box.querySelector("#eiPrice").value);
    if (nextCat) item.cat = nextCat;
    if (nextAr) item.ar = nextAr;
    if (nextEn) item.en = nextEn;
    if (!isNaN(nextPr) && nextPr >= 0) item.price = nextPr;
    save();
    box.remove();
    renderItems();
    renderCart();
  };
}

function getCart() {
  ensureState();
  return state.tables[activeTable] || [];
}

function getTotal() {
  return getCart().reduce((s, x) => s + (Number(x.qty) || 1) * (Number(x.price) || 0), 0);
}

function addItemToCart(it) {
  const c = getCart();
  const found = c.find((x) => x.id === it.id);
  if (found) found.qty = (Number(found.qty) || 1) + 1;
  else c.push({ id: it.id, ar: it.ar, en: it.en, price: Number(it.price) || 0, qty: 1 });
  save();
  renderCart();
  renderTables();
}

function changeQty(index, delta) {
  const c = getCart();
  const row = c[index];
  if (!row) return;
  const next = (Number(row.qty) || 1) + delta;
  if (next <= 0) c.splice(index, 1);
  else row.qty = next;
  save();
  renderCart();
  renderTables();
}

function printThermalReceipt(sale) {
  const items = Array.isArray(sale?.items) && sale.items.length ? sale.items : getCart();
  const total = typeof sale?.total === "number" ? sale.total : getTotal();
  const itemsCount = items.length;
  const qtyTotal = items.reduce((s, x) => s + (Number(x.qty) || 1), 0);

  const rowsHtml = items.map((x) => {
    const qty = Number(x.qty) || 1;
    const price = Number(x.price) || 0;
    const lineTotal = (qty * price).toFixed(2);
    return `
      <tr>
        <td class="q">${qty}</td>
        <td class="n">
          <div class="ar">${x.ar || x.en}</div>
          <div class="en">${x.en || x.ar}</div>
        </td>
        <td class="p">${price.toFixed(2)}</td>
        <td class="t">${lineTotal}</td>
      </tr>
    `;
  }).join("");

  const html = `
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8" />
      <title>Receipt - Najmat Dimashq</title>
      <style>
        @page { size: 80mm auto; margin: 2mm; }
        * { box-sizing: border-box; color: #000 !important; background: #fff !important; }
        body { width: 76mm; margin: 0 auto; font-family: "Tahoma", "Arial", sans-serif; font-weight: 700; line-height: 1.35; }
        .c { text-align: center; }
        .star { font-size: 34px; line-height: 1; margin-bottom: 4px; font-weight: 900; }
        .brand { font-size: 16px; font-weight: 900; }
        .branch { font-size: 13px; font-weight: 800; margin-top: 2px; }
        .phones { font-size: 11px; margin-top: 3px; direction: ltr; }
        .dash { border-top: 1.5px dashed #000; margin: 6px 0; }
        table { width: 100%; border-collapse: separate; border-spacing: 0 3px; font-size: 11px; }
        th, td { padding: 3px; vertical-align: middle; border-bottom: 1px dashed #000; border-left: 1.5px solid #000; }
        th:last-child, td:last-child { border-left: none; }
        th { border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; font-size: 10px; }
        .q { width: 14%; text-align: center; }
        .n { width: 44%; text-align: right; }
        .p { width: 20%; text-align: center; }
        .t { width: 22%; text-align: left; }
        .ar { font-size: 11px; font-weight: 800; }
        .en { font-size: 9px; font-weight: 600; direction: ltr; text-align: right; }
        .sum { display: flex; justify-content: space-between; font-size: 12px; margin: 3px 0; }
        .grand { display: flex; justify-content: space-between; font-size: 14px; font-weight: 900; border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; padding: 5px 0; margin: 5px 0; }
        .w-ar { margin-top: 8px; font-size: 13px; font-weight: 800; }
        .w-en { font-size: 11px; font-weight: 700; direction: ltr; }
      </style>
    </head>
    <body>
      <div class="c star">★</div>
      <div class="c brand">مطعم نجمة دمشق</div>
      <div class="c branch">فرع المنتزه</div>
      <div class="c phones">هاتف 44255336-44355227</div>
      <div class="dash"></div>
      <table>
        <thead>
          <tr>
            <th class="q">العدد</th>
            <th class="n">الصنف</th>
            <th class="p">السعر</th>
            <th class="t">المجموع</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <div class="dash"></div>
      <div class="sum"><span>عدد الأصناف / Items:</span><span>${itemsCount}</span></div>
      <div class="sum"><span>إجمالي الكميات / Total Qty:</span><span>${qtyTotal}</span></div>
      <div class="grand"><span>الإجمالي / Total:</span><span>${total.toFixed(2)} ر.ق</span></div>
      <div class="c w-ar">أهلاً وسهلاً .. تشرفتا بزيارتكم</div>
      <div class="c w-en">Welcome .. Honored by Your Visit</div>
      <script>
        window.onload = function () {
          setTimeout(function () {
            window.print();
            window.onafterprint = function () { window.close(); };
          }, 180);
        };
      <\/script>
    </body>
    </html>
  `;

  const w = window.open("", "_blank", "width=360,height=620");
  if (!w) {
    alert("يرجى السماح بالنوافذ المنبثقة لطباعة الفاتورة.");
    return;
  }
  w.document.open();
  w.document.write(html);
  w.document.close();
}

function payOrder(method) {
  if (!getCart().length) {
    alert(isEn() ? "Invoice is empty." : "الفاتورة فارغة، أضف أصنافاً أولاً.");
    return;
  }
  const total = getTotal();
  const paid = method === "cash" ? (paidCash >= total ? paidCash : total) : total;
  const sale = {
    id: Date.now().toString().slice(-5),
    table: activeTable,
    channel: state.channel || "tables",
    method: method === "cash" ? "نقداً / Cash" : "بطاقة / Card",
    items: getCart().map((x) => ({ ...x })),
    total,
    paid,
    change: method === "cash" ? Math.max(0, paid - total) : 0,
    time: new Date().toLocaleString("ar-QA")
  };
  state.sales.unshift(sale);
  state.tables[activeTable] = [];
  paidCash = 0;
  save();
  renderCart();
  renderTables();
  printThermalReceipt(sale);
}

function printExpensesA4() {
  const totalExp = state.expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
  const rows = state.expenses.map((e, i) => `
    <tr>
      <td>${i + 1}</td>
      <td>${e.company || "-"}</td>
      <td>${e.inv || "-"}</td>
      <td>${Number(e.amount || 0).toFixed(2)} ر.ق</td>
      <td>${e.time || ""}</td>
    </tr>
  `).join("");

  const html = `
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8" />
      <title>Expenses A4 - Najmat Dimashq</title>
      <style>
        @page { size: A4; margin: 14mm; }
        body { font-family: "Tahoma", "Arial", sans-serif; color: #000; }
        h1, h3 { text-align: center; margin: 4px 0; }
        table { width: 100%; border-collapse: collapse; margin-top: 14px; }
        th, td { border: 1px solid #000; padding: 8px; text-align: center; font-size: 13px; }
        th { background: #f1f5f9; }
        .total { margin-top: 14px; font-size: 16px; font-weight: 900; text-align: left; }
      </style>
    </head>
    <body>
      <h1>مطعم نجمة دمشق — فرع المنتزه</h1>
      <h3>تقرير الفواتير الشرائية والمصروفات (A4)</h3>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>اسم الشركة</th>
            <th>رقم الفاتورة</th>
            <th>المبلغ</th>
            <th>الوقت</th>
          </tr>
        </thead>
        <tbody>${rows || '<tr><td colspan="5">لا توجد فواتير مسجلة</td></tr>'}</tbody>
      </table>
      <div class="total">إجمالي المصروفات الكامل: ${totalExp.toFixed(2)} ر.ق</div>
      <script>
        window.onload = function () {
          setTimeout(function () {
            window.print();
            window.onafterprint = function () { window.close(); };
          }, 180);
        };
      <\/script>
    </body>
    </html>
  `;

  const w = window.open("", "_blank", "width=820,height=900");
  if (!w) {
    alert("يرجى السماح بالنوافذ المنبثقة للطباعة A4.");
    return;
  }
  w.document.open();
  w.document.write(html);
  w.document.close();
}

function openRectModal(type) {
  let m = document.getElementById("rectModal");
  if (!m) {
    m = document.createElement("div");
    m.id = "rectModal";
    m.style.cssText = `
      position:fixed; top:76px; left:50%; transform:translateX(-50%);
      width:min(700px, calc(100vw - 24px)); max-height:calc(100vh - 96px);
      background:#111827; border:1px solid #475569; border-radius:14px;
      z-index:9990; display:flex; flex-direction:column; overflow:hidden;
      box-shadow:0 24px 60px rgba(0,0,0,0.8);
    `;
    m.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 14px; background:#0f172a; border-bottom:1px solid #334155;">
        <strong id="rmTitle" style="color:#fbbf24; font-size:14px;"></strong>
        <div style="display:flex; gap:6px;">
          <button id="rmMin" type="button" title="تصغير" style="width:30px; height:28px; border-radius:7px; border:1px solid #475569; background:#1e293b; color:#fff; font-weight:bold; cursor:pointer;">−</button>
          <button id="rmMax" type="button" title="تكبير" style="width:30px; height:28px; border-radius:7px; border:1px solid #475569; background:#1e293b; color:#fff; font-weight:bold; cursor:pointer;">□</button>
          <button id="rmClose" type="button" title="إغلاق" style="width:30px; height:28px; border-radius:7px; border:none; background:#dc2626; color:#fff; font-weight:bold; cursor:pointer;">×</button>
        </div>
      </div>
      <div id="rmBody" style="padding:14px; overflow-y:auto; flex:1;"></div>
    `;
    document.body.appendChild(m);

    m.querySelector("#rmMin").onclick = () => {
      const b = m.querySelector("#rmBody");
      const hidden = b.style.display === "none";
      b.style.display = hidden ? "block" : "none";
      m.style.width = hidden ? "min(700px, calc(100vw - 24px))" : "min(340px, calc(100vw - 24px))";
    };
    m.querySelector("#rmMax").onclick = () => {
      const big = m.dataset.big === "1";
      m.dataset.big = big ? "0" : "1";
      m.style.top = big ? "76px" : "12px";
      m.style.left = big ? "50%" : "12px";
      m.style.transform = big ? "translateX(-50%)" : "none";
      m.style.width = big ? "min(700px, calc(100vw - 24px))" : "calc(100vw - 24px)";
      m.style.maxHeight = big ? "calc(100vh - 96px)" : "calc(100vh - 24px)";
    };
    m.querySelector("#rmClose").onclick = () => m.remove();
  }

  const titleEl = m.querySelector("#rmTitle");
  const bodyEl = m.querySelector("#rmBody");
  bodyEl.style.display = "block";
  m.style.display = "flex";

  if (type === "reports") {
    titleEl.textContent = isEn() ? "Daily Sales Reports" : "التقارير اليومية للبيع (قراءة وطباعة)";
    const tot = state.sales.reduce((s, x) => s + (Number(x.total) || 0), 0);
    bodyEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; background:#0f172a; padding:10px; border-radius:10px; margin-bottom:12px;">
        <div>${isEn() ? "Total Sales:" : "إجمالي المبيعات اليومية:"} <strong style="color:#22c55e;">${tot.toFixed(2)} ${cur()}</strong> (${state.sales.length})</div>
        <button id="prSalesBtn" type="button" style="padding:7px 14px; border:none; border-radius:8px; background:#2563eb; color:#fff; font-weight:bold; cursor:pointer;">${isEn() ? "Print" : "طباعة"}</button>
      </div>
      <div style="overflow-x:auto;">
        <table style="font-size:12px;">
          <thead>
            <tr style="background:#1e293b;">
              <th>#</th>
              <th>${isEn() ? "Table" : "الطاولة"}</th>
              <th>${isEn() ? "Payment" : "الدفع"}</th>
              <th>${isEn() ? "Total" : "المجموع"}</th>
              <th>${isEn() ? "Time" : "الوقت"}</th>
            </tr>
          </thead>
          <tbody>${
            state.sales.map((s) => `
              <tr>
                <td>#${s.id}</td>
                <td>${s.table}</td>
                <td>${s.method}</td>
                <td>${Number(s.total).toFixed(2)} ${cur()}</td>
                <td>${s.time}</td>
              </tr>
            `).join("") || `<tr><td colspan="5" style="color:#94a3b8; padding:14px;">${isEn() ? "No sales recorded yet" : "لا توجد مبيعات مسجلة بعد"}</td></tr>`
          }</tbody>
        </table>
      </div>
    `;
    bodyEl.querySelector("#prSalesBtn").onclick = () => {
      if (state.sales[0]) printThermalReceipt(state.sales[0]);
      else window.print();
    };
  }

  if (type === "expenses") {
    titleEl.textContent = isEn() ? "Purchase Invoices / Expenses" : "الفواتير الشرائية / المصروفات";
    const sum = state.expenses.reduce((s, e) => s + (Number(e.amount) || 0), 0);
    bodyEl.innerHTML = `
      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:8px; margin-bottom:10px;">
        <input id="expCo" type="text" placeholder="${isEn() ? "Company Name" : "اسم الشركة"}" style="padding:9px; border-radius:8px; border:1px solid #475569; background:#0f172a; color:#fff;" />
        <input id="expNo" type="text" placeholder="${isEn() ? "Invoice Number" : "رقم الفاتورة"}" style="padding:9px; border-radius:8px; border:1px solid #475569; background:#0f172a; color:#fff;" />
        <input id="expAm" type="number" step="0.5" placeholder="${isEn() ? "Amount" : "المبلغ"}" style="padding:9px; border-radius:8px; border:1px solid #475569; background:#0f172a; color:#fff;" />
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
        <button id="expSave" type="button" style="padding:8px 16px; border:none; border-radius:8px; background:#22c55e; color:#052e16; font-weight:900; cursor:pointer;">${isEn() ? "Save" : "حفظ"}</button>
        <button id="expPrintA4" type="button" style="padding:8px 16px; border:none; border-radius:8px; background:#2563eb; color:#fff; font-weight:900; cursor:pointer;">${isEn() ? "Print A4 All" : "طباعة A4 لكل الفواتير"}</button>
      </div>
      <div style="margin-bottom:8px; color:#fbbf24; font-weight:bold;">${isEn() ? "Total Expenses:" : "إجمالي المصروفات الكامل:"} ${sum.toFixed(2)} ${cur()}</div>
      <div style="overflow-x:auto;">
        <table style="font-size:12px;">
          <thead>
            <tr style="background:#1e293b;">
              <th>#</th>
              <th>${isEn() ? "Company" : "الشركة"}</th>
              <th>${isEn() ? "Invoice #" : "رقم الفاتورة"}</th>
              <th>${isEn() ? "Amount" : "المبلغ"}</th>
              <th>${isEn() ? "Time" : "الوقت"}</th>
            </tr>
          </thead>
          <tbody>${
            state.expenses.map((e, i) => `
              <tr>
                <td>${i + 1}</td>
                <td>${e.company}</td>
                <td>${e.inv}</td>
                <td>${Number(e.amount).toFixed(2)} ${cur()}</td>
                <td>${e.time}</td>
              </tr>
            `).join("") || `<tr><td colspan="5" style="color:#94a3b8; padding:14px;">${isEn() ? "No expenses saved yet" : "لا توجد فواتير شرائية محفوظة"}</td></tr>`
          }</tbody>
        </table>
      </div>
    `;
    bodyEl.querySelector("#expSave").onclick = () => {
      const company = bodyEl.querySelector("#expCo").value.trim();
      const inv = bodyEl.querySelector("#expNo").value.trim();
      const amount = parseFloat(bodyEl.querySelector("#expAm").value);
      if (!company || !inv || isNaN(amount) || amount <= 0) {
        alert(isEn() ? "Please enter company, invoice number and amount." : "أدخل اسم الشركة ورقم الفاتورة والمبلغ بشكل صحيح.");
        return;
      }
      state.expenses.unshift({ company, inv, amount, time: new Date().toLocaleString("ar-QA") });
      save();
      openRectModal("expenses");
    };
    bodyEl.querySelector("#expPrintA4").onclick = printExpensesA4;
  }

  if (type === "chart") {
    titleEl.textContent = isEn() ? "Sales Chart by Channel" : "الرسم البياني للبيع";
    const totals = {};
    SALES_CHANNELS.forEach((c) => { totals[c.k] = 0; });
    state.sales.forEach((s) => {
      const k = s.channel || "tables";
      totals[k] = (totals[k] || 0) + (Number(s.total) || 0);
    });
    const maxVal = Math.max(...Object.values(totals), 1);

    bodyEl.innerHTML = SALES_CHANNELS.map((c) => {
      const val = totals[c.k] || 0;
      const pct = Math.round((val / maxVal) * 100);
      return `
        <div style="margin-bottom:12px; background:#0f172a; padding:10px; border-radius:10px; border:1px solid #1e293b;">
          <div style="display:flex; justify-content:space-between; font-size:13px; margin-bottom:6px;">
            <strong>${isEn() ? c.en : c.ar}</strong>
            <span style="color:#22c55e; font-weight:bold;">${val.toFixed(2)} ${cur()}</span>
          </div>
          <div style="width:100%; height:14px; background:#1e293b; border-radius:999px; overflow:hidden;">
            <div style="width:${pct}%; height:100%; background:linear-gradient(90deg, #2563eb, #22c55e);"></div>
          </div>
        </div>
      `;
    }).join("");
  }

  if (type === "cats") {
    titleEl.textContent = isEn() ? "Categories & Items (AR / EN)" : "الأقسام وإضافة الأصناف والأسعار (عربي / إنجليزي)";
    const opts = state.categories
      .map((c) => `<option value="${c.ar}">${c.ar} / ${c.en}</option>`)
      .join("");

    bodyEl.innerHTML = `
      <div style="background:#0f172a; border:1px solid #334155; border-radius:10px; padding:12px; margin-bottom:12px;">
        <div style="font-weight:900; color:#fbbf24; margin-bottom:8px;">${isEn() ? "Add Main Category" : "إضافة القسم الرئيسي"}</div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <input id="newCatAr" type="text" placeholder="${isEn() ? "Category Name (AR)" : "اسم القسم الرئيسي (عربي)"}" style="flex:1; min-width:140px; padding:9px; border-radius:8px; border:1px solid #475569; background:#111827; color:#fff;" />
          <input id="newCatEn" type="text" placeholder="${isEn() ? "Category Name (EN)" : "اسم القسم الرئيسي (إنجليزي)"}" style="flex:1; min-width:140px; padding:9px; border-radius:8px; border:1px solid #475569; background:#111827; color:#fff;" />
          <button id="addCatBtn" type="button" style="padding:9px 14px; border:none; border-radius:8px; background:#2563eb; color:#fff; font-weight:bold; cursor:pointer;">${isEn() ? "Add Category" : "إضافة القسم"}</button>
        </div>
      </div>

      <div style="background:#0f172a; border:1px solid #334155; border-radius:10px; padding:12px;">
        <div style="font-weight:900; color:#22c55e; margin-bottom:8px;">${isEn() ? "Add Item & Price Inside Category" : "إضافة الصنف والسعر داخل القسم"}</div>
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(145px, 1fr)); gap:8px; margin-bottom:10px;">
          <select id="selCatItem" style="padding:9px; border-radius:8px; border:1px solid #475569; background:#111827; color:#fff;">${opts}</select>
          <input id="itemAr" type="text" placeholder="${isEn() ? "Item Name (AR)" : "اسم الصنف (عربي)"}" style="padding:9px; border-radius:8px; border:1px solid #475569; background:#111827; color:#fff;" />
          <input id="itemEn" type="text" placeholder="${isEn() ? "Item Name (EN)" : "اسم الصنف (إنجليزي)"}" style="padding:9px; border-radius:8px; border:1px solid #475569; background:#111827; color:#fff;" />
          <input id="itemPrice" type="number" step="0.5" placeholder="${isEn() ? "Price" : "السعر"}" style="padding:9px; border-radius:8px; border:1px solid #475569; background:#111827; color:#fff;" />
        </div>
        <button id="saveNewItemBtn" type="button" style="padding:9px 16px; border:none; border-radius:8px; background:#22c55e; color:#052e16; font-weight:900; cursor:pointer;">${isEn() ? "Save Item" : "حفظ الصنف"}</button>
      </div>
    `;

    bodyEl.querySelector("#addCatBtn").onclick = () => {
      const ar = bodyEl.querySelector("#newCatAr").value.trim();
      const en = bodyEl.querySelector("#newCatEn").value.trim() || ar;
      if (!ar) return;
      if (!state.categories.some((c) => c.ar === ar)) {
        state.categories.push({ ar, en });
      }
      activeCat = ar;
      save();
      renderCats();
      renderItems();
      openRectModal("cats");
    };

    bodyEl.querySelector("#saveNewItemBtn").onclick = () => {
      const cat = bodyEl.querySelector("#selCatItem").value;
      const ar = bodyEl.querySelector("#itemAr").value.trim();
      const en = bodyEl.querySelector("#itemEn").value.trim() || ar;
      const price = parseFloat(bodyEl.querySelector("#itemPrice").value);
      if (!ar || isNaN(price) || price < 0) {
        alert(isEn() ? "Enter item name and price." : "أدخل اسم الصنف والسعر بشكل صحيح.");
        return;
      }
      state.items.push({ id: Date.now(), cat, ar, en, price });
      activeCat = cat;
      save();
      renderItems();
      alert(isEn() ? "Item added successfully." : "تمت إضافة الصنف بنجاح.");
    };
  }
}

function renderTables() {
  const wrap = document.getElementById("tblBar");
  if (!wrap) return;
  wrap.innerHTML = "";
  for (let i = 1; i <= TABLE_COUNT; i++) {
    const k = String(i);
    const busy = (state.tables[k] || []).length > 0;
    const active = k === activeTable;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = isEn() ? `T-${i}` : `طاولة ${i}`;
    btn.style.cssText = `
      padding:6px 10px; border-radius:8px; font-size:12px; font-weight:bold; cursor:pointer;
      border:1px solid ${active ? "#86efac" : busy ? "#fde047" : "#334155"};
      background:${active ? "#22c55e" : busy ? "#eab308" : "#1e293b"};
      color:${active || busy ? "#052e16" : "#f8fafc"};
    `;
    btn.onclick = () => {
      activeTable = k;
      paidCash = 0;
      renderTables();
      renderCart();
    };
    wrap.appendChild(btn);
  }
}

function renderCats() {
  const wrap = document.getElementById("catBar");
  if (!wrap) return;
  wrap.innerHTML = "";
  state.categories.forEach((c) => {
    const active = c.ar === activeCat;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = isEn() ? `${c.en} (${c.ar})` : `${c.ar} (${c.en})`;
    btn.style.cssText = `
      padding:8px 12px; border-radius:9px; font-size:12px; cursor:pointer;
      border:1px solid ${active ? "#93c5fd" : "#334155"};
      background:${active ? "#2563eb" : "#1e293b"};
      color:#ffffff; font-weight:${active ? "900" : "600"};
    `;
    btn.onclick = () => {
      activeCat = c.ar;
      renderCats();
      renderItems();
    };
    wrap.appendChild(btn);
  });
}

function renderItems() {
  const grid = document.getElementById("itemGrid");
  const hdr = document.getElementById("catHdr");
  if (!grid) return;
  const cObj = state.categories.find((x) => x.ar === activeCat) || { ar: activeCat, en: activeCat };

  if (hdr) {
    hdr.innerHTML = `
      <span>${isEn() ? "Category:" : "القسم:"} <strong style="color:#fbbf24;">${cObj.ar} / ${cObj.en}</strong></span>
      <span style="font-size:11px; color:#94a3b8;">${isEn() ? "Long-press item to edit type & price" : "اضغط مطولاً على الصنف لتعديل النوع والسعر"}</span>
    `;
  }

  const list = state.items.filter((x) => !activeCat || x.cat === activeCat);
  grid.innerHTML = "";
  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1; padding:18px; text-align:center; color:#94a3b8; background:#0f172a; border-radius:10px; border:1px dashed #334155;">${isEn() ? "No items in this category" : "لا توجد أصناف في هذا القسم"}</div>`;
    return;
  }

  list.forEach((it) => {
    const card = document.createElement("button");
    card.type = "button";
    card.style.cssText = `
      display:flex; flex-direction:column; justify-content:space-between; gap:6px;
      padding:10px; border-radius:11px; border:1px solid #334155;
      background:#0f172a; color:#f8fafc; text-align:start; cursor:pointer;
    `;
    card.innerHTML = `
      <div style="font-size:10px; color:#60a5fa;">${it.cat}</div>
      <div>
        <div style="font-size:14px; font-weight:800;">${it.ar || it.en}</div>
        <div style="font-size:11px; color:#cbd5e1; direction:ltr; text-align:start;">${it.en || it.ar}</div>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #1e293b; padding-top:6px;">
        <span style="font-size:11px; color:#94a3b8;">${isEn() ? "Price" : "السعر"}</span>
        <strong style="color:#22c55e; font-size:13px;">${Number(it.price || 0).toFixed(2)} ${cur()}</strong>
      </div>
    `;
    attachLongPress(card, () => editItemModal(it), () => addItemToCart(it));
    grid.appendChild(card);
  });
}

function renderCart() {
  const box = document.getElementById("cartBox");
  const totEl = document.getElementById("cartTot");
  const chgEl = document.getElementById("cartChg");
  if (!box) return;

  const c = getCart();
  const tot = getTotal();
  if (totEl) totEl.textContent = `${tot.toFixed(2)} ${cur()}`;
  if (chgEl) chgEl.textContent = `${Math.max(0, paidCash - tot).toFixed(2)} ${cur()}`;

  if (!c.length) {
    box.innerHTML = `<div style="text-align:center; color:#94a3b8; padding:20px; font-size:12px;">${isEn() ? "No items added" : "لا توجد أصناف مضافة"}</div>`;
    return;
  }

  box.innerHTML = "";
  c.forEach((x, idx) => {
    const line = ((Number(x.qty) || 1) * (Number(x.price) || 0)).toFixed(2);
    const row = document.createElement("div");
    row.style.cssText = `
      display:flex; justify-content:space-between; align-items:center; gap:6px;
      padding:7px 8px; margin-bottom:6px; background:#0f172a; border:1px solid #1e293b; border-radius:8px; font-size:12px;
    `;
    row.innerHTML = `
      <div style="flex:1; min-width:0;">
        <div style="font-weight:bold; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${isEn() ? x.en : x.ar}</div>
        <div style="color:#22c55e; font-size:11px;">${line} ${cur()}</div>
      </div>
      <div style="display:flex; align-items:center; gap:4px;">
        <button type="button" data-m="${idx}" style="width:24px; height:24px; border-radius:6px; border:1px solid #475569; background:#1e293b; color:#fff; cursor:pointer;">-</button>
        <span style="min-width:16px; text-align:center; font-weight:bold;">${x.qty}</span>
        <button type="button" data-p="${idx}" style="width:24px; height:24px; border-radius:6px; border:1px solid #475569; background:#1e293b; color:#fff; cursor:pointer;">+</button>
      </div>
    `;
    row.querySelector(`[data-m="${idx}"]`).onclick = () => changeQty(idx, -1);
    row.querySelector(`[data-p="${idx}"]`).onclick = () => changeQty(idx, 1);
    box.appendChild(row);
  });
}

function render() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = isEn() ? "ltr" : "rtl";
  document.body.dir = isEn() ? "ltr" : "rtl";
  setCloudBadge();
  renderTables();
  renderCats();
  renderItems();
  renderCart();
}

function bootApp() {
  ensureState();
  initSync();
  if (!document.getElementById("posShell")) {
    const shell = document.createElement("div");
    shell.id = "posShell";
    shell.style.cssText = "min-height:100vh; padding:10px;";
    shell.innerHTML = `
      <header style="background:#111827; border:1px solid #1e293b; border-radius:14px; padding:12px 14px; margin-bottom:10px; box-shadow:0 8px 24px rgba(0,0,0,0.35);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div>
            <div style="font-size:20px; font-weight:900; color:#fbbf24;">مطعم نجمة دمشق</div>
            <div style="font-size:12px; color:#94a3b8;">فرع المنتزه — هاتف 44255336-44355227</div>
          </div>
          <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
            <span id="cloudBadge" style="padding:5px 10px; border:1px solid #f59e0b; border-radius:999px; font-size:11px; font-weight:bold;"></span>
            <button id="langBtn" type="button" style="padding:6px 12px; border-radius:8px; border:1px solid #475569; background:#1e293b; color:#fbbf24; font-weight:bold; cursor:pointer;">English / العربية</button>
            <button id="outBtn" type="button" style="padding:6px 12px; border-radius:8px; border:none; background:#dc2626; color:#fff; font-weight:bold; cursor:pointer;">خروج</button>
          </div>
        </div>

        <div style="display:flex; gap:7px; flex-wrap:wrap; margin-top:10px; padding-top:10px; border-top:1px solid #1e293b;">
          <button id="cashierBtn" type="button" style="padding:8px 16px; border-radius:9px; border:none; background:#22c55e; color:#052e16; font-weight:900; font-size:13px; cursor:pointer;">الكاشير</button>
          <button data-m="reports" type="button" style="padding:8px 12px; border-radius:9px; border:1px solid #334155; background:#1e293b; color:#fff; font-size:12px; font-weight:bold; cursor:pointer;">التقارير اليومية للبيع</button>
          <button data-m="expenses" type="button" style="padding:8px 12px; border-radius:9px; border:1px solid #334155; background:#1e293b; color:#fff; font-size:12px; font-weight:bold; cursor:pointer;">المصروفات / الفواتير الشرائية</button>
          <button data-m="chart" type="button" style="padding:8px 12px; border-radius:9px; border:1px solid #334155; background:#1e293b; color:#fff; font-size:12px; font-weight:bold; cursor:pointer;">الرسم البياني للبيع</button>
          <button data-m="cats" type="button" style="padding:8px 12px; border-radius:9px; border:1px solid #334155; background:#1e293b; color:#fff; font-size:12px; font-weight:bold; cursor:pointer;">الأقسام</button>
        </div>
      </header>

      <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:flex-start;">
        <aside style="flex:0 0 25%; min-width:250px; background:#111827; border:1px solid #1e293b; border-radius:14px; padding:10px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <strong style="color:#fbbf24; font-size:14px;">الفاتورة</strong>
            <button id="clrBtn" type="button" style="background:#7f1d1d; color:#fecaca; border:none; border-radius:7px; padding:4px 9px; font-size:11px; font-weight:bold; cursor:pointer;">تفريغ</button>
          </div>

          <div id="cartBox" style="min-height:160px; max-height:260px; overflow-y:auto;"></div>

          <div style="background:#0f172a; border:1px solid #1e293b; padding:9px; border-radius:10px; margin:9px 0;">
            <div style="display:flex; justify-content:space-between; font-size:14px; font-weight:900;">
              <span>الإجمالي:</span>
              <span id="cartTot" style="color:#22c55e;">0.00 ر.ق</span>
            </div>
            <div style="display:flex; justify-content:space-between; font-size:12px; color:#cbd5e1; margin-top:4px;">
              <span>الباقي:</span>
              <span id="cartChg">0.00 ر.ق</span>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(4,1fr); gap:6px; margin-bottom:8px;">
            <button type="button" class="dn" data-v="50" style="padding:8px 4px; background:#1e293b; color:#fbbf24; border:1px solid #475569; border-radius:8px; font-weight:bold; cursor:pointer;">50</button>
            <button type="button" class="dn" data-v="100" style="padding:8px 4px; background:#1e293b; color:#fbbf24; border:1px solid #475569; border-radius:8px; font-weight:bold; cursor:pointer;">100</button>
            <button type="button" class="dn" data-v="200" style="padding:8px 4px; background:#1e293b; color:#fbbf24; border:1px solid #475569; border-radius:8px; font-weight:bold; cursor:pointer;">200</button>
            <button type="button" class="dn" data-v="500" style="padding:8px 4px; background:#1e293b; color:#fbbf24; border:1px solid #475569; border-radius:8px; font-weight:bold; cursor:pointer;">500</button>
          </div>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">
            <button type="button" id="payCash" style="padding:10px 6px; background:#22c55e; color:#052e16; font-weight:900; font-size:12px; border:none; border-radius:9px; cursor:pointer;">دفع نقداً / Cash</button>
            <button type="button" id="payCard" style="padding:10px 6px; background:#3b82f6; color:#fff; font-weight:900; font-size:12px; border:none; border-radius:9px; cursor:pointer;">دفع بطاقة / Card</button>
          </div>
        </aside>

        <main style="flex:1; min-width:290px; background:#111827; border:1px solid #1e293b; border-radius:14px; padding:12px;">
          <div id="tblBar" style="display:flex; flex-wrap:wrap; gap:5px; margin-bottom:10px;"></div>
          <div id="catBar" style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;"></div>
          <div id="catHdr" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:6px; padding:8px 11px; background:#0f172a; border:1px solid #2563eb; border-radius:9px; font-size:12px; margin-bottom:10px;"></div>
          <div id="itemGrid" style="display:grid; grid-template-columns:repeat(auto-fill, minmax(150px, 1fr)); gap:8px;"></div>
        </main>
      </div>
    `;
    document.body.prepend(shell);

    shell.querySelector("#langBtn").onclick = () => {
      state.lang = state.lang === "en" ? "ar" : "en";
      save();
      render();
    };
    shell.querySelector("#outBtn").onclick = () => {
      sessionStorage.removeItem(AUTH_KEY);
      location.reload();
    };
    shell.querySelector("#cashierBtn").onclick = () => {
      renderTables();
      renderCats();
      renderItems();
    };
    shell.querySelectorAll("[data-m]").forEach((b) => {
      b.onclick = () => openRectModal(b.dataset.m);
    });
    shell.querySelectorAll(".dn").forEach((b) => {
      b.onclick = () => {
        paidCash = Number(b.dataset.v);
        renderCart();
      };
    });
    shell.querySelector("#payCash").onclick = () => payOrder("cash");
    shell.querySelector("#payCard").onclick = () => payOrder("card");
    shell.querySelector("#clrBtn").onclick = () => {
      state.tables[activeTable] = [];
      paidCash = 0;
      save();
      renderCart();
      renderTables();
    };
  }
  render();
}

if (sessionStorage.getItem(AUTH_KEY)) bootApp();
else showLogin();
if (sessionStorage.getItem(AUTH_KEY)) bootApp();
else showLogin();

// ==========================================
// ترويسة الطابعة الحرارية — مطعم نجمة دمشق
// ==========================================
const RECEIPT_HEADER = {
  star: "★",
  brand: "مطعم نجمة دمشق",
  branch: "فرع المنتزه",
  phones: "هاتف 44255336-44355227",
  welcomeAr: "أهلاً وسهلاً .. تشرفتا بزيارتكم",
  welcomeEn: "Welcome .. Honored by Your Visit"
};

function getReceiptHeaderLines() {
  return [
    "          " + RECEIPT_HEADER.star,
    "    " + RECEIPT_HEADER.brand,
    "      " + RECEIPT_HEADER.branch,
    RECEIPT_HEADER.phones,
    "--------------------------------"
  ];
}
