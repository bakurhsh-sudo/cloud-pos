// =====================================================================
// نظام كاشير مطعم نجمة دمشق السحابي (AR / EN) + جسر RAWBT الحراري
// =====================================================================

const POS_STORAGE_KEY = "najmat_dimashq_cloud_pos_v2";

const RECEIPT_INFO = {
  star: "★",
  brandAr: "مطعم نجمة دمشق",
  brandEn: "NAJMAT DIMASHQ RESTAURANT",
  branchAr: "فرع المنتزه",
  branchEn: "Al Muntazah Branch",
  phones: "هاتف 44255336-44355227",
  currencyAr: "ر.ق",
  currencyEn: "QAR",
  welcomeAr: "أهلاً وسهلاً .. تشرفتا بزيارتكم",
  welcomeEn: "Welcome .. Honored by Your Visit"
};

const DEFAULT_CATEGORIES = [
  { id: "appetizers", ar: "المقبلات", en: "Appetizers" },
  { id: "sandwiches", ar: "السندويشات", en: "Sandwiches" },
  { id: "snacks", ar: "الوجبات الخفيفه", en: "Snacks" },
  { id: "shawarma", ar: "الشاورما", en: "Shawarma" },
  { id: "grills", ar: "المشاوي", en: "Grills" },
  { id: "extras", ar: "الاضافات", en: "Extras" },
  { id: "sat", ar: "وجبات السبت", en: "Saturday Meals" },
  { id: "sun", ar: "وجبات الاحد", en: "Sunday Meals" },
  { id: "mon", ar: "وجبات الاثنين", en: "Monday Meals" },
  { id: "tue", ar: "وجبات الثلاثاء", en: "Tuesday Meals" },
  { id: "wed", ar: "وجبات الاربعاء", en: "Wednesday Meals" },
  { id: "thu", ar: "وجبات الخميس", en: "Thursday Meals" },
  { id: "fri", ar: "وجبات الجمعه", en: "Friday Meals" }
];

const DEFAULT_ITEMS = [
  { id: "m1", catId: "appetizers", ar: "حمص", en: "Hummus", price: 14 },
  { id: "m2", catId: "appetizers", ar: "متبل", en: "Mutabbal", price: 15 },
  { id: "m3", catId: "appetizers", ar: "فول", en: "Foul", price: 13 },
  { id: "sh1", catId: "shawarma", ar: "شاورما دجاج", en: "Chicken Shawarma", price: 18 },
  { id: "sh2", catId: "shawarma", ar: "شاورما لحم", en: "Beef Shawarma", price: 22 },
  { id: "gr1", catId: "grills", ar: "مشاوي مشكل", en: "Mixed Grill", price: 55 },
  { id: "sn1", catId: "snacks", ar: "فلافل", en: "Falafel", price: 12 },
  { id: "sa1", catId: "sandwiches", ar: "سندويش كبدة", en: "Liver Sandwich", price: 16 },
  { id: "ex1", catId: "extras", ar: "ثوم / مخلل", en: "Garlic / Pickles", price: 5 }
];

const UI_TEXT = {
  ar: {
    cloudConnected: "الاتصال السحابي: متصل",
    brandTitle: "مطعم نجمة دمشق",
    langBtn: "English",
    cashierTab: "الكاشير",
    reportsTab: "التقارير اليومية",
    expensesTab: "المصاريف التشغيلية",
    managerWaiterTab: "المدير واستضافة الويتري",
    tablesTab: "الطاولات",
    chartTab: "الرسم البياني",
    addCategory: "+ إضافة قسم",
    addItem: "+ إضافة صنف",
    catNameAr: "اسم القسم (عربي)",
    catNameEn: "اسم القسم (إنجليزي)",
    itemNameAr: "اسم الصنف (عربي)",
    itemNameEn: "اسم الصنف (إنجليزي)",
    itemPrice: "السعر (ر.ق)",
    save: "حفظ",
    cancel: "إلغاء",
    editItemTitle: "تعديل الصنف والسعر (ضغط مستمر)",
    cartTitle: "فاتورة الكاشير",
    emptyCart: "لا توجد أصناف في الفاتورة",
    total: "الإجمالي",
    itemsCount: "الأصناف",
    qtyCount: "الكميات",
    cashBtn: "دفع كاش",
    cardBtn: "دفع بطاقة",
    clearCart: "تفريغ",
    tendered: "المبلغ المستلم",
    change: "الباقي للزبون",
    companyName: "اسم الشركة",
    invoiceNo: "رقم الفاتورة",
    amount: "المبلغ (ر.ق)",
    addExpense: "تسجيل مصروف",
    expensesList: "سجل المصاريف اليومية",
    managerMode: "المدير / الإدارة",
    waiterHostMode: "استضافة الويتري",
    recordSpecialOrder: "اعتماد طلب (إدارة / استضافة)",
    addTable: "+ إضافة طاولة",
    tableName: "اسم أو رقم الطاولة",
    salesChartTitle: "الرسم البياني التوضيحي للمبيعات",
    totalSales: "إجمالي المبيعات",
    cashSales: "مبيعات الكاش",
    cardSales: "مبيعات البطاقة",
    totalExpenses: "إجمالي المصاريف",
    netCash: "صافي الكاش المتبقي",
    longPressHint: "اضغط مطولاً على أي صنف لتعديل الاسم أو السعر",
    paidSuccess: "تم إتمام الطلب وإرساله إلى Rawbt"
  },
  en: {
    cloudConnected: "Cloud Status: Connected",
    brandTitle: "Najmat Dimashq",
    langBtn: "العربية",
    cashierTab: "Cashier",
    reportsTab: "Daily Reports",
    expensesTab: "Operating Expenses",
    managerWaiterTab: "Manager & Waiter Host",
    tablesTab: "Tables",
    chartTab: "Sales Chart",
    addCategory: "+ Add Category",
    addItem: "+ Add Item",
    catNameAr: "Category Name (AR)",
    catNameEn: "Category Name (EN)",
    itemNameAr: "Item Name (AR)",
    itemNameEn: "Item Name (EN)",
    itemPrice: "Price (QAR)",
    save: "Save",
    cancel: "Cancel",
    editItemTitle: "Edit Item & Price (Long Press)",
    cartTitle: "Cashier Ticket",
    emptyCart: "No items in ticket",
    total: "Total",
    itemsCount: "Items",
    qtyCount: "Qty",
    cashBtn: "Pay Cash",
    cardBtn: "Pay Card",
    clearCart: "Clear",
    tendered: "Cash Tendered",
    change: "Change Due",
    companyName: "Company Name",
    invoiceNo: "Invoice No.",
    amount: "Amount (QAR)",
    addExpense: "Record Expense",
    expensesList: "Daily Expenses Log",
    managerMode: "Manager / Admin",
    waiterHostMode: "Waiter Hosting",
    recordSpecialOrder: "Submit (Manager / Host)",
    addTable: "+ Add Table",
    tableName: "Table Name / No.",
    salesChartTitle: "Sales Visual Chart",
    totalSales: "Total Sales",
    cashSales: "Cash Sales",
    cardSales: "Card Sales",
    totalExpenses: "Total Expenses",
    netCash: "Net Cash",
    longPressHint: "Long-press any item to edit name or price",
    paidSuccess: "Order completed & sent to Rawbt"
  }
};

