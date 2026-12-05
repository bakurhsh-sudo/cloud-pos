const STORAGE_KEY = "najmat_dimashq_montazah_pos_v2";
const BACKUP_EMAIL = "bakur.hsh@gmail.com";
const SYNC_CHANNEL_NAME = "najmat_dimashq_pos_sync_v1";
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyD4GXzWUQwN1Uhi9b6aJTZ6SKE6IBQGggA",
  authDomain: "dmascus-star-resturant.firebaseapp.com",
  databaseURL: "https://dmascus-star-resturant-default-rtdb.firebaseio.com",
  projectId: "dmascus-star-resturant",
  storageBucket: "dmascus-star-resturant.firebasestorage.app",
  messagingSenderId: "432431245852",
  appId: "1:432431245852:web:cd2f6609c066a67f430dd9"
};

const CLOUD_DOC_PATH = "najmat_dimashq_montazah/pos_state";
let dbRef = null;
let isApplyingCloudState = false;

const DEFAULT_CATEGORIES = [
  { ar: "المقبلات", en: "Appetizers" },
  { ar: "السندويشات", en: "Sandwiches" },
  { ar: "الوجبات الخفيفة", en: "Snacks" },
  { ar: "المشاوي", en: "Grills" },
  { ar: "المشروبات", en: "Beverages" },
  { ar: "وجبات السبت", en: "Saturday Meals" },
  { ar: "وجبات الأحد", en: "Sunday Meals" },
  { ar: "وجبات الاثنين", en: "Monday Meals" },
  { ar: "وجبات الثلاثاء", en: "Tuesday Meals" },
  { ar: "وجبات الأربعاء", en: "Wednesday Meals" },
  { ar: "وجبات الخميس", en: "Thursday Meals" },
  { ar: "وجبات الجمعة", en: "Friday Meals" }
];

const DEFAULT_ITEMS = [
  { id: 1, cat: "المقبلات", ar: "حمص", en: "Hummus", price: 14 },
  { id: 2, cat: "المقبلات", ar: "متبل", en: "Mutabbal", price: 15 },
  { id: 3, cat: "السندويشات", ar: "شاورما دجاج", en: "Chicken Shawarma", price: 16 },
  { id: 4, cat: "السندويشات", ar: "شاورما لحم", en: "Beef Shawarma", price: 18 },
  { id: 5, cat: "الوجبات الخفيفة", ar: "بطاطا مقلية", en: "French Fries", price: 10 },
  { id: 6, cat: "المشاوي", ar: "مشكل مشاوي", en: "Mixed Grill", price: 55 },
  { id: 7, cat: "المشروبات", ar: "عصير ليمون بالنعناع", en: "Lemon Mint", price: 14 }
];

function normalizeCategories(rawCats) {
  if (!Array.isArray(rawCats) || !rawCats.length) {
    return DEFAULT_CATEGORIES.map((c) => ({ ...c }));
  }
  return rawCats.map((c) => {
    if (typeof c === "string") {
      const found = DEFAULT_CATEGORIES.find((d) => d.ar === c);
      return { ar: c, en: found ? found.en : c };
    }
    return { ar: String(c.ar || c.en || "").trim(), en: String(c.en || c.ar || "").trim() };
  }).filter((c) => c.ar);
}

function createEmptyTables(count) {
  const map = {};
  for (let i = 1; i <= count; i++) {
    map[String(i)] = [];
  }
  return map;
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const tablesCount = Math.min(100, Math.max(1, parseInt(parsed.tablesCount, 10) || 12));
      const categories = normalizeCategories(parsed.categories);
      const items = Array.isArray(parsed.items) ? parsed.items : [...DEFAULT_ITEMS];
      const tables = Object.assign(createEmptyTables(tablesCount), parsed.tables || {});
      return {
        lang: parsed.lang === "en" ? "en" : "ar",
        tablesCount,
        hostPin: String(parsed.hostPin || "1234"),
        waiterHostingEnabled: parsed.waiterHostingEnabled !== false,
        categories,
        items,
        tables,
        sales: Array.isArray(parsed.sales) ? parsed.sales : [],
        hospitalities: Array.isArray(parsed.hospitalities) ? parsed.hospitalities : [],
        expenses: Array.isArray(parsed.expenses) ? parsed.expenses : []
      };
    }
  } catch (e) {}

  return {
    lang: "ar",
    tablesCount: 12,
    hostPin: "1234",
    waiterHostingEnabled: true,
    categories: DEFAULT_CATEGORIES.map((c) => ({ ...c })),
    items: [...DEFAULT_ITEMS],
    tables: createEmptyTables(12),
    sales: [],
    hospitalities: [],
    expenses: []
  };
}

let state = loadState();
let activeCategory = state.categories[0]?.ar || "المقبلات";
let activeTable = "1";
let roleMode = "cashier";
let paidCash = 0;
let lastReceipt = null;
let editingItemId = null;
let editingCatAr = null;
let topZIndex = 520;

const syncChannel = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel(SYNC_CHANNEL_NAME) : null;

function broadcastSync(payload = {}) {
  try {
    if (syncChannel) {
      syncChannel.postMessage({ type: "STATE_SYNC", state, ...payload, sentAt: Date.now() });
    }
  } catch (e) {}
}

function saveState(shouldSync = true) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  if (shouldSync) broadcastSync();
}

function getCatLabel(catObj) {
  if (!catObj) return { main: "", sub: "" };
  return state.lang === "en"
    ? { main: catObj.en || catObj.ar, sub: catObj.ar || "" }
    : { main: catObj.ar || catObj.en, sub: catObj.en || "" };
}

