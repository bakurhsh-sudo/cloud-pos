(function () {
  const POS_STORAGE_KEY = "najmat_dimashq_cloud_pos_v3";

  // بيانات الدخول الافتراضية (يمكنك تعديلها كما تشاء)
  const AUTH_CREDENTIALS = {
    username: "admin",
    password: "123",
    requireLoginOnStart: false
  };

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
      loginBtn: "دخول الإدارة",
      logoutBtn: "خروج الإدارة",
      adminActive: "وضع المدير مفعّل",
      loginTitle: "تسجيل دخول الإدارة",
      usernamePh: "اسم المستخدم",
      passwordPh: "كلمة المرور",
      loginSubmit: "دخول",
      loginError: "اسم المستخدم أو كلمة المرور غير صحيحة",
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
      longPressHint: "اضغط مطولاً على أي صنف لتعديل الاسم أو السعر"
    },
    en: {
      cloudConnected: "Cloud Status: Connected",
      brandTitle: "Najmat Dimashq",
      langBtn: "العربية",
      loginBtn: "Admin Login",
      logoutBtn: "Logout Admin",
      adminActive: "Manager Mode Active",
      loginTitle: "Manager Login",
      usernamePh: "Username",
      passwordPh: "Password",
      loginSubmit: "Sign In",
      loginError: "Invalid username or password",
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
      longPressHint: "Long-press any item to edit name or price"
    }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(POS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          lang: parsed.lang === "en" ? "en" : "ar",
          isAdminAuthenticated: Boolean(parsed.isAdminAuthenticated),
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
      isAdminAuthenticated: false,
      activeSection: "cashier",
      selectedCategoryId: DEFAULT_CATEGORIES[0].id,
      selectedTable: "T-01",
      specialType: "manager",
      tenderedAmount: 0,
      categories: DEFAULT_CATEGORIES.map((x) => ({ ...x })),
      items: DEFAULT_ITEMS.map((x) => ({ ...x })),
      cart: [],
      tables: ["T-01", "T-02", "T-03", "T-04", "T-05", "T-06"],
      sales: [],
      expenses: [],
      specialLogs: []
    };
  }

  let posState = loadState();
  let modalState = AUTH_CREDENTIALS.requireLoginOnStart && !posState.isAdminAuthenticated
    ? { type: "login", pendingSection: null, error: "" }
    : null;

  function saveState() {
    try {
      localStorage.setItem(POS_STORAGE_KEY, JSON.stringify(posState));
    } catch (e) {}
  }

  function t(key) {
    return UI_TEXT[posState.lang]?.[key] || UI_TEXT.ar[key] || key;
  }

  function catLabel(cat) {
    return posState.lang === "en" ? cat.en || cat.ar : cat.ar || cat.en;
  }

  function itemLabel(item) {
    return posState.lang === "en" ? item.en || item.ar : item.ar || item.en;
  }

  function getCartTotal() {
    return posState.cart.reduce((sum, row) => sum + (Number(row.price) || 0) * (Number(row.qty) || 1), 0);
  }

  function getCartQtyTotal() {
    return posState.cart.reduce((sum, row) => sum + (Number(row.qty) || 1), 0);
  }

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
    return `${datePart} | ${timePart}`; }  function buildNajmatReceiptText(sale) { const items = Array.isArray(sale?.items) && sale.items.length ? sale.items : posState.cart; const total = typeof sale?.total === "number" ? sale.total : getCartTotal(); const qtySum = items.reduce((sum, r) => sum + (Number(r.qty) \vert{}\vert{} 1), 0); const orderNo = sale?.id \vert{}\vert{} "POS"; const methodText = sale?.method === "card" ? "بطاقة / CARD" : sale?.method === "manager" ? "المدير / MANAGER" : sale?.method === "waiter" ? "استضافة الويتري / WAITER HOST" : "نقداً / CASH";  const lines = [ "          " + RECEIPT_INFO.star, "    " + RECEIPT_INFO.brandAr, RECEIPT_INFO.brandEn, "      " + RECEIPT_INFO.branchAr, "  " + RECEIPT_INFO.phones, "================================", `رقم الطلب: ${orderNo}`,
      `التاريخ: ${formatReceiptDateTime(sale?.createdAt)}`, `النوع / الدفع: ${methodText}`,
      ...(sale?.table ? [`الطاولة / Table: ${sale.table}`] : []), "--------------------------------", "العدد \vert{} الصنف          \vert{} المجموع", "--------------------------------" ];  items.forEach((row) => { const qty = Number(row.qty) \vert{}\vert{} 1; const price = Number(row.price) \vert{}\vert{} 0; const lineTotal = (qty * price).toFixed(2); const arName = row.ar \vert{}\vert{} row.en \vert{}\vert{} "صنف"; const enName = row.en \vert{}\vert{} "";  lines.push(`${qty}x  ${arName}  —${lineTotal} ${RECEIPT_INFO.currencyAr}`); if (enName && enName !== arName) { lines.push(`    ${enName} (${price.toFixed(2)}${RECEIPT_INFO.currencyEn})`);
      }
    });

    lines.push(
      "--------------------------------",
      `عدد الأصناف: ${items.length} \vert{} إجمالي الكميات: ${qtySum}`,
      "================================",
      `الإجمالي / TOTAL: ${total.toFixed(2)}${RECEIPT_INFO.currencyAr} (${RECEIPT_INFO.currencyEn})` );  if (sale?.method === "cash" && Number(sale?.tendered) > 0) { const change = Math.max(0, Number(sale.tendered) - total); lines.push(`المستلم / Cash: ${Number(sale.tendered).toFixed(2)} ${RECEIPT_INFO.currencyAr}`); lines.push(`الباقي / Change: ${change.toFixed(2)} ${RECEIPT_INFO.currencyAr}`); }  lines.push( "================================", "  " + RECEIPT_INFO.welcomeAr, "  " + RECEIPT_INFO.welcomeEn, "\n\n\n" );  return lines.join("\n"); }  function sendReceiptToRawbt(sale) { const text = buildNajmatReceiptText(sale); const encoded = encodeURIComponent(text); const intentUrl = `intent:${encoded}#Intent;scheme=rawbt;package=ru.a402d.rawbtprinter;end;`;
    window.location.href = intentUrl;
  }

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
    const receiptSale = { ...record, method: posState.specialType };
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
    const newCat = { id: "cat_" + Date.now(), ar: cleanAr, en: cleanEn };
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

  function openSection(sectionId) {
    const restrictedSections = ["reports", "expenses", "managerWaiter"];
    if (restrictedSections.includes(sectionId) && !posState.isAdminAuthenticated) {
      modalState = { type: "login", pendingSection: sectionId, error: "" };
      renderApp();
      return;
    }
    posState.activeSection = sectionId;
    saveState();
    renderApp();
  }

  function attemptAdminLogin(user, pass, pendingSection) {
    if (user.trim() === AUTH_CREDENTIALS.username && pass === AUTH_CREDENTIALS.password) {
      posState.isAdminAuthenticated = true;
      if (pendingSection) {
        posState.activeSection = pendingSection;
      }
      modalState = null;
      saveState();
      renderApp();
    } else {
      modalState = { type: "login", pendingSection, error: t("loginError") };
      renderApp();
    }
  }

  function logoutAdmin() {
    posState.isAdminAuthenticated = false;
    if (["reports", "expenses", "managerWaiter"].includes(posState.activeSection)) {
      posState.activeSection = "cashier";
    }
    saveState();
    renderApp();
  }

  function injectPosStyles() {
    if (document.getElementById("najmat-pos-styles")) return;
    const style = document.createElement("style");
    style.id = "najmat-pos-styles";
    style.textContent = `
      * { box-sizing: border-box; font-family: system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif; }
      html, body { margin: 0; background: #f3f4f6; color: #111827; min-height: 100vh; }
      .nd-shell { min-height: 100vh; display: flex; flex-direction: column; background: #f3f4f6; }
      .nd-topbar {
        background: #111827; color: #fff; padding: 10px 16px;
        display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
        position: sticky; top: 0; z-index: 30;
      }
      .nd-cloud-badge {
        background: #065f46; color: #d1fae5; padding: 5px 10px; border-radius: 999px;
        font-size: 12px; font-weight: 700;
      }
      .nd-brand { font-size: 18px; font-weight: 800; color: #fbbf24; }
      .nd-lang-btn {
        background: #2563eb; color: #fff; border: none; border-radius: 8px;
        padding: 7px 14px; font-weight: 700; cursor: pointer; font-size: 13px;
      }
      .nd-auth-btn {
        background: #374151; color: #fff; border: 1px solid #6b7280; border-radius: 8px;
        padding: 7px 12px; font-weight: 700; cursor: pointer; font-size: 12px;
      }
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
      .nd-cashier-grid { display: grid; grid-template-columns: minmax(310px, 410px) 1fr; gap: 14px; align-items: start; }
      @media (max-width: 900px) { .nd-cashier-grid { grid-template-columns: 1fr; } }
      .nd-left-panel {
        background: #fff; border-radius: 12px; border: 1px solid #e5e7eb;
        display: flex; flex-direction: column; min-height: 520px; overflow: hidden;
      }
      .nd-panel-head {
        padding: 12px 14px; background: #fef3c7; border-bottom: 1px solid #fde68a;
        display: flex; justify-content: space-between; align-items: center; font-weight: 800; font-size: 13px;
      }
      .nd-cart-items { flex: 1; padding: 10px 14px; max-height: 290px; overflow-y: auto; }
      .nd-cart-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px dashed #e5e7eb; gap: 8px; }
      .nd-qty-controls { display: flex; align-items: center; gap: 6px; }
      .nd-mini