function loadState() {
  try {
    const raw = localStorage.getItem(POS_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        lang: parsed.lang === "en" ? "en" : "ar",
        activeSection: parsed.activeSection || "cashier",
        selectedCategoryId: parsed.selectedCategoryId || DEFAULT_CATEGORIES[0].id,
        selectedTable: parsed.selectedTable || "T-01",
        specialType: parsed.specialType || "manager",
        tenderedAmount: Number(parsed.tenderedAmount) || 0,
        categories: Array.isArray(parsed.categories) && parsed.categories.length ? parsed.categories : DEFAULT_CATEGORIES,
        items: Array.isArray(parsed.items) && parsed.items.length ? parsed.items : DEFAULT_ITEMS,
        cart: Array.isArray(parsed.cart) ? parsed.cart : [],
        tables: Array.isArray(parsed.tables) && parsed.tables.length ? parsed.tables : ["T-01", "T-02", "T-03", "T-04", "T-05", "T-06"],
        sales: Array.isArray(parsed.sales) ? parsed.sales : [],
        expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
        specialLogs: Array.isArray(parsed.specialLogs) ? parsed.specialLogs : []
      };
    }
  } catch (e) {}

  return {
    lang: "ar",
    activeSection: "cashier",
    selectedCategoryId: DEFAULT_CATEGORIES[0].id,
    selectedTable: "T-01",
    specialType: "manager",
    tenderedAmount: 0,
    categories: [...DEFAULT_CATEGORIES],
    items: [...DEFAULT_ITEMS],
    cart: [],
    tables: ["T-01", "T-02", "T-03", "T-04", "T-05", "T-06"],
    sales: [],
    expenses: [],
    specialLogs: []
  };
}

let posState = loadState();
let modalState = null;

function saveState() {
  try {
    localStorage.setItem(POS_STORAGE_KEY, JSON.stringify(posState));
  } catch (e) {}
}

function t(key) {
  return UI_TEXT[posState.lang]?.[key] || UI_TEXT.ar[key] || key;
}

function catLabel(cat) {
  return posState.lang === "en" ? (cat.en || cat.ar) : (cat.ar || cat.en);
}

function itemLabel(item) {
  return posState.lang === "en" ? (item.en || item.ar) : (item.ar || item.en);
}

function getCartTotal() {
  return posState.cart.reduce((sum, row) => sum + (Number(row.price) || 0) * (Number(row.qty) || 1), 0);
}

function getCartQtyTotal() {
  return posState.cart.reduce((sum, row) => sum + (Number(row.qty) || 1), 0);
}

// =====================================================================
// جسر RAWBT الحراري وفاتورة الكاشير الاحترافية
// =====================================================================

function formatReceiptDateTime(dateInput) {
  const d = dateInput ? new Date(dateInput) : new Date();
  const valid = !Number.isNaN(d.getTime()) ? d : new Date();
  const datePart = valid.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
  const timePart = valid.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
  return `${datePart} | ${timePart}`;
}

function buildNajmatReceiptText(sale) {
  const items = Array.isArray(sale?.items) && sale.items.length ? sale.items : posState.cart;
  const total = typeof sale?.total === "number" ? sale.total : getCartTotal();
  const qtySum = items.reduce((sum, r) => sum + (Number(r.qty) || 1), 0);
  const orderNo = sale?.id || "POS";
  const methodText =
    sale?.method === "card"
      ? "بطاقة / CARD"
      : sale?.method === "manager"
      ? "المدير / MANAGER"
      : sale?.method === "waiter"
      ? "استضافة الويتري / WAITER HOST"
      : "نقداً / CASH";

  const lines = [
    "          " + RECEIPT_INFO.star,
    "    " + RECEIPT_INFO.brandAr,
    RECEIPT_INFO.brandEn,
    "      " + RECEIPT_INFO.branchAr,
    "  " + RECEIPT_INFO.phones,
    "================================",
    `رقم الطلب: ${orderNo}`,
    `التاريخ: ${formatReceiptDateTime(sale?.createdAt)}`,
    `النوع / الدفع: ${methodText}`,
    ...(sale?.table ? [`الطاولة / Table: ${sale.table}`] : []),
    "--------------------------------",
    "العدد | الصنف          | المجموع",
    "--------------------------------"
  ];

  items.forEach((row) => {
    const qty = Number(row.qty) || 1;
    const price = Number(row.price) || 0;
    const lineTotal = (qty * price).toFixed(2);
    const arName = row.ar || row.en || "صنف";
    const enName = row.en || "";

    lines.push(`${qty}x  ${arName}  —  ${lineTotal} ${RECEIPT_INFO.currencyAr}`);
    if (enName && enName !== arName) {
      lines.push(`    ${enName} (${price.toFixed(2)} ${RECEIPT_INFO.currencyEn})`);
    }
  });

  lines.push(
    "--------------------------------",
    `عدد الأصناف: ${items.length} | إجمالي الكميات: ${qtySum}`,
    "================================",
    `الإجمالي / TOTAL: ${total.toFixed(2)} ${RECEIPT_INFO.currencyAr} (${RECEIPT_INFO.currencyEn})`
  );

  if (sale?.method === "cash" && Number(sale?.tendered) > 0) {
    const change = Math.max(0, Number(sale.tendered) - total);
    lines.push(`المستلم / Cash: ${Number(sale.tendered).toFixed(2)} ${RECEIPT_INFO.currencyAr}`);
    lines.push(`الباقي / Change: ${change.toFixed(2)} ${RECEIPT_INFO.currencyAr}`);
  }

  lines.push(
    "================================",
    "  " + RECEIPT_INFO.welcomeAr,
    "  " + RECEIPT_INFO.welcomeEn,
    "\n\n\n"
  );

  return lines.join("\n");
}