function getItemLabel(item) {
  return state.lang === "en"
    ? { main: item.en || item.ar, sub: item.ar || "" }
    : { main: item.ar || item.en, sub: item.en || "" };
}

function applyLanguageDirection() {
  const root = document.getElementById("htmlRoot");
  const isEn = state.lang === "en";
  root.lang = isEn ? "en" : "ar";
  root.dir = isEn ? "ltr" : "rtl";

  document.getElementById("storeTitle").textContent = isEn
    ? "Najmat Dimashq - Montazah POS"
    : "نجمة دمشق - فرع المنتزه POS";
  document.getElementById("storeContacts").textContent = isEn
    ? "Tel: 44355226 - 44355227"
    : "هاتف: 44355226 - 44355227";
  document.getElementById("langToggleBtn").textContent = isEn ? "العربية" : "AR / EN";
  document.getElementById("backupBtn").textContent = isEn ? "Backup" : "نسخة احتياطية";
  document.getElementById("printA4Btn").textContent = isEn ? "Print A4" : "طباعة A4";
  document.getElementById("invoiceTitle").textContent = isEn ? "Current Bill" : "الفاتورة الحالية";
  document.getElementById("paidLabel").textContent = isEn ? "Cash Paid:" : "المدفوع نقداً:";
  document.getElementById("changeLabel").textContent = isEn ? "Change:" : "الباقي:";
  document.getElementById("totalLabel").textContent = isEn ? "Total:" : "الإجمالي:";
  document.getElementById("payCashBtn").textContent = isEn ? "Pay Cash" : "دفع نقداً";
  document.getElementById("payCardBtn").textContent = isEn ? "Pay Card" : "دفع بطاقة";
  document.getElementById("reprintBtn").textContent = isEn ? "Reprint" : "إعادة طباعة";
  document.getElementById("clearTableBtn").textContent = isEn ? "Clear Table" : "تفريغ الطاولة";
  document.getElementById("addItemBtn").textContent = isEn ? "Add Item" : "إضافة صنف";
  document.getElementById("sendWaiterOrderBtn").textContent = isEn ? "Sync Order to Cashier" : "إرسال ومزامنة الطلب للكاشير";
  document.getElementById("longPressHint").textContent = isEn
    ? "Tip: Long-press any category or item to edit name, price, or category."
    : "نصيحة: اضغط مطولاً على أي قسم أو صنف لتعديل الاسم أو السعر أو القسم.";

  document.getElementById("navPosBtn").textContent = isEn ? "POS & Tables" : "الكاشير والطاولات";
  document.getElementById("navExpensesBtn").textContent = isEn ? "Expenses" : "المصروفات";
  document.getElementById("navReportsBtn").textContent = isEn ? "Reports" : "التقارير";
  document.getElementById("navChartBtn").textContent = isEn ? "Chart" : "الرسم البياني";
  document.getElementById("navHospBtn").textContent = isEn ? "Hospitality" : "الضيافة";
  document.getElementById("navCatsBtn").textContent = isEn ? "Categories" : "الأقسام";
  document.getElementById("navSettingsBtn").textContent = isEn ? "Settings" : "الإعدادات";
}

function updateCloudIndicator() {
  const dot = document.getElementById("cloudDot");
  const text = document.getElementById("cloudText");
  const online = navigator.onLine;
  if (online) {
    dot.classList.add("online");
    text.textContent = state.lang === "en" ? "Online + Local Sync" : "سحابي متصل + مزامنة";
  } else {
    dot.classList.remove("online");
    text.textContent = state.lang === "en" ? "Offline Local Mode" : "وضع محلي (بدون نت)";
  }
}

window.addEventListener("online", updateCloudIndicator);
window.addEventListener("offline", updateCloudIndicator);

function attachLongPress(el, onLongPress, onTap) {
  let timer = null;
  let triggered = false;

  const start = () => {
    triggered = false;
    timer = setTimeout(() => {
      triggered = true;
      onLongPress();
    }, 550);
  };

  const cancel = () => {
    if (timer) clearTimeout(timer);
  };

  el.addEventListener("pointerdown", start);
  el.addEventListener("pointerup", cancel);
  el.addEventListener("pointerleave", cancel);
  el.addEventListener("pointercancel", cancel);
  el.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    onLongPress();
  });
  el.addEventListener("click", () => {
    if (triggered) return;
    if (onTap) onTap();
  });
}

function ensureTablesIntegrity() {
  for (let i = 1; i <= state.tablesCount; i++) {
    const key = String(i);
    if (!Array.isArray(state.tables[key])) state.tables[key] = [];
  }
  if (Number(activeTable) > state.tablesCount) {
    activeTable = "1";
  }
}

function renderTablesBar() {
  ensureTablesIntegrity();
  const bar = document.getElementById("tablesBar");
  bar.innerHTML = "";

  const label = document.createElement("span");
  label.style.fontSize = "12px";
  label.style.fontWeight = "bold";
  label.style.color = "#fbbf24";
  label.textContent = state.lang === "en" ? "Tables:" : "الطاولات:";
  bar.appendChild(label);

  for (let i = 1; i <= state.tablesCount; i++) {
    const tId = String(i);
    const itemsInTable = state.tables[tId] || [];
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "table-chip"
      + (tId === activeTable ? " active" : "")
      + (itemsInTable.length > 0 ? " has-order" : "");
    const prefix = state.lang === "en" ? "T" : "طاولة";
    btn.textContent = itemsInTable.length > 0 ? `${prefix} ${tId} (${itemsInTable.length})` : `${prefix} ${tId}`;
    btn.addEventListener("click", () => {
      activeTable = tId;
      paidCash = 0;
      renderTablesBar();
      renderCart();
    });
    bar.appendChild(btn);
  }
}

