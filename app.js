const STORAGE_KEY = "najmat_dimashq_montazah_pos_v1";
const BACKUP_EMAIL = "bakur.hsh@gmail.com";

const DEFAULT_CATEGORIES = [
  "المقبلات",
  "السندويشات",
  "الوجبات الخفيفة",
  "المشاوي",
  "المشروبات",
  "وجبات السبت",
  "وجبات الأحد",
  "وجبات الاثنين",
  "وجبات الثلاثاء",
  "وجبات الأربعاء",
  "وجبات الخميس",
  "وجبات الجمعة"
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

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        categories: Array.isArray(parsed.categories) && parsed.categories.length ? parsed.categories : [...DEFAULT_CATEGORIES],
        items: Array.isArray(parsed.items) ? parsed.items : [...DEFAULT_ITEMS],
        sales: Array.isArray(parsed.sales) ? parsed.sales : [],
        hospitalities: Array.isArray(parsed.hospitalities) ? parsed.hospitalities : [],
        expenses: Array.isArray(parsed.expenses) ? parsed.expenses : []
      };
    }
  } catch (e) {}
  return {
    categories: [...DEFAULT_CATEGORIES],
    items: [...DEFAULT_ITEMS],
    sales: [],
    hospitalities: [],
    expenses: []
  };
}

let state = loadState();
let activeCategory = state.categories[0] || "المقبلات";
let cart = [];
let paidCash = 0;
let lastReceipt = null;
let editingItemId = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function updateCloudIndicator() {
  const dot = document.getElementById("cloudDot");
  const text = document.getElementById("cloudText");
  const online = navigator.onLine;
  if (online) {
    dot.classList.add("online");
    text.textContent = "سحابي متصل";
  } else {
    dot.classList.remove("online");
    text.textContent = "وضع محلي (بدون نت)";
  }
}

window.addEventListener("online", updateCloudIndicator);
window.addEventListener("offline", updateCloudIndicator);

function renderTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const sections = document.querySelectorAll(".page-section");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      sections.forEach((s) => s.classList.remove("active"));
      btn.classList.add("active");
      const targetId = btn.getAttribute("data-tab");
      const targetSec = document.getElementById(targetId);
      if (targetSec) targetSec.classList.add("active");
      if (targetId === "chartTab") renderChart();
      if (targetId === "reportsTab") renderReports();
      if (targetId === "managerTab") renderHospitalities();
      if (targetId === "categoriesTab") renderCategoriesPage();
      if (targetId === "expensesTab") renderExpenses();
    });
  });
}

function renderCategoriesBar() {
  const bar = document.getElementById("catsBar");
  bar.innerHTML = "";
  if (!state.categories.includes(activeCategory)) {
    activeCategory = state.categories[0] || "";
  }
  state.categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cat-btn" + (cat === activeCategory ? " active" : "");
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      renderCategoriesBar();
      renderItems();
    });
    bar.appendChild(btn);
  });
}

function openEditModal(item) {
  editingItemId = item.id;
  document.getElementById("editAr").value = item.ar;
  document.getElementById("editEn").value = item.en;
  document.getElementById("editPrice").value = item.price;
  document.getElementById("editModal").classList.add("show");
}

function closeEditModal() {
  editingItemId = null;
  document.getElementById("editModal").classList.remove("show");
}

function renderItems() {
  const grid = document.getElementById("itemsGrid");
  grid.innerHTML = "";
  const filtered = state.items.filter((it) => it.cat === activeCategory);
  if (!filtered.length) {
    grid.innerHTML = "<div style='color:#94a3b8;'>لا توجد أصناف في هذه الخانة بعد. أضف صنفاً من الأعلى.</div>";
    return;
  }
  filtered.forEach((item, idx) => {
    const card = document.createElement("div");
    card.className = "item-card";

    const arEl = document.createElement("div");
    arEl.className = "item-ar";
    arEl.textContent = item.ar;

    const enEl = document.createElement("div");
    enEl.className = "item-en";
    enEl.textContent = item.en;

    const priceEl = document.createElement("div");
    priceEl.className = "item-price" + (idx % 2 === 1 ? " alt-green" : "");
    priceEl.textContent = `${Number(item.price).toFixed(2)} ر.ق`;

    card.appendChild(arEl);
    card.appendChild(enEl);
    card.appendChild(priceEl);

    let pressTimer = null;
    let longPressed = false;

    const startPress = () => {
      longPressed = false;
      pressTimer = setTimeout(() => {
        longPressed = true;
        openEditModal(item);
      }, 550);
    };

    const cancelPress = () => {
      if (pressTimer) clearTimeout(pressTimer);
    };

    card.addEventListener("pointerdown", startPress);
    card.addEventListener("pointerup", cancelPress);
    card.addEventListener("pointerleave", cancelPress);
    card.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      openEditModal(item);
    });

    card.addEventListener("click", () => {
      if (longPressed) return;
      addToCart(item);
    });

    grid.appendChild(card);
  });
}