function sendReceiptToRawbt(sale) {
  const text = buildNajmatReceiptText(sale);
  const encoded = encodeURIComponent(text);
  const intentUrl = `intent:${encoded}#Intent;scheme=rawbt;package=ru.a402d.rawbtprinter;end;`;
  window.location.href = intentUrl;
}

// =====================================================================
// العمليات الوظيفية للكاشير والإدارة
// =====================================================================

function addItemToCart(itemId) {
  const found = posState.items.find((i) => i.id === itemId);
  if (!found) return;
  const existing = posState.cart.find((c) => c.id === found.id);
  if (existing) {
    existing.qty += 1;
  } else {
    posState.cart.push({
      id: found.id,
      ar: found.ar,
      en: found.en,
      price: Number(found.price) || 0,
      qty: 1
    });
  }
  saveState();
  renderApp();
}

function updateCartQty(index, delta) {
  const row = posState.cart[index];
  if (!row) return;
  row.qty += delta;
  if (row.qty <= 0) {
    posState.cart.splice(index, 1);
  }
  saveState();
  renderApp();
}

function clearCart() {
  posState.cart = [];
  posState.tenderedAmount = 0;
  saveState();
  renderApp();
}

function addDenomination(denom) {
  posState.tenderedAmount = (Number(posState.tenderedAmount) || 0) + Number(denom);
  saveState();
  renderApp();
}

function completePayment(method) {
  if (!posState.cart.length) return;
  const total = getCartTotal();
  const tendered = method === "cash" ? (Number(posState.tenderedAmount) > 0 ? Number(posState.tenderedAmount) : total) : total;
  const saleRecord = {
    id: "ND-" + String(Date.now()).slice(-6),
    method,
    table: posState.selectedTable,
    items: posState.cart.map((x) => ({ ...x })),
    total,
    tendered,
    createdAt: new Date().toISOString()
  };

  posState.sales.unshift(saleRecord);
  posState.cart = [];
  posState.tenderedAmount = 0;
  saveState();
  renderApp();
  sendReceiptToRawbt(saleRecord);
}

function submitSpecialOrder() {
  if (!posState.cart.length) return;
  const total = getCartTotal();
  const record = {
    id: (posState.specialType === "manager" ? "MGR-" : "WTR-") + String(Date.now()).slice(-5),
    type: posState.specialType,
    table: posState.selectedTable,
    items: posState.cart.map((x) => ({ ...x })),
    total,
    createdAt: new Date().toISOString()
  };

  posState.specialLogs.unshift(record);
  const receiptSale = {
    ...record,
    method: posState.specialType
  };
  posState.cart = [];
  posState.tenderedAmount = 0;
  saveState();
  renderApp();
  sendReceiptToRawbt(receiptSale);
}

function addExpenseEntry(company, invoiceNo, amount) {
  const numAmount = parseFloat(amount);
  if (!company.trim() || Number.isNaN(numAmount) || numAmount <= 0) return;
  posState.expenses.unshift({
    id: "EXP-" + String(Date.now()).slice(-5),
    company: company.trim(),
    invoiceNo: invoiceNo.trim() || "-",
    amount: numAmount,
    createdAt: new Date().toISOString()
  });
  saveState();
  renderApp();
}

function addCategoryEntry(ar, en) {
  const cleanAr = ar.trim();
  const cleanEn = en.trim() || cleanAr;
  if (!cleanAr) return;
  const newCat = {
    id: "cat_" + Date.now(),
    ar: cleanAr,
    en: cleanEn
  };
  posState.categories.push(newCat);
  posState.selectedCategoryId = newCat.id;
  saveState();
  renderApp();
}

function addItemEntry(catId, ar, en, price) {
  const cleanAr = ar.trim();
  const cleanEn = en.trim() || cleanAr;
  const numPrice = parseFloat(price);
  if (!cleanAr || Number.isNaN(numPrice) || numPrice < 0) return;
  posState.items.push({
    id: "itm_" + Date.now(),
    catId: catId || posState.selectedCategoryId,
    ar: cleanAr,
    en: cleanEn,
    price: numPrice
  });
  saveState();
  renderApp();
}

function updateItemEntry(itemId, ar, en, price) {
  const target = posState.items.find((i) => i.id === itemId);
  if (!target) return;
  const numPrice = parseFloat(price);
  target.ar = ar.trim() || target.ar;
  target.en = en.trim() || target.en;
  if (!Number.isNaN(numPrice) && numPrice >= 0) {
    target.price = numPrice;
  }
  saveState();
  renderApp();
}

function addTableEntry(name) {
  const clean = name.trim();
  if (!clean || posState.tables.includes(clean)) return;
  posState.tables.push(clean);
  posState.selectedTable = clean;
  saveState();
  renderApp();
}

// =====================================================================
// الواجهة التفاعلية وتصميم الشاشة
// =====================================================================