function renderCategoriesBar() {
  const bar = document.getElementById("catsBar");
  bar.innerHTML = "";
  if (!state.categories.some((c) => c.ar === activeCategory)) {
    activeCategory = state.categories[0]?.ar || "";
  }
  state.categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cat-btn" + (cat.ar === activeCategory ? " active" : "");
    const lbl = getCatLabel(cat);
    btn.textContent = lbl.main;
    attachLongPress(
      btn,
      () => openEditCatModal(cat),
      () => {
        activeCategory = cat.ar;
        renderCategoriesBar();
        renderItems();
      }
    );
    bar.appendChild(btn);
  });
}

function openEditItemModal(item) {
  if (roleMode !== "cashier") return;
  editingItemId = item.id;
  document.getElementById("editItemAr").value = item.ar;
  document.getElementById("editItemEn").value = item.en;
  document.getElementById("editItemPrice").value = item.price;

  const sel = document.getElementById("editItemCat");
  sel.innerHTML = "";
  state.categories.forEach((c) => {
    const opt = document.createElement("option");
    opt.value = c.ar;
    opt.textContent = `${c.ar} - ${c.en}`;
    if (c.ar === item.cat) opt.selected = true;
    sel.appendChild(opt);
  });

  document.getElementById("editItemModal").classList.add("show");
}

function closeEditItemModal() {
  editingItemId = null;
  document.getElementById("editItemModal").classList.remove("show");
}

function openEditCatModal(cat) {
  if (roleMode !== "cashier") return;
  editingCatAr = cat.ar;
  document.getElementById("editCatAr").value = cat.ar;
  document.getElementById("editCatEn").value = cat.en;
  document.getElementById("editCatModal").classList.add("show");
}

function closeEditCatModal() {
  editingCatAr = null;
  document.getElementById("editCatModal").classList.remove("show");
}

function renderItems() {
  const grid = document.getElementById("itemsGrid");
  grid.innerHTML = "";
  const filtered = state.items.filter((it) => it.cat === activeCategory);
  if (!filtered.length) {
    grid.innerHTML = `<div style='color:#94a3b8;'>${state.lang === "en" ? "No items in this category yet." : "لا توجد أصناف في هذه الخانة بعد. أضف صنفاً من الأعلى."}</div>`;
    return;
  }

  filtered.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "item-card";

    const lbl = getItemLabel(item);
    const mainEl = document.createElement("div");
    mainEl.className = "item-main";
    mainEl.textContent = lbl.main;

    const subEl = document.createElement("div");
    subEl.className = "item-sub";
    subEl.textContent = lbl.sub;

    const priceEl = document.createElement("div");
    priceEl.className = "item-price" + (idx % 2 === 1 ? " alt-green" : "");
    priceEl.textContent = `${Number(item.price).toFixed(2)} ${state.lang === "en" ? "QAR" : "ر.ق"}`;

    card.appendChild(mainEl);
    card.appendChild(subEl);
    card.appendChild(priceEl);

    attachLongPress(
      card,
      () => openEditItemModal(item),
      () => addToCart(item)
    );

    grid.appendChild(card);
  });
}

function getCurrentTableCart() {
  ensureTablesIntegrity();
  return state.tables[activeTable] || [];
}

function addToCart(item) {
  ensureTablesIntegrity();
  const list = state.tables[activeTable];
  const existing = list.find((c) => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    list.push({ id: item.id, ar: item.ar, en: item.en, price: Number(item.price), qty: 1 });
  }
  saveState();
  renderTablesBar();
  renderCart();
}

function getCartTotal() {
  return getCurrentTableCart().reduce((sum, row) => sum + row.price * row.qty, 0);
}

function renderCart() {
  const box = document.getElementById("invoiceLines");
  const totalEl = document.getElementById("invoiceTotal");
  const waiterTotalEl = document.getElementById("waiterTotalVal");
  const paidEl = document.getElementById("paidAmount");
  const changeEl = document.getElementById("changeAmount");
  const badge = document.getElementById("activeTableBadge");

  badge.textContent = state.lang === "en" ? `Table ${activeTable}` : `طاولة ${activeTable}`;
  const cart = getCurrentTableCart();
  const total = getCartTotal();
  const unit = state.lang === "en" ? "QAR" : "ر.ق";

  totalEl.textContent = `${total.toFixed(2)} ${unit}`;
  if (waiterTotalEl) waiterTotalEl.textContent = `${total.toFixed(2)} ${unit}`;
  paidEl.textContent = paidCash.toFixed(2);
  const diff = Math.max(0, paidCash - total);
  changeEl.textContent = diff.toFixed(2);

  if (!cart.length) {
    box.innerHTML = state.lang === "en" ? "Table bill is empty" : "الفاتورة فارغة";
    return;
  }

  box.innerHTML = "";
  cart.forEach((row) => {
    const lbl = getItemLabel(row);
    const line = document.createElement("div");
    line.className = "line-row";
    line.innerHTML = `<span>${lbl.main} (${row.qty})</span><span>${(row.price * row.qty).toFixed(2)} ${unit}</span>`;

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.className = "btn btn-red btn-sm";
    minusBtn.textContent = "-";
    minusBtn.addEventListener("click", () => {
      row.qty -= 1;
      if (row.qty <= 0) {
        state.tables[activeTable] = state.tables[activeTable].filter((x) => x.id !== row.id);
      }
      saveState();
      renderTablesBar();
      renderCart();
    });

    line.appendChild(minusBtn);
    box.appendChild(line);
  });
}