function addToCart(item) {
  const existing = cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: item.id, ar: item.ar, en: item.en, price: Number(item.price), qty: 1 });
  }
  renderCart();
}

function getCartTotal() {
  return cart.reduce((sum, row) => sum + row.price * row.qty, 0);
}

function renderCart() {
  const box = document.getElementById("invoiceLines");
  const totalEl = document.getElementById("invoiceTotal");
  const paidEl = document.getElementById("paidAmount");
  const changeEl = document.getElementById("changeAmount");

  const total = getCartTotal();
  totalEl.textContent = `${total.toFixed(2)} ر.ق`;
  paidEl.textContent = paidCash.toFixed(2);
  const diff = Math.max(0, paidCash - total);
  changeEl.textContent = diff.toFixed(2);

  if (!cart.length) {
    box.innerHTML = "الفاتورة فارغة";
    return;
  }

  box.innerHTML = "";
  cart.forEach((row) => {
    const line = document.createElement("div");
    line.className = "line-row";
    line.innerHTML = `<span>${row.ar} (${row.qty})</span><span>${(row.price * row.qty).toFixed(2)} ر.ق</span>`;

    const minusBtn = document.createElement("button");
    minusBtn.type = "button";
    minusBtn.className = "btn btn-red";
    minusBtn.textContent = "-";
    minusBtn.addEventListener("click", () => {
      row.qty -= 1;
      if (row.qty <= 0) {
        cart = cart.filter((x) => x.id !== row.id);
      }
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
    `فاتورة رقم: #${sale.id}`,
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
  if (!cart.length) {
    alert("أضف أصنافاً إلى الفاتورة أولاً.");
    return;
  }
  const total = getCartTotal();
  const paid = method === "بطاقة" ? total : (paidCash >= total ? paidCash : total);
  const change = method === "بطاقة" ? 0 : Math.max(0, paid - total);

  const sale = {
    id: Date.now().toString().slice(-6),
    method,
    items: cart.map((c) => ({ ...c })),
    total,
    paid,
    change,
    time: new Date().toLocaleString("ar-QA")
  };

  state.sales.unshift(sale);
  lastReceipt = sale;
  saveState();

  cart = [];
  paidCash = 0;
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
    tr.innerHTML = `<td>#${sale.id}</td><td>${sale.method}</td><td>${sale.total.toFixed(2)}</td><td>${sale.paid.toFixed(2)}</td><td>${sale.change.toFixed(2)}</td><td>${sale.time}</td>`;
    const tdBtn = document.createElement("td");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-blue";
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
    ctx.fillText(`#${sale.id.slice(-3)}`, x + 10, 248);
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
    li.style.padding = "6px 0";
    li.textContent = cat;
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

function bindEvents() {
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
    const catName = document.getElementById("newCatName").value.trim();
    if (!catName) return;
    if (!state.categories.includes(catName)) {
      state.categories.push(catName);
      saveState();
      renderCategoriesBar();
      renderCategoriesPage();
    }
    document.getElementById("newCatName").value = "";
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

  document.getElementById("printA4Btn").addEventListener("click", () => {
    window.print();
  });

  document.getElementById("backupBtn").addEventListener("click", () => {
    saveState();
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

  document.getElementById("cancelEditBtn").addEventListener("click", closeEditModal);
  document.getElementById("saveEditBtn").addEventListener("click", () => {
    if (editingItemId === null) return;
    const target = state.items.find((x) => x.id === editingItemId);
    if (target) {
      const ar = document.getElementById("editAr").value.trim();
      const en = document.getElementById("editEn").value.trim();
      const price = parseFloat(document.getElementById("editPrice").value);
      if (ar) target.ar = ar;
      if (en) target.en = en;
      if (!isNaN(price) && price >= 0) target.price = price;
      saveState();
      renderItems();
    }
    closeEditModal();
  });
}

updateCloudIndicator();
renderTabs();
renderCategoriesBar();
renderItems();
renderCart();
renderReports();
renderHospitalities();
renderCategoriesPage();
renderExpenses();
bindEvents();