function injectPosStyles() {
  if (document.getElementById("najmat-pos-styles")) return;
  const style = document.createElement("style");
  style.id = "najmat-pos-styles";
  style.textContent = `
    * { box-sizing: border-box; font-family: system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif; }
    body { margin: 0; background: #f3f4f6; color: #111827; }
    .nd-shell { min-height: 100vh; display: flex; flex-direction: column; }
    .nd-topbar {
      background: #111827; color: #fff; padding: 10px 16px;
      display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
      position: sticky; top: 0; z-index: 30; box-shadow: 0 2px 8px rgba(0,0,0,0.15);
    }
    .nd-cloud-badge {
      background: #065f46; color: #d1fae5; padding: 5px 10px; border-radius: 999px;
      font-size: 12px; font-weight: 700; display: inline-flex; align-items: center; gap: 6px;
    }
    .nd-brand { font-size: 18px; font-weight: 800; color: #fbbf24; }
    .nd-lang-btn {
      background: #2563eb; color: #fff; border: none; border-radius: 8px;
      padding: 7px 14px; font-weight: 700; cursor: pointer; font-size: 13px;
    }
    .nd-lang-btn:hover { background: #1d4ed8; }
    .nd-nav {
      background: #fff; border-bottom: 1px solid #e5e7eb; padding: 8px 14px;
      display: flex; flex-wrap: wrap; gap: 8px;
    }
    .nd-nav-btn {
      border: 1px solid #d1d5db; background: #f9fafb; color: #1f2937;
      padding: 8px 14px; border-radius: 8px; font-weight: 700; cursor: pointer; font-size: 13px;
    }
    .nd-nav-btn.active { background: #b45309; color: #fff; border-color: #b45309; }
    .nd-main { flex: 1; padding: 14px; max-width: 1440px; width: 100%; margin: 0 auto; }
    .nd-cashier-grid {
      display: grid; grid-template-columns: minmax(310px, 410px) 1fr; gap: 14px; align-items: start;
    }
    @media (max-width: 900px) {
      .nd-cashier-grid { grid-template-columns: 1fr; }
    }
    .nd-left-panel {
      background: #fff; border-radius: 12px; border: 1px solid #e5e7eb;
      display: flex; flex-direction: column; min-height: 540px; overflow: hidden;
      box-shadow: 0 2px 6px rgba(0,0,0,0.04);
    }
    .nd-panel-head {
      padding: 12px 14px; background: #fef3c7; border-bottom: 1px solid #fde68a;
      display: flex; justify-content: space-between; align-items: center; font-weight: 800;
    }
    .nd-cart-items { flex: 1; padding: 10px 14px; max-height: 290px; overflow-y: auto; }
    .nd-cart-row {
      display: flex; justify-content: space-between; align-items: center;
      padding: 8px 0; border-bottom: 1px dashed #e5e7eb; gap: 8px;
    }
    .nd-qty-controls { display: flex; align-items: center; gap: 6px; }
    .nd-mini-btn {
      width: 26px; height: 26px; border-radius: 6px; border: 1px solid #d1d5db;
      background: #fff; font-weight: 800; cursor: pointer;
    }
    .nd-payment-box {
      padding: 12px 14px; background: #f9fafb; border-top: 2px solid #e5e7eb;
    }
    .nd-total-line {
      display: flex; justify-content: space-between; font-size: 18px; font-weight: 800;
      margin-bottom: 10px; color: #111827;
    }
    .nd-denom-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 10px; }
    .nd-denom-btn {
      background: #ecfdf5; border: 1px solid #10b981; color: #065f46;
      padding: 7px 4px; border-radius: 8px; font-weight: 800; cursor: pointer; font-size: 13px;
    }
    .nd-pay-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .nd-cash-btn {
      background: #15803d; color: #fff; border: none; border-radius: 10px;
      padding: 12px; font-size: 15px; font-weight: 800; cursor: pointer;
    }
    .nd-card-btn {
      background: #1d4ed8; color: #fff; border: none; border-radius: 10px;
      padding: 12px; font-size: 15px; font-weight: 800; cursor: pointer;
    }
    .nd-right-panel {
      background: #fff; border-radius: 12px; border: 1px solid #e5e7eb; padding: 14px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.04);
    }
    .nd-toolbar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 12px; }
    .nd-cats { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
    .nd-cat-btn {
      padding: 8px 12px; border-radius: 9px; border: 1px solid #d1d5db;
      background: #f3f4f6; color: #111827; font-weight: 700; cursor: pointer; font-size: 13px;
    }
    .nd-cat-btn.active { background: #111827; color: #fbbf24; border-color: #111827; }
    .nd-items-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
    .nd-item-card {
      background: #fffbeb; border: 1px solid #fcd34d; border-radius: 10px;
      padding: 12px; cursor: pointer; text-align: center; user-select: none;
      transition: transform 0.08s ease;
    }
    .nd-item-card:active { transform: scale(0.98); }
    .nd-item-name { font-weight: 800; font-size: 15px; margin-bottom: 6px; color: #1f2937; }
    .nd-item-price { font-weight: 800; font-size: 14px; color: #b45309; }
    .nd-card-box {
      background: #fff; border-radius: 12px; border: 1px solid #e5e7eb; padding: 16px;
      box-shadow: 0 2px 6px rgba(0,0,0,0.04); margin-bottom: 14px;
    }
    .nd-stats-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 10px; margin-bottom: 14px; }
    .nd-stat {
      background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 10px; padding: 12px;
    }
    .nd-stat-label { font-size: 12px; color: #4b5563; font-weight: 700; }
    .nd-stat-val { font-size: 18px; font-weight: 800; color: #111827; margin-top: 4px; }
    .nd-form-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 10px; margin-bottom: 12px; }
    .nd-input {
      width: 100%; padding: 9px 11px; border: 1px solid #d1d5db; border-radius: 8px; font-size: 14px;
    }
    .nd-primary-btn {
      background: #b45309; color: #fff; border: none; border-radius: 8px;
      padding: 9px 14px; font-weight: 700; cursor: pointer; font-size: 13px;
    }
    .nd-table { width: 100%; border-collapse: collapse; font-size: 13px; }
    .nd-table th, .nd-table td { border-bottom: 1px solid #e5e7eb; padding: 8px; text-align: start; }
    .nd-modal-backdrop {
      position: fixed; inset: 0; background: rgba(0,0,0,0.55); display: flex;
      align-items: center; justify-content: center; z-index: 60; padding: 14px;
    }
    .nd-modal {
      background: #fff; border-radius: 12px; padding: 18px; width: 100%; max-width: 420px;
      box-shadow: 0 10px 25px rgba(0,0,0,0.25);
    }
  `;
  document.head.appendChild(style);
}