function buildReceiptText(sale) {
  const lines = [
    "نجمة دمشق - فرع المنتزه",
    "هاتف: 44355226 - 44355227",
    "------------------------------",
    `فاتورة رقم: #${sale.id} | طاولة: ${sale.table || "-"}`,
    `الوقت: ${sale.time}`,
    `طريقة الدفع: ${sale.method}`,
    "------------------------------"
  ];
  sale.items.forEach((it) => {
    lines.push(`${it.ar} x${it.qty} = ${(it.price * it.qty).toFixed(2)} ر.ق`);
  });
  lines.push("------------------------------");
  lines.push(`الإجمالي: ${sale.total.toFixed(2)} ر.ق`);
  lines.push(`المدفوع: ${sale.paid.toFixed(2)} ر.ق`);
  lines.push(`الباقي: ${sale.change.toFixed(2)} ر.ق`);
  lines.push("شكراً لزيارتكم");
  return lines.join("\n");
}

function printViaRawBT(receiptText) {
  const encoded = encodeURIComponent(receiptText);
  window.location.href = `rawbt:${encoded}`;
}

function completePayment(method) {
  const cart = getCurrentTableCart();
  if (!cart.length) {
    alert("أضف أصنافاً إلى الطاولة أولاً.");
    return;
  }
  const total = getCartTotal();
  const paid = method === "بطاقة" ? total : (paidCash >= total ? paidCash : total);
  const change = method === "بطاقة" ? 0 : Math.max(0, paid - total);

  const sale = {
    id: Date.now().toString().slice(-6),
    table: activeTable,
    method,
    items: cart.map((c) => ({ ...c })),
    total,
    paid,
    change,
    time: new Date().toLocaleString("ar-QA")
  };

  state.sales.unshift(sale);
  state.tables[activeTable] = [];
  lastReceipt = sale;
  paidCash = 0;
  saveState();

  renderTablesBar();
  renderCart();
  renderReports();
  renderChart();

  printViaRawBT(buildReceiptText(sale));
}

function renderReports() {
  const summary = document.getElementById("dailySummary");
  const tbody = document.getElementById("salesTableBody");
  const totalSales = state.sales.reduce((s, x) => s + x.total, 0);
  summary.innerHTML = `<p>عدد الفواتير: <strong>${state.sales.length}</strong> | إجمالي المبيعات: <strong style="color:#22c55e;">${totalSales.toFixed(2)} ر.ق</strong></p>`;

  tbody.innerHTML = "";
  state.sales.forEach((sale) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>#${sale.id}</td><td>طاولة ${sale.table || "-"}</td><td>${sale.method}</td><td>${sale.total.toFixed(2)}</td><td>${sale.paid.toFixed(2)}</td><td>${sale.change.toFixed(2)}</td><td>${sale.time}</td>`;
    const tdBtn = document.createElement("td");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-blue btn-sm";
    btn.textContent = "طباعة";
    btn.addEventListener("click", () => {
      lastReceipt = sale;
      printViaRawBT(buildReceiptText(sale));
    });
    tdBtn.appendChild(btn);
    tr.appendChild(tdBtn);
    tbody.appendChild(tr);
  });
}

function renderChart() {
  const canvas = document.getElementById("salesCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const recent = state.sales.slice(0, 8).reverse();
  ctx.fillStyle = "#f8fafc";
  ctx.font = "14px Tahoma";
  ctx.fillText("آخر الفواتير (ر.ق)", 20, 28);

  if (!recent.length) {
    ctx.fillStyle = "#94a3b8";
    ctx.fillText("لا توجد مبيعات مسجلة لعرض الرسم البياني بعد.", 20, 80);
    return;
  }

  const maxVal = Math.max(...recent.map((r) => r.total), 10);
  const barWidth = 55;
  const gap = 22;

  recent.forEach((sale, i) => {
    const barHeight = Math.max(10, (sale.total / maxVal) * 170);
    const x = 35 + i * (barWidth + gap);
    const y = 230 - barHeight;

    ctx.fillStyle = "#22c55e";
    ctx.fillRect(x, y, barWidth, barHeight);

    ctx.fillStyle = "#fbbf24";
    ctx.font = "11px Tahoma";
    ctx.fillText(sale.total.toFixed(0), x + 8, y - 6);

    ctx.fillStyle = "#cbd5e1";
    ctx.fillText(`#${String(sale.id).slice(-3)}`, x + 10, 248);
  });
}

function renderHospitalities() {
  const tbody = document.getElementById("hospTableBody");
  tbody.innerHTML = "";
  state.hospitalities.forEach((h) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${h.name}</td><td>${h.role}</td><td>${Number(h.amount).toFixed(2)}</td><td>${h.note}</td><td>${h.time}</td>`;
    tbody.appendChild(tr);
  });
}

function renderCategoriesPage() {
  const ul = document.getElementById("catsList");
  ul.innerHTML = "";
  state.categories.forEach((cat) => {
    const li = document.createElement("li");
    li.style.padding = "8px 10px";
    li.style.marginBottom = "6px";
    li.style.background = "#111827";
    li.style.border = "1px solid #334155";
    li.style.borderRadius = "8px";
    li.style.cursor = "pointer";
    li.textContent = `${cat.ar} — ${cat.en}`;
    attachLongPress(li, () => openEditCatModal(cat), () => {
      activeCategory = cat.ar;
      renderCategoriesBar();
      renderItems();
    });
    ul.appendChild(li);
  });
}

function renderExpenses() {
  const tbody = document.getElementById("expensesTableBody");
  tbody.innerHTML = "";
  state.expenses.forEach((ex) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${ex.company}</td><td>${ex.invNo}</td><td>${Number(ex.amount).toFixed(2)}</td><td>${ex.date}</td>`;
    tbody.appendChild(tr);
  });
}

function printExpensesA4() {
  const totalExp = state.expenses.reduce((sum, ex) => sum + Number(ex.amount || 0), 0);
  const rowsHtml = state.expenses.map((ex, idx) => `
    <tr>
      <td>${idx + 1}</td>
      <td>${ex.company || "-"}</td>
      <td>${ex.invNo || "-"}</td>
      <td>${Number(ex.amount || 0).toFixed(2)} ر.ق</td>
      <td>${ex.date || "-"}</td>
    </tr>
  `).join("");

  const win = window.open("", "_blank", "width=850,height=650");
  if (!win) {
    alert("يرجى السماح بفتح النوافذ المنبثقة للطباعة.");
    return;
  }

  win.document.write(`
    <html lang="ar" dir="rtl">
    <head>
      <title>تقرير المصروفات A4 - نجمة دمشق</title>
      <style>
        body { font-family: Tahoma, Arial, sans-serif; padding: 24px; color: #111; }
        h2 { margin: 0 0 6px; }
        .meta { color: #555; font-size: 13px; margin-bottom: 16px; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 13px; }
        th, td { border: 1px solid #333; padding: 8px; text-align: center; }
        th { background: #f1f5f9; }
        .summary { margin-top: 14px; font-size: 15px; font-weight: bold; }
      </style>
    </head>
    <body>
      <h2>نجمة دمشق - فرع المنتزه (كشف المصروفات والمشتريات A4)</h2>
      <div class="meta">هاتف: 44355226 - 44355227 | تاريخ الطباعة: ${new Date().toLocaleString("ar-QA")}</div>
      <table>
        <thead>
          <tr>
            <th>#</th>
            <th>اسم الشركة / المورد</th>
            <th>رقم الفاتورة</th>
            <th>المبلغ</th>
            <th>التاريخ</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml || '<tr><td colspan="5">لا توجد مصروفات مسجلة</td></tr>'}
        </tbody>
      </table>
      <div class="summary">إجمالي المصروفات: ${totalExp.toFixed(2)} ر.ق (عدد القيود: ${state.expenses.length})</div>
      <script>window.onload = function() { window.print(); };<\/script>
    </body>
    </html>
  `);
  win.document.close();
}

/* إدارة النوافذ المنبثقة السحب والتصغير والتكبير والإغلاق */
function openFloatingWindow(winId) {
  const win = document.getElementById(winId);
  if (!win) return;
  win.classList.remove("minimized");
  win.classList.add("open");
  topZIndex += 1;
  win.style.zIndex = String(topZIndex);

  if (winId === "chartWin") renderChart();
  if (winId === "reportsWin") renderReports();
  if (winId === "managerWin") renderHospitalities();
  if (winId === "categoriesWin") renderCategoriesPage();
  if (winId === "expensesWin") renderExpenses();
  if (winId === "settingsWin") renderDiagnostics();
  renderMinimizedDock();
}

function closeFloatingWindow(winId) {
  const win = document.getElementById(winId);
  if (!win) return;
  win.classList.remove("open", "minimized", "maximized");
  renderMinimizedDock();
}

function renderMinimizedDock() {
  const dock = document.getElementById("minimizedDock");
  dock.innerHTML = "";
  document.querySelectorAll(".floating-win.open.minimized").forEach((win) => {
    const title = win.querySelector(".win-title")?.textContent || win.id;
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "btn btn-gold btn-sm";
    chip.textContent = `🗖 ${title}`;
    chip.addEventListener("click", () => {
      win.classList.remove("minimized");
      topZIndex += 1;
      win.style.zIndex = String(topZIndex);
      renderMinimizedDock();
    });
    dock.appendChild(chip);
  });
}

function setupDraggableAndResizableWindows() {
  document.querySelectorAll(".floating-win").forEach((win) => {
    const header = win.querySelector(".win-header");
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let origLeft = 0;
    let origTop = 0;

    header.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".win-ctrl-btn")) return;
      if (win.classList.contains("maximized")) return;
      dragging = true;
      topZIndex += 1;
      win.style.zIndex = String(topZIndex);

      const rect = win.getBoundingClientRect();
      win.style.transform = "none";
      win.style.left = `${rect.left}px`;
      win.style.top = `${rect.top}px`;

      startX = e.clientX;
      startY = e.clientY;
      origLeft = rect.left;
      origTop = rect.top;
      header.setPointerCapture(e.pointerId);
    });

    header.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      win.style.left = `${Math.max(0, origLeft + dx)}px`;
      win.style.top = `${Math.max(0, origTop + dy)}px`;
    });

    header.addEventListener("pointerup", () => {
      dragging = false;
    });

    win.querySelectorAll(".win-ctrl-btn").forEach((ctrl) => {
      ctrl.addEventListener("click", () => {
        const act = ctrl.getAttribute("data-act");
        if (act === "close") {
          closeFloatingWindow(win.id);
        } else if (act === "min") {
          win.classList.remove("maximized");
          win.classList.toggle("minimized");
          renderMinimizedDock();
        } else if (act === "max") {
          win.classList.remove("minimized");
          win.classList.toggle("maximized");
          renderMinimizedDock();
        }
      });
    });
  });
}