function attachLongPress(el, onLongPress) {
  let timer = null;
  let triggered = false;

  const start = () => {
    triggered = false;
    timer = setTimeout(() => {
      triggered = true;
      onLongPress();
    }, 550);
  };

  const clear = () => {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  };

  el.addEventListener("mousedown", start);
  el.addEventListener("touchstart", start, { passive: true });
  el.addEventListener("mouseup", clear);
  el.addEventListener("mouseleave", clear);
  el.addEventListener("touchend", clear);
  el.addEventListener("touchcancel", clear);
  el.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    onLongPress();
  });

  el.dataset.wasLongPressed = () => triggered;
}

function renderCashierSection(container) {
  const grid = document.createElement("div");
  grid.className = "nd-cashier-grid";

  // يسار الشاشة: الكاشير (الأصناف والسعر من فوق + الدفع والفئات من تحت)
  const left = document.createElement("div");
  left.className = "nd-left-panel";

  const head = document.createElement("div");
  head.className = "nd-panel-head";
  head.innerHTML = `<span>${t("cartTitle")} (${posState.selectedTable})</span><span>${t("itemsCount")}: ${posState.cart.length} | ${t("qtyCount")}: ${getCartQtyTotal()}</span>`;
  left.appendChild(head);

  const cartBox = document.createElement("div");
  cartBox.className = "nd-cart-items";

  if (!posState.cart.length) {
    cartBox.innerHTML = `<div style="padding:28px 10px;text-align:center;color:#6b7280;font-weight:700;">${t("emptyCart")}</div>`;
  } else {
    posState.cart.forEach((row, idx) => {
      const lineTotal = ((Number(row.price) || 0) * (Number(row.qty) || 1)).toFixed(2);
      const div = document.createElement("div");
      div.className = "nd-cart-row";

      const info = document.createElement("div");
      info.innerHTML = `<div style="font-weight:800;">${posState.lang === "en" ? (row.en || row.ar) : (row.ar || row.en)}</div><div style="font-size:12px;color:#4b5563;">${Number(row.price).toFixed(2)} × ${row.qty} = <b>${lineTotal}</b></div>`;

      const ctrls = document.createElement("div");
      ctrls.className = "nd-qty-controls";

      const minusBtn = document.createElement("button");
      minusBtn.className = "nd-mini-btn";
      minusBtn.textContent = "-";
      minusBtn.onclick = () => updateCartQty(idx, -1);

      const qtySpan = document.createElement("span");
      qtySpan.style.fontWeight = "800";
      qtySpan.textContent = String(row.qty);

      const plusBtn = document.createElement("button");
      plusBtn.className = "nd-mini-btn";
      plusBtn.textContent = "+";
      plusBtn.onclick = () => updateCartQty(idx, 1);

      ctrls.append(minusBtn, qtySpan, plusBtn);
      div.append(info, ctrls);
      cartBox.appendChild(div);
    });
  }
  left.appendChild(cartBox);

  const payBox = document.createElement("div");
  payBox.className = "nd-payment-box";

  const totalVal = getCartTotal();
  const tenderedVal = Number(posState.tenderedAmount) || 0;
  const changeVal = Math.max(0, tenderedVal - totalVal);

  payBox.innerHTML = `
    <div class="nd-total-line">
      <span>${t("total")}</span>
      <span>${totalVal.toFixed(2)} ${posState.lang === "en" ? RECEIPT_INFO.currencyEn : RECEIPT_INFO.currencyAr}</span>
    </div>
    <div style="display:flex;justify-content:space-between;font-size:12px;color:#374151;margin-bottom:8px;font-weight:700;">
      <span>${t("tendered")}: ${tenderedVal.toFixed(2)}</span>
      <span>${t("change")}: ${changeVal.toFixed(2)}</span>
    </div>
  `;

  const denomRow = document.createElement("div");
  denomRow.className = "nd-denom-row";
  [50, 100, 200, 500].forEach((amt) => {
    const b = document.createElement("button");
    b.className = "nd-denom-btn";
    b.textContent = `+${amt}`;
    b.onclick = () => addDenomination(amt);
    denomRow.appendChild(b);
  });
  payBox.appendChild(denomRow);

  const actions = document.createElement("div");
  actions.className = "nd-pay-actions";

  const cashBtn = document.createElement("button");
  cashBtn.className = "nd-cash-btn";
  cashBtn.textContent = t("cashBtn");
  cashBtn.onclick = () => completePayment("cash");

  const cardBtn = document.createElement("button");
  cardBtn.className = "nd-card-btn";
  cardBtn.textContent = t("cardBtn");
  cardBtn.onclick = () => completePayment("card");

  actions.append(cashBtn, cardBtn);
  payBox.appendChild(actions);

  if (posState.cart.length || tenderedVal > 0) {
    const clrBtn = document.createElement("button");
    clrBtn.className = "nd-cat-btn";
    clrBtn.style.width = "100%";
    clrBtn.style.marginTop = "8px";
    clrBtn.textContent = t("clearCart");
    clrBtn.onclick = clearCart;
    payBox.appendChild(clrBtn);
  }

  left.appendChild(payBox);
  grid.appendChild(left);

  // يمين الشاشة: الأقسام والأصناف + إضافة قسم وصنف + تعديل بالضغط المستمر
  const right = document.createElement("div");
  right.className = "nd-right-panel";

  const toolbar = document.createElement("div");
  toolbar.className = "nd-toolbar";

  const hint = document.createElement("div");
  hint.style.fontSize = "12px";
  hint.style.color = "#6b7280";
  hint.style.fontWeight = "700";
  hint.textContent = t("longPressHint");

  const addBtns = document.createElement("div");
  addBtns.style.display = "flex";
  addBtns.style.gap = "8px";
  addBtns.style.flexWrap = "wrap";

  const addCatBtn = document.createElement("button");
  addCatBtn.className = "nd-primary-btn";
  addCatBtn.textContent = t("addCategory");
  addCatBtn.onclick = () => {
    modalState = { type: "addCategory" };
    renderApp();
  };

  const addItemBtn = document.createElement("button");
  addItemBtn.className = "nd-primary-btn";
  addItemBtn.style.background = "#111827";
  addItemBtn.textContent = t("addItem");
  addItemBtn.onclick = () => {
    modalState = { type: "addItem" };
    renderApp();
  };

  addBtns.append(addCatBtn, addItemBtn);
  toolbar.append(hint, addBtns);
  right.appendChild(toolbar);

  const catsWrap = document.createElement("div");
  catsWrap.className = "nd-cats";
  posState.categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = "nd-cat-btn" + (posState.selectedCategoryId === cat.id ? " active" : "");
    btn.textContent = catLabel(cat);
    btn.onclick = () => {
      posState.selectedCategoryId = cat.id;
      saveState();
      renderApp();
    };
    catsWrap.appendChild(btn);
  });
  right.appendChild(catsWrap);

  const itemsGrid = document.createElement("div");
  itemsGrid.className = "nd-items-grid";

  const visibleItems = posState.items.filter((i) => i.catId === posState.selectedCategoryId);
  visibleItems.forEach((item) => {
    const card = document.createElement("div");
    card.className = "nd-item-card";
    card.innerHTML = `
      <div class="nd-item-name">${itemLabel(item)}</div>
      <div class="nd-item-price">${Number(item.price).toFixed(2)} ${posState.lang === "en" ? RECEIPT_INFO.currencyEn : RECEIPT_INFO.currencyAr}</div>
    `;

    let longPressed = false;
    const triggerEdit = () => {
      longPressed = true;
      modalState = { type: "editItem", item };
      renderApp();
    };

    attachLongPress(card, triggerEdit);

    card.onclick = () => {
      if (longPressed) {
        longPressed = false;
        return;
      }
      addItemToCart(item.id);
    };

    itemsGrid.appendChild(card);
  });

  right.appendChild(itemsGrid);
  grid.appendChild(right);
  container.appendChild(grid);
}