/* وضع الويتر واستضافة المدير */
function applyRoleModeUI() {
  const isWaiter = roleMode === "waiter";
  document.getElementById("roleModeSelect").value = roleMode;
  document.getElementById("addItemBox").style.display = isWaiter ? "none" : "flex";
  document.getElementById("cashierPaySection").style.display = isWaiter ? "none" : "block";
  document.getElementById("waiterSendSection").style.display = isWaiter ? "block" : "none";

  document.getElementById("navExpensesBtn").style.display = isWaiter ? "none" : "inline-flex";
  document.getElementById("navReportsBtn").style.display = isWaiter ? "none" : "inline-flex";
  document.getElementById("navChartBtn").style.display = isWaiter ? "none" : "inline-flex";
  document.getElementById("navHospBtn").style.display = isWaiter ? "none" : "inline-flex";
  document.getElementById("navCatsBtn").style.display = isWaiter ? "none" : "inline-flex";
  document.getElementById("navSettingsBtn").style.display = isWaiter ? "none" : "inline-flex";
  document.getElementById("backupBtn").style.display = isWaiter ? "none" : "inline-flex";
  document.getElementById("printA4Btn").style.display = isWaiter ? "none" : "inline-flex";

  if (isWaiter) {
    document.querySelectorAll(".floating-win.open").forEach((w) => closeFloatingWindow(w.id));
  }
}

function renderDiagnostics() {
  const out = document.getElementById("diagnosticsOutput");
  const rawLen = (localStorage.getItem(STORAGE_KEY) || "").length;
  out.textContent = [
    `حالة التخزين المحلي: نشط (${rawLen} حرف)`,
    `عدد الأقسام: ${state.categories.length} | عدد الأصناف: ${state.items.length}`,
    `عدد الطاولات: ${state.tablesCount} | استضافة الويتر: ${state.waiterHostingEnabled ? "مفعّلة" : "متوقفة"}`,
    `رمز الاستضافة الحالي: ${state.hostPin}`,
    `إجمالي الفواتير: ${state.sales.length} | إجمالي المصروفات: ${state.expenses.length}`
  ].join("\n");
}