function renderReportsSection(container) {
  const cashSum = posState.sales.filter((s) => s.method === "cash").reduce((a, b) => a + (Number(b.total) || 0), 0);
  const cardSum = posState.sales.filter((s) => s.method === "card").reduce((a, b) => a + (Number(b.total) || 0), 0);
  const totalSales = cashSum + cardSum;
  const expSum = posState.expenses.reduce((a, b) => a + (Number(b.amount) || 0), 0);
  const netCash = cashSum - expSum;

  const box = document.createElement("div");
  box.className = "nd-card-box";
  box.innerHTML = `
    <h3 style="margin-top:0;">${t("reportsTab")}</h3>
    <div class="nd-stats-grid">
      <div class="nd-stat"><div class="nd-stat-label">${t("totalSales")}</div><div class="nd-stat-val">${totalSales.toFixed(2)}</div></div>
      <div class="nd-stat"><div class="nd-stat-label">${t("cashSales")}</div><div class="nd-stat-val">${cashSum.toFixed(2)}</div></div>
      <div class="nd-stat"><div class="nd-stat-label">${t("cardSales")}</div><div class="nd-stat-val">${cardSum.toFixed(2)}</div></div>
      <div class="nd-stat"><div class="nd-stat-label">${t("totalExpenses")}</div><div class="nd-stat-val">${expSum.toFixed(2)}</div></div>
      <div class="nd-stat"><div class="nd-stat-label">${t("netCash")}</div><div class="nd-stat-val">${netCash.toFixed(2)}</div></div>
    </div>
  `;
  container.appendChild(box);
}

function renderExpensesSection(container) {
  const box = document.createElement("div");
  box.className = "nd-card-box";
  box.innerHTML = `<h3 style="margin-top:0;">${t("expensesTab")}</h3>`;

  const form = document.createElement("div");
  form.className = "nd-form-grid";

  const compInput = document.createElement("input");
  compInput.className = "nd-input";
  compInput.placeholder = t("companyName");

  const invInput = document.createElement("input");
  invInput.className = "nd-input";
  invInput.placeholder = t("invoiceNo");

  const amtInput = document.createElement("input");
  amtInput.className = "nd-input";
  amtInput.type = "number";
  amtInput.step = "0.01";
  amtInput.placeholder = t("amount");

  const addBtn = document.createElement("button");
  addBtn.className = "nd-primary-btn";
  addBtn.textContent = t("addExpense");
  addBtn.onclick = () => {
    addExpenseEntry(compInput.value, invInput.value, amtInput.value);
    compInput.value = "";
    invInput.value = "";
    amtInput.value = "";
  };

  form.append(compInput, invInput, amtInput, addBtn);
  box.appendChild(form);

  const listTitle = document.createElement("h4");
  listTitle.textContent = t("expensesList");
  box.appendChild(listTitle);

  const table = document.createElement("table");
  table.className = "nd-table";
  table.innerHTML = `
    <thead>
      <tr>
        <th>${t("companyName")}</th>
        <th>${t("invoiceNo")}</th>
        <th>${t("amount")}</th>
      </tr>
    </thead>
    <tbody>
      ${posState.expenses
        .map(
          (e) =>
            `<tr><td>${e.company}</td><td>${e.invoiceNo}</td><td>${Number(e.amount).toFixed(2)}</td></tr>`
        )
        .join("")}
    </tbody>
  `;
  box.appendChild(table);
  container.appendChild(box);
}