function bindEvents() {
  document.getElementById("langToggleBtn").addEventListener("click", () => {
    state.lang = state.lang === "ar" ? "en" : "ar";
    saveState(false);
    applyLanguageDirection();
    updateCloudIndicator();
    renderTablesBar();
    renderCategoriesBar();
    renderItems();
    renderCart();
  });

  document.getElementById("roleModeSelect").addEventListener("change", (e) => {
    const nextMode = e.target.value;
    if (nextMode === "waiter") {
      if (!state.waiterHostingEnabled) {
        alert("استضافة الويتر متوقفة من مدير الكاشير.");
        e.target.value = "cashier";
        return;
      }
      document.getElementById("waiterCodeInput").value = "";
      document.getElementById("waiterAuthModal").classList.add("show");
      e.target.value = roleMode;
    } else {
      roleMode = "cashier";
      applyRoleModeUI();
    }
  });

  document.getElementById("confirmWaiterCodeBtn").addEventListener("click", () => {
    const code = document.getElementById("waiterCodeInput").value.trim();
    if (code && code === state.hostPin) {
      roleMode = "waiter";
      document.getElementById("waiterAuthModal").classList.remove("show");
      applyRoleModeUI();
    } else {
      alert("رمز الاستضافة غير صحيح.");
    }
  });

  document.getElementById("cancelWaiterCodeBtn").addEventListener("click", () => {
    document.getElementById("waiterAuthModal").classList.remove("show");
  });

  document.querySelectorAll("[data-open-win]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-open-win");
      document.querySelectorAll(".nav-tabs .tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      if (target !== "pos") {
        openFloatingWindow(target);
      }
    });
  });

  document.getElementById("addItemBtn").addEventListener("click", () => {
    const ar = document.getElementById("itemNameAr").value.trim();
    const en = document.getElementById("itemNameEn").value.trim() || ar;
    const price = parseFloat(document.getElementById("itemPrice").value);
    if (!ar || isNaN(price) || price < 0) {
      alert("أدخل اسم الصنف والسعر بشكل صحيح.");
      return;
    }
    state.items.push({
      id: Date.now(),
      cat: activeCategory,
      ar,
      en,
      price
    });
    saveState();
    document.getElementById("itemNameAr").value = "";
    document.getElementById("itemNameEn").value = "";
    document.getElementById("itemPrice").value = "";
    renderItems();
  });

  document.querySelectorAll(".note-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = parseFloat(btn.getAttribute("data-note"));
      paidCash += val;
      renderCart();
    });
  });

  document.getElementById("payCardBtn").addEventListener("click", () => completePayment("بطاقة"));
  document.getElementById("payCashBtn").addEventListener("click", () => completePayment("نقداً"));

  document.getElementById("clearTableBtn").addEventListener("click", () => {
    state.tables[activeTable] = [];
    paidCash = 0;
    saveState();
    renderTablesBar();
    renderCart();
  });

  document.getElementById("sendWaiterOrderBtn").addEventListener("click", () => {
    const cart = getCurrentTableCart();
    if (!cart.length) {
      alert("اختر أصنافاً للطاولة أولاً.");
      return;
    }
    saveState(true);
    broadcastSync({ waiterSentTable: activeTable });
    const msg = document.getElementById("waiterSyncMsg");
    msg.textContent = state.lang === "en"
      ? `Synced Table ${activeTable} order to Cashier.`
      : `تمت مزامنة طلب طاولة ${activeTable} مع الكاشير الرئيسي.`;
  });

  document.getElementById("reprintBtn").addEventListener("click", () => {
    if (!lastReceipt) {
      alert("لا يوجد إيصال سابق لإعادة طباعته.");
      return;
    }
    printViaRawBT(buildReceiptText(lastReceipt));
  });

  document.getElementById("addHospBtn").addEventListener("click", () => {
    const name = document.getElementById("staffName").value.trim();
    const role = document.getElementById("staffRole").value;
    const amount = parseFloat(document.getElementById("hospAmount").value) || 0;
    const note = document.getElementById("hospNote").value.trim();
    if (!name) {
      alert("أدخل الاسم أولاً.");
      return;
    }
    state.hospitalities.unshift({
      name,
      role,
      amount,
      note,
      time: new Date().toLocaleString("ar-QA")
    });
    saveState();
    document.getElementById("staffName").value = "";
    document.getElementById("hospAmount").value = "";
    document.getElementById("hospNote").value = "";
    renderHospitalities();
  });

  document.getElementById("addCatBtn").addEventListener("click", () => {
    const ar = document.getElementById("newCatAr").value.trim();
    const en = document.getElementById("newCatEn").value.trim() || ar;
    if (!ar) return;
    if (!state.categories.some((c) => c.ar === ar)) {
      state.categories.push({ ar, en });
      activeCategory = ar;
      saveState();
      renderCategoriesBar();
      renderCategoriesPage();
      renderItems();
    }
    document.getElementById("newCatAr").value = "";
    document.getElementById("newCatEn").value = "";
  });

  document.getElementById("addExpenseBtn").addEventListener("click", () => {
    const company = document.getElementById("companyName").value.trim();
    const invNo = document.getElementById("companyInvNo").value.trim();
    const amount = parseFloat(document.getElementById("companyAmount").value);
    if (!company || isNaN(amount)) {
      alert("أدخل اسم الشركة والمبلغ.");
      return;
    }
    state.expenses.unshift({
      company,
      invNo,
      amount,
      date: new Date().toLocaleDateString("ar-QA")
    });
    saveState();
    document.getElementById("companyName").value = "";
    document.getElementById("companyInvNo").value = "";
    document.getElementById("companyAmount").value = "";
    renderExpenses();
  });

  document.getElementById("printExpensesA4Btn").addEventListener("click", printExpensesA4);

  document.getElementById("printA4Btn").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("backupBtn").addEventListener("click", () => {
    saveState(false);
    const dataStr = JSON.stringify({
      accountEmail: BACKUP_EMAIL,
      restaurant: "نجمة دمشق - فرع المنتزه",
      exportedAt: new Date().toISOString(),
      data: state
    }, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `najmat-dimashq-pos-backup-${BACKUP_EMAIL}.json`;
    a.click();
    URL.revokeObjectURL(url);
    alert(`تم حفظ نسخة المشروع والبيانات وربطها بالبريد ${BACKUP_EMAIL}`);
  });

  /* حفظ تعديل الصنف */
  document.getElementById("saveEditItemBtn").addEventListener("click", () => {
    if (editingItemId === null) return;
    const target = state.items.find((x) => x.id === editingItemId);
    if (target) {
      const ar = document.getElementById("editItemAr").value.trim();
      const en = document.getElementById("editItemEn").value.trim() || ar;
      const price = parseFloat(document.getElementById("editItemPrice").value);
      const cat = document.getElementById("editItemCat").value;
      if (ar) target.ar = ar;
      if (en) target.en = en;
      if (!isNaN(price) && price >= 0) target.price = price;
      if (cat) target.cat = cat;
      saveState();
      renderItems();
      renderCart();
    }
    closeEditItemModal();
  });

  document.getElementById("deleteEditItemBtn").addEventListener("click", () => {
    if (editingItemId === null) return;
    state.items = state.items.filter((x) => x.id !== editingItemId);
    saveState();
    renderItems();
    closeEditItemModal();
  });

  document.getElementById("cancelEditItemBtn").addEventListener("click", closeEditItemModal);

  /* حفظ تعديل القسم */
  document.getElementById("saveEditCatBtn").addEventListener("click", () => {
    if (!editingCatAr) return;
    const catObj = state.categories.find((c) => c.ar === editingCatAr);
    const newAr = document.getElementById("editCatAr").value.trim();
    const newEn = document.getElementById("editCatEn").value.trim() || newAr;
    if (catObj && newAr) {
      const oldAr = catObj.ar;
      catObj.ar = newAr;
      catObj.en = newEn;
      state.items.forEach((it) => {
        if (it.cat === oldAr) it.cat = newAr;
      });
      if (activeCategory === oldAr) activeCategory = newAr;
      saveState();
      renderCategoriesBar();
      renderCategoriesPage();
      renderItems();
    }
    closeEditCatModal();
  });

  document.getElementById("deleteEditCatBtn").addEventListener("click", () => {
    if (!editingCatAr) return;
    if (state.categories.length <= 1) {
      alert("يجب الإبقاء على قسم واحد على الأقل.");
      return;
    }
    const oldAr = editingCatAr;
    state.categories = state.categories.filter((c) => c.ar !== oldAr);
    const fallback = state.categories[0].ar;
    state.items.forEach((it) => {
      if (it.cat === oldAr) it.cat = fallback;
    });
    if (activeCategory === oldAr) activeCategory = fallback;
    saveState();
    renderCategoriesBar();
    renderCategoriesPage();
    renderItems();
    closeEditCatModal();
  });

  document.getElementById("cancelEditCatBtn").addEventListener("click", closeEditCatModal);

  /* الإعدادات وإصلاح الأخطاء */
  document.getElementById("saveSettingsBtn").addEventListener("click", () => {
    const count = Math.min(100, Math.max(1, parseInt(document.getElementById("tablesCountInput").value, 10) || 12));
    const pin = document.getElementById("hostPinInput").value.trim() || "1234";
    const enabled = document.getElementById("waiterHostingEnabled").value === "true";

    state.tablesCount = count;
    state.hostPin = pin;
    state.waiterHostingEnabled = enabled;
    ensureTablesIntegrity();
    saveState();
    renderTablesBar();
    renderCart();
    renderDiagnostics();
    alert("تم حفظ إعدادات الطاولات واستضافة الويتر.");
  });

  document.getElementById("repairDataBtn").addEventListener("click", () => {
    state.categories = normalizeCategories(state.categories);
    if (!Array.isArray(state.items)) state.items = [...DEFAULT_ITEMS];
    if (!Array.isArray(state.sales)) state.sales = [];
    if (!Array.isArray(state.expenses)) state.expenses = [];
    if (!Array.isArray(state.hospitalities)) state.hospitalities = [];
    ensureTablesIntegrity();
    saveState();
    renderTablesBar();
    renderCategoriesBar();
    renderItems();
    renderCart();
    renderDiagnostics();
    alert("تم فحص وإصلاح بنية البيانات بنجاح.");
  });

  document.getElementById("restoreDefaultsBtn").addEventListener("click", () => {
    if (!confirm("استعادة الأقسام والأصناف الافتراضية مع الإبقاء على المبيعات والمصروفات؟")) return;
    state.categories = DEFAULT_CATEGORIES.map((c) => ({ ...c }));
    state.items = [...DEFAULT_ITEMS];
    activeCategory = state.categories[0].ar;
    saveState();
    renderCategoriesBar();
    renderCategoriesPage();
    renderItems();
    renderDiagnostics();
  });

  document.getElementById("clearAllDataBtn").addEventListener("click", () => {
    if (!confirm("هل أنت متأكد من مسح كل البيانات المحلية وإعادة ضبط النظام؟")) return;
    localStorage.removeItem(STORAGE_KEY);
    state = loadState();
    activeCategory = state.categories[0].ar;
    activeTable = "1";
    saveState(false);
    renderTablesBar();
    renderCategoriesBar();
    renderItems();
    renderCart();
    renderReports();
    renderExpenses();
    renderHospitalities();
    renderDiagnostics();
  });

  /* المزامنة اللحظية بين التبويبات والأجهزة */
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY && e.newValue) {
      state = loadState();
      renderTablesBar();
      renderCategoriesBar();
      renderItems();
      renderCart();
      renderReports();
      renderExpenses();
    }
  });

  if (syncChannel) {
    syncChannel.onmessage = (ev) => {
      if (ev.data && ev.data.type === "STATE_SYNC" && ev.data.state) {
        state = { ...state, ...ev.data.state };
        ensureTablesIntegrity();
        renderTablesBar();
        renderCategoriesBar();
        renderItems();
        renderCart();
        renderReports();
        if (ev.data.waiterSentTable && roleMode === "cashier") {
          activeTable = String(ev.data.waiterSentTable);
          renderTablesBar();
          renderCart();
        }
      }
    };
  }
}