function renderManagerWaiterSection(container) {
  const box = document.createElement("div");
  box.className = "nd-card-box";
  box.innerHTML = `<h3 style="margin-top:0;">${t("managerWaiterTab")}</h3>`;

  const modeRow = document.createElement("div");
  modeRow.style.display = "flex";
  modeRow.style.gap = "10px";
  modeRow.style.flexWrap = "wrap";
  modeRow.style.marginBottom = "12px";

  const mgrBtn = document.createElement("button");
  mgrBtn.className = "nd-cat-btn" + (posState.specialType === "manager" ? " active" : "");
  mgrBtn.textContent = t("managerMode");
  mgrBtn.onclick = () => {
    posState.specialType = "manager";
    saveState();
    renderApp();
  };

  const wtrBtn = document.createElement("button");
  wtrBtn.className = "nd-cat-btn" + (posState.specialType === "waiter" ? " active" : "");
  wtrBtn.textContent = t("waiterHostMode");
  wtrBtn.onclick = () => {
    posState.specialType = "waiter";
    saveState();
    renderApp();
  };

  const submitBtn = document.createElement("button");
  submitBtn.className = "nd-primary-btn";
  submitBtn.textContent = `${t("recordSpecialOrder")} (${getCartTotal().toFixed(2)})`;
  submitBtn.onclick = submitSpecialOrder;

  modeRow.append(mgrBtn, wtrBtn, submitBtn);
  box.appendChild(modeRow);

  const table = document.createElement("table");
  table.className = "nd-table";
  table.innerHTML = `
    <thead><tr><th>ID</th><th>Type</th><th>Total</th></tr></thead>
    <tbody>
      ${posState.specialLogs
        .map(
          (s) =>
            `<tr><td>${s.id}</td><td>${s.type === "manager" ? t("managerMode") : t("waiterHostMode")}</td><td>${Number(s.total).toFixed(2)}</td></tr>`
        )
        .join("")}
    </tbody>
  `;
  box.appendChild(table);
  container.appendChild(box);
}

function renderTablesSection(container) {
  const box = document.createElement("div");
  box.className = "nd-card-box";
  box.innerHTML = `<h3 style="margin-top:0;">${t("tablesTab")}</h3>`;

  const form = document.createElement("div");
  form.className = "nd-form-grid";

  const tInput = document.createElement("input");
  tInput.className = "nd-input";
  tInput.placeholder = t("tableName");

  const addTBtn = document.createElement("button");
  addTBtn.className = "nd-primary-btn";
  addTBtn.textContent = t("addTable");
  addTBtn.onclick = () => {
    addTableEntry(tInput.value);
    tInput.value = "";
  };

  form.append(tInput, addTBtn);
  box.appendChild(form);

  const wrap = document.createElement("div");
  wrap.className = "nd-cats";
  posState.tables.forEach((tbl) => {
    const b = document.createElement("button");
    b.className = "nd-cat-btn" + (posState.selectedTable === tbl ? " active" : "");
    b.textContent = tbl;
    b.onclick = () => {
      posState.selectedTable = tbl;
      posState.activeSection = "cashier";
      saveState();
      renderApp();
    };
    wrap.appendChild(b);
  });

  box.appendChild(wrap);
  container.appendChild(box);
}

function renderChartSection(container) {
  const box = document.createElement("div");
  box.className = "nd-card-box";
  box.innerHTML = `<h3 style="margin-top:0;">${t("salesChartTitle")}</h3>`;

  const canvas = document.createElement("canvas");
  canvas.width = 760;
  canvas.height = 280;
  canvas.style.width = "100%";
  canvas.style.maxWidth = "760px";
  canvas.style.height = "auto";
  canvas.style.background = "#f9fafb";
  canvas.style.borderRadius = "10px";
  canvas.style.border = "1px solid #e5e7eb";

  const ctx = canvas.getContext("2d");
  const cashSum = posState.sales.filter((s) => s.method === "cash").reduce((a, b) => a + (Number(b.total) || 0), 0);
  const cardSum = posState.sales.filter((s) => s.method === "card").reduce((a, b) => a + (Number(b.total) || 0), 0);
  const expSum = posState.expenses.reduce((a, b) => a + (Number(b.amount) || 0), 0);

  const series = [
    { label: t("cashSales"), val: cashSum, color: "#15803d" },
    { label: t("cardSales"), val: cardSum, color: "#1d4ed8" },
    { label: t("totalExpenses"), val: expSum, color: "#b91c1c" }
  ];

  const maxVal = Math.max(100, ...series.map((s) => s.val));
  const barWidth = 110;
  const gap = 80;
  const baseY = 225;

  series.forEach((s, idx) => {
    const x = 90 + idx * (barWidth + gap);
    const barH = Math.round((s.val / maxVal) * 155);
    const y = baseY - barH;

    ctx.fillStyle = s.color;
    ctx.fillRect(x, y, barWidth, barH);

    ctx.fillStyle = "#111827";
    ctx.font = "bold 13px sans-serif";
    ctx.fillText(s.val.toFixed(1), x + 15, y - 8);
    ctx.fillText(s.label, x, baseY + 22);
  });

  box.appendChild(canvas);
  container.appendChild(box);
}