document.getElementById("tablesCountInput").value = state.tablesCount;
document.getElementById("hostPinInput").value = state.hostPin;
document.getElementById("waiterHostingEnabled").value = String(state.waiterHostingEnabled);

applyLanguageDirection();
updateCloudIndicator();
setupDraggableAndResizableWindows();
applyRoleModeUI();
renderTablesBar();
renderCategoriesBar();
renderItems();
renderCart();
renderReports();
renderHospitalities();
renderCategoriesPage();
renderExpenses();
renderDiagnostics();
bindEvents();
function initCloudDatabase() {
  try {
    if (
      typeof firebase !== "undefined" &&
      FIREBASE_CONFIG.apiKey &&
      FIREBASE_CONFIG.databaseURL
    ) {
      if (!firebase.apps.length) {
        firebase.initializeApp(FIREBASE_CONFIG);
      }
      dbRef = firebase.database().ref(CLOUD_DOC_PATH);

      const dot = document.getElementById("cloudDot");
      const text = document.getElementById("cloudText");
      if (dot && text) {
        dot.classList.add("online");
        text.textContent = state.lang === "en" ? "Cloud DB Connected" : "متصل بالسحابة (Firebase)";
      }

      dbRef.on("value", (snapshot) => {
        const cloudData = snapshot.val();
        if (!cloudData || !cloudData.state) return;

        isApplyingCloudState = true;
        state = {
          ...state,
          ...cloudData.state,
          categories: normalizeCategories(cloudData.state.categories || state.categories),
          items: Array.isArray(cloudData.state.items) ? cloudData.state.items : state.items,
          tables: cloudData.state.tables || state.tables,
          sales: Array.isArray(cloudData.state.sales) ? cloudData.state.sales : state.sales,
          expenses: Array.isArray(cloudData.state.expenses) ? cloudData.state.expenses : state.expenses,
          hospitalities: Array.isArray(cloudData.state.hospitalities) ? cloudData.state.hospitalities : state.hospitalities
        };
        ensureTablesIntegrity();
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

        if (cloudData.waiterSentTable && roleMode === "cashier") {
          activeTable = String(cloudData.waiterSentTable);
        }

        renderTablesBar();
        renderCategoriesBar();
        renderItems();
        renderCart();
        renderReports();
        renderExpenses();
        renderHospitalities();
        isApplyingCloudState = false;
      });
    }
  } catch (err) {
    console.warn("Cloud init skipped, using local mode:", err);
  }
}

const _origBroadcastSync = typeof broadcastSync === "function" ? broadcastSync : function () {};
broadcastSync = function (payload = {}) {
  _origBroadcastSync(payload);
  if (isApplyingCloudState || !dbRef || !navigator.onLine) return;
  dbRef.set({
    state,
    waiterSentTable: payload.waiterSentTable || null,
    updatedAt: Date.now()
  }).catch(() => {});
};

initCloudDatabase();