function renderModal(root) {
  if (!modalState) return;

  const backdrop = document.createElement("div");
  backdrop.className = "nd-modal-backdrop";

  const modal = document.createElement("div");
  modal.className = "nd-modal";

  if (modalState.type === "addCategory") {
    modal.innerHTML = `<h3 style="margin-top:0;">${t("addCategory")}</h3>`;
    const arIn = document.createElement("input");
    arIn.className = "nd-input";
    arIn.style.marginBottom = "10px";
    arIn.placeholder = t("catNameAr");

    const enIn = document.createElement("input");
    enIn.className = "nd-input";
    enIn.style.marginBottom = "12px";
    enIn.placeholder = t("catNameEn");

    const btns = document.createElement("div");
    btns.style.display = "flex";
    btns.style.gap = "8px";
    btns.style.justifyContent = "flex-end";

    const cancel = document.createElement("button");
    cancel.className = "nd-cat-btn";
    cancel.textContent = t("cancel");
    cancel.onclick = () => {
      modalState = null;
      renderApp();
    };

    const save = document.createElement("button");
    save.className = "nd-primary-btn";
    save.textContent = t("save");
    save.onclick = () => {
      addCategoryEntry(arIn.value, enIn.value);
      modalState = null;
      renderApp();
    };

    btns.append(cancel, save);
    modal.append(arIn, enIn, btns);
  } else if (modalState.type === "addItem") {
    modal.innerHTML = `<h3 style="margin-top:0;">${t("addItem")}</h3>`;
    const arIn = document.createElement("input");
    arIn.className = "nd-input";
    arIn.style.marginBottom = "10px";
    arIn.placeholder = t("itemNameAr");

    const enIn = document.createElement("input");
    enIn.className = "nd-input";
    enIn.style.marginBottom = "10px";
    enIn.placeholder = t("itemNameEn");

    const prIn = document.createElement("input");
    prIn.className = "nd-input";
    prIn.type = "number";
    prIn.step = "0.01";
    prIn.style.marginBottom = "12px";
    prIn.placeholder = t("itemPrice");

    const btns = document.createElement("div");
    btns.style.display = "flex";
    btns.style.gap = "8px";
    btns.style.justifyContent = "flex-end";

    const cancel = document.createElement("button");
    cancel.className = "nd-cat-btn";
    cancel.textContent = t("cancel");
    cancel.onclick = () => {
      modalState = null;
      renderApp();
    };

    const save = document.createElement("button");
    save.className = "nd-primary-btn";
    save.textContent = t("save");
    save.onclick = () => {
      addItemEntry(posState.selectedCategoryId, arIn.value, enIn.value, prIn.value);
      modalState = null;
      renderApp();
    };

    btns.append(cancel, save);
    modal.append(arIn, enIn, prIn, btns);
  } else if (modalState.type === "editItem") {
    const itm = modalState.item;
    modal.innerHTML = `<h3 style="margin-top:0;">${t("editItemTitle")}</h3>`;

    const arIn = document.createElement("input");
    arIn.className = "nd-input";
    arIn.style.marginBottom = "10px";
    arIn.value = itm.ar || "";
    arIn.placeholder = t("itemNameAr");

    const enIn = document.createElement("input");
    enIn.className = "nd-input";
    enIn.style.marginBottom = "10px";
    enIn.value = itm.en || "";
    enIn.placeholder = t("itemNameEn");

    const prIn = document.createElement("input");
    prIn.className = "nd-input";
    prIn.type = "number";
    prIn.step = "0.01";
    prIn.style.marginBottom = "12px";
    prIn.value = String(itm.price ?? 0);
    prIn.placeholder = t("itemPrice");

    const btns = document.createElement("div");
    btns.style.display = "flex";
    btns.style.gap = "8px";
    btns.style.justifyContent = "flex-end";

    const cancel = document.createElement("button");
    cancel.className = "nd-cat-btn";
    cancel.textContent = t("cancel");
    cancel.onclick = () => {
      modalState = null;
      renderApp();
    };

    const save = document.createElement("button");
    save.className = "nd-primary-btn";
    save.textContent = t("save");
    save.onclick = () => {
      updateItemEntry(itm.id, arIn.value, enIn.value, prIn.value);
      modalState = null;
      renderApp();
    };

    btns.append(cancel, save);
    modal.append(arIn, enIn, prIn, btns);
  }

  backdrop.appendChild(modal);
  root.appendChild(backdrop);
}

function renderApp() {
  injectPosStyles();
  document.documentElement.dir = posState.lang === "ar" ? "rtl" : "ltr";
  document.documentElement.lang = posState.lang;

  let root = document.getElementById("app");
  if (!root) {
    root = document.createElement("div");
    root.id = "app";
    document.body.appendChild(root);
  }

  root.innerHTML = "";

  const shell = document.createElement("div");
  shell.className = "nd-shell";

  const topbar = document.createElement("div");
  topbar.className = "nd-topbar";

  const leftTop = document.createElement("div");
  leftTop.style.display = "flex";
  leftTop.style.alignItems = "center";
  leftTop.style.gap = "12px";
  leftTop.style.flexWrap = "wrap";

  const cloudBadge = document.createElement("span");
  cloudBadge.className = "nd-cloud-badge";
  cloudBadge.textContent = t("cloudConnected");

  const brand = document.createElement("span");
  brand.className = "nd-brand";
  brand.textContent = t("brandTitle");

  leftTop.append(cloudBadge, brand);

  const langBtn = document.createElement("button");
  langBtn.className = "nd-lang-btn";
  langBtn.textContent = t("langBtn");
  langBtn.onclick = () => {
    posState.lang = posState.lang === "ar" ? "en" : "ar";
    saveState();
    renderApp();
  };

  topbar.append(leftTop, langBtn);
  shell.appendChild(topbar);

  const nav = document.createElement("div");
  nav.className = "nd-nav";

  const tabs = [
    { id: "cashier", label: t("cashierTab") },
    { id: "reports", label: t("reportsTab") },
    { id: "expenses", label: t("expensesTab") },
    { id: "managerWaiter", label: t("managerWaiterTab") },
    { id: "tables", label: t("tablesTab") },
    { id: "chart", label: t("chartTab") }
  ];

  tabs.forEach((tb) => {
    const b = document.createElement("button");
    b.className = "nd-nav-btn" + (posState.activeSection === tb.id ? " active" : "");
    b.textContent = tb.label;
    b.onclick = () => {
      posState.activeSection = tb.id;
      saveState();
      renderApp();
    };
    nav.appendChild(b);
  });

  shell.appendChild(nav);

  const main = document.createElement("div");
  main.className = "nd-main";

  switch (posState.activeSection) {
    case "reports":
      renderReportsSection(main);
      break;
    case "expenses":
      renderExpensesSection(main);
      break;
    case "managerWaiter":
      renderManagerWaiterSection(main);
      break;
    case "tables":
      renderTablesSection(main);
      break;
    case "chart":
      renderChartSection(main);
      break;
    case "cashier":
    default:
      renderCashierSection(main);
      break;
  }

  shell.appendChild(main);
  renderModal(shell);
  root.appendChild(shell);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", renderApp);
} else {
  renderApp();
}
