(function () {
  "use strict";

  const STORAGE_KEY = "najmat_dimashq_pos_hossam_v2";

  // بيانات الدخول الافتراضية وإيميل الاستعادة
  const DEFAULT_AUTH = {
    username: "Hossam",
    password: "12345",
    recoveryEmail: ""
  };

  // إعدادات الاتصال السحابي الاختيارية (Firebase Realtime Database)
  const CLOUD_CONFIG = {
    enabled: false,
    branchPath: "najmat_dimashq/muntazah_pos",
    firebaseConfig: {
      apiKey: "",
      authDomain: "",
      databaseURL: "",
      projectId: "",
      storageBucket: "",
      messagingSenderId: "",
      appId: ""
    }
  };

  const RECEIPT_META = {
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
    { id: "i_hum", catId: "appetizers", ar: "حمص", en: "Hummus", price: 14 },
    { id: "i_mut", catId: "appetizers", ar: "متبل", en: "Mutabbal", price: 15 },
    { id: "i_fou", catId: "appetizers", ar: "فول", en: "Foul", price: 13 },
    { id: "i_shc", catId: "shawarma", ar: "شاورما دجاج", en: "Chicken Shawarma", price: 18 },
    { id: "i_shb", catId: "shawarma", ar: "شاورما لحم", en: "Beef Shawarma", price: 22 },
    { id: "i_mxg", catId: "grills", ar: "مشاوي مشكل", en: "Mixed Grill", price: 55 },
    { id: "i_fal", catId: "snacks", ar: "فلافل", en: "Falafel", price: 12 },
    { id: "i_liv", catId: "sandwiches", ar: "سندويش كبدة", en: "Liver Sandwich", price: 16 },
    { id: "i_ext", catId: "extras", ar: "ثوم / مخلل", en: "Garlic / Pickles", price: 5 }
  ];

  const MODULES = [
    { id: "reports", ar: "التقارير اليومية", en: "Daily Reports" },
    { id: "expenses", ar: "المصاريف التشغيلية", en: "Operating Expenses" },
    { id: "managerWaiter", ar: "المدير واستضافة الويتري", en: "Manager & Waiter Host" },
    { id: "tables", ar: "الطاولات", en: "Tables" },
    { id: "chart", ar: "الرسم البياني", en: "Sales Chart" }
  ];

  const I18N = {
    ar: {
      cloudOnline: "السحابة: متصل ومتزامن",
      cloudLocal: "الوضع السحابي المحلي: نشط",
      brand: "مطعم نجمة دمشق",
      branch: "فرع المنتزه",
      langBtn: "English",
      lockBtn: "قفل النظام",
      loginTitle: "تسجيل دخول الكاشير والإدارة",
      loginSub: "أدخل اسم المستخدم وكلمة المرور لفتح النظام",
      userLabel: "اسم المستخدم",
      passLabel: "كلمة المرور",
      loginBtn: "دخول",
      forgotBtn: "نسيت كلمة السر / إضافة إيميل",
      backToLogin: "العودة لتسجيل الدخول",
      recoveryTitle: "الإيميل واستعادة كلمة السر",
      emailLabel: "البريد الإلكتروني للاستعادة",
      emailPlaceholder: "name@example.com",
      saveEmailBtn: "حفظ الإيميل",
      newPassLabel: "كلمة السر الجديدة",
      confirmPassLabel: "تأكيد كلمة السر الجديدة",
      resetPassBtn: "تحديث كلمة السر",
      emailSavedOk: "تم حفظ البريد الإلكتروني بنجاح.",
      emailRequiredErr: "أدخل بريداً إلكترونياً صحيحاً أولاً.",
      emailMismatchErr: "البريد الإلكتروني لا يطابق الإيميل المسجل للاستعادة.",
      passShortErr: "أدخل كلمة سر جديدة (3 أحرف أو أرقام على الأقل).",
      passMismatchErr: "كلمتا السر الجديدة غير متطابقتين.",
      passUpdatedOk: "تم تحديث كلمة السر بنجاح، يمكنك الدخول الآن.",
      loginErr: "بيانات الدخول غير صحيحة، تحقق من اسم المستخدم وكلمة المرور.",
      cashierHome: "واجهة الكاشير",
      addCat: "+ إضافة قسم",
      addItem: "+ إضافة صنف",
      catAr: "اسم القسم (عربي)",
      catEn: "اسم القسم (إنجليزي)",
      itemAr: "اسم الصنف (عربي)",
      itemEn: "اسم الصنف (إنجليزي)",
      itemPrice: "السعر (ر.ق)",
      editItemTitle: "تعديل الصنف والسعر (ضغط مطوّل)",
      save: "حفظ",
      cancel: "إلغاء",
      minimize: "تصغير",
      restore: "فتح",
      close: "إغلاق",
      minimizedBar: "النوافذ المصغّرة:",
      ticketTitle: "فاتورة الكاشير",
      emptyTicket: "لا توجد أصناف مضافة بعد",
      items: "الأصناف",
      qty: "الكميات",
      total: "الإجمالي",
      tendered: "المستلم",
      change: "الباقي",
      cashPay: "دفع كاش",
      cardPay: "دفع بطاقة",
      clear: "تفريغ",
      company: "اسم الشركة",
      invoiceNo: "رقم الفاتورة",
      amount: "المبلغ (ر.ق)",
      addExpense: "تسجيل مصروف",
      managerMode: "المدير / الإدارة",
      waiterMode: "استضافة الويتري",
      submitSpecial: "اعتماد الطلب وطباعة Rawbt",
      addTable: "+ إضافة طاولة",
      tablePh: "رقم أو اسم الطاولة (مثال: T-07)",
      totalSales: "إجمالي المبيعات",
      cashSales: "مبيعات الكاش",
      cardSales: "مبيعات البطاقة",
      totalExpenses: "إجمالي المصاريف",
      netCash: "صافي الكاش",
      longPressTip: "اضغط مطوّلاً على أي صنف لتعديل اسمه أو سعره"
    },
    en: {
      cloudOnline: "Cloud: Connected & Synced",
      cloudLocal: "Local Cloud Cache: Active",
      brand: "Najmat Dimashq",
      branch: "Al Muntazah Branch",
      langBtn: "العربية",
      lockBtn: "Lock System",
      loginTitle: "POS & Admin Sign In",
      loginSub: "Enter username and password to access the POS",
      userLabel: "Username",
      passLabel: "Password",
      loginBtn: "Sign In",
      forgotBtn: "Forgot Password / Add Email",
      backToLogin: "Back to Sign In",
      recoveryTitle: "Recovery Email & Reset Password",
      emailLabel: "Recovery Email Address",
      emailPlaceholder: "name@example.com",
      saveEmailBtn: "Save Email",
      newPassLabel: "New Password",
      confirmPassLabel: "Confirm New Password",
      resetPassBtn: "Update Password",
      emailSavedOk: "Recovery email saved successfully.",
      emailRequiredErr: "Please enter a valid email address first.",
      emailMismatchErr: "Email does not match the saved recovery email.",
      passShortErr: "Enter a new password (at least 3 characters).",
      passMismatchErr: "New passwords do not match.",
      passUpdatedOk: "Password updated successfully. You can sign in now.",
      loginErr: "Invalid username or password. Please try again.",
      cashierHome: "Cashier Screen",
      addCat: "+ Add Category",
      addItem: "+ Add Item",
      catAr: "Category Name (AR)",
      catEn: "Category Name (EN)",
      itemAr: "Item Name (AR)",
      itemEn: "Item Name (EN)",
      itemPrice: "Price (QAR)",
      editItemTitle: "Edit Item & Price (Long Press)",
      save: "Save",
      cancel: "Cancel",
      minimize: "Minimize",
      restore: "Open",
      close: "Close",
      minimizedBar: "Minimized Windows:",
      ticketTitle: "Cashier Ticket",
      emptyTicket: "No items in ticket",
      items: "Items",
      qty: "Qty",
      total: "Total",
      tendered: "Tendered",
      change: "Change",
      cashPay: "Pay Cash",
      cardPay: "Pay Card",
      clear: "Clear",
      company: "Company Name",
      invoiceNo: "Invoice No.",
      amount: "Amount (QAR)",
      addExpense: "Add Expense",
      managerMode: "Manager / Admin",
      waiterMode: "Waiter Hosting",
      submitSpecial: "Submit & Print Rawbt",
      addTable: "+ Add Table",
      tablePh: "Table Name or No. (e.g. T-07)",
      totalSales: "Total Sales",
      cashSales: "Cash Sales",
      cardSales: "Card Sales",
      totalExpenses: "Total Expenses",
      netCash: "Net Cash",
      longPressTip: "Long-press any item to edit its name or price"
    }
  };

  function createInitialState() {
    return {
      authenticated: false,
      authScreen: "login",
      auth: { ...DEFAULT_AUTH },
      lang: "ar",
      selectedCategoryId: DEFAULT_CATEGORIES[0].id,
      selectedTable: "T-01",
      specialType: "manager",
      tendered: 0,
      categories: DEFAULT_CATEGORIES.map((c) => ({ ...c })),
      items: DEFAULT_ITEMS.map((i) => ({ ...i })),
      cart: [],
      tables: ["T-01", "T-02", "T-03", "T-04", "T-05", "T-06"],
      sales: [],
      expenses: [],
      specialLogs: [],
      windows: {
        reports: { open: false, minimized: false },
        expenses: { open: false, minimized: false },
        managerWaiter: { open: false, minimized: false },
        tables: { open: false, minimized: false },
        chart: { open: false, minimized: false }
      }
    };
  }

  function loadState() {
    const base = createInitialState();
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return base;
      const p = JSON.parse(raw);
      return {
        ...base,
        authenticated: Boolean(p.authenticated),
        authScreen: p.authScreen === "recovery" ? "recovery" : "login",
        auth: {
          username: p.auth?.username || DEFAULT_AUTH.username,
          password: p.auth?.password || DEFAULT_AUTH.password,
          recoveryEmail: p.auth?.recoveryEmail || ""
        },
        lang: p.lang === "en" ? "en" : "ar",
        selectedCategoryId: p.selectedCategoryId || base.selectedCategoryId,
        selectedTable: p.selectedTable || base.selectedTable,
        specialType: p.specialType === "waiter" ? "waiter" : "manager",
        tendered: Number(p.tendered) || 0,
        categories: Array.isArray(p.categories) && p.categories.length ? p.categories : base.categories,
        items: Array.isArray(p.items) && p.items.length ? p.items : base.items,
        cart: Array.isArray(p.cart) ? p.cart : [],
        tables: Array.isArray(p.tables) && p.tables.length ? p.tables : base.tables,
        sales: Array.isArray(p.sales) ? p.sales : [],
        expenses: Array.isArray(p.expenses) ? p.expenses : [],
        specialLogs: Array.isArray(p.specialLogs) ? p.specialLogs : [],
        windows: {
          ...base.windows,
          ...(p.windows || {})
        }
      };
    } catch (_) {
      return base;
    }
  }

  let state = loadState();
  let dialog = null;
  let authFeedback = { type: "", text: "" };
  let cloudConnected = false;
  let cloudRef = null;

  function t(key) {
    return I18N[state.lang]?.[key] || I18N.ar[key] || key;
  }

  function currencyText() {
    return state.lang === "en" ? RECEIPT_META.currencyEn : RECEIPT_META.currencyAr;
  }

  function catText(cat) {
    return state.lang === "en" ? cat.en || cat.ar : cat.ar || cat.en;
  }

  function itemText(item) {
    return state.lang === "en" ? item.en || item.ar : item.ar || item.en;
  }

  function moduleText(mod) {
    return state.lang === "en" ? mod.en : mod.ar;
  }

  function persistState(pushCloud = true) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}

    if (pushCloud && cloudConnected && cloudRef) {
      try {
        const snapshot = {
          lang: state.lang,
          selectedCategoryId: state.selectedCategoryId,
          selectedTable: state.selectedTable,
          specialType: state.specialType,
          categories: state.categories,
          items: state.items,
          cart: state.cart,
          tables: state.tables,
          sales: state.sales,
          expenses: state.expenses,
          specialLogs: state.specialLogs,
          updatedAt: Date.now()
        };
        cloudRef.set(snapshot).catch(() => {});
      } catch (_) {}
    }
  }

  function initCloudSync() {
    if (!CLOUD_CONFIG.enabled || typeof window.firebase === "undefined") return;
    if (!CLOUD_CONFIG.firebaseConfig?.apiKey || !CLOUD_CONFIG.firebaseConfig?.databaseURL) return;

    try {
      const app = window.firebase.apps.length
        ? window.firebase.app()
        : window.firebase.initializeApp(CLOUD_CONFIG.firebaseConfig);
      const db = window.firebase.database(app);
      cloudRef = db.ref(CLOUD_CONFIG.branchPath);

      db.ref(".info/connected").on("value", (snap) => {
        cloudConnected = Boolean(snap.val());
        render();
      });

      cloudRef.on("value", (snap) => {
        const remote = snap.val();
        if (!remote || typeof remote !== "object") return;
        state = {
          ...state,
          lang: remote.lang === "en" ? "en" : state.lang,
          selectedCategoryId: remote.selectedCategoryId || state.selectedCategoryId,
          selectedTable: remote.selectedTable || state.selectedTable,
          specialType: remote.specialType === "waiter" ? "waiter" : "manager",
          categories: Array.isArray(remote.categories) && remote.categories.length ? remote.categories : state.categories,
          items: Array.isArray(remote.items) && remote.items.length ? remote.items : state.items,
          cart: Array.isArray(remote.cart) ? remote.cart : state.cart,
          tables: Array.isArray(remote.tables) && remote.tables.length ? remote.tables : state.tables,
          sales: Array.isArray(remote.sales) ? remote.sales : state.sales,
          expenses: Array.isArray(remote.expenses) ? remote.expenses : state.expenses,
          specialLogs: Array.isArray(remote.specialLogs) ? remote.specialLogs : state.specialLogs
        };
        persistState(false);
        render();
      });
    } catch (_) {
      cloudConnected = false;
    }
  }

  // =====================================================================
  // طباعة Rawbt الحرارية
  // =====================================================================

  function formatStamp(iso) {
    const d = iso ? new Date(iso) : new Date();
    const valid = !Number.isNaN(d.getTime()) ? d : new Date();
    const dateStr = valid.toLocaleDateString("en-GB", { day: "2-digit", month: "2-digit", year: "numeric" });
    const timeStr = valid.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
    return `${dateStr} | ${timeStr}`;
  }

  function buildReceiptPayload(order) {
    const items = order.items || [];
    const total = Number(order.total) || 0;
    const qtyTotal = items.reduce((a, b) => a + (Number(b.qty) || 1), 0);
    const methodLabel =
      order.method === "card"
        ? "بطاقة / CARD"
        : order.method === "manager"
        ? "المدير / MANAGER"
        : order.method === "waiter"
        ? "استضافة الويتري / WAITER HOST"
        : "كاش / CASH";

    const lines = [
      "          " + RECEIPT_META.star,
      "    " + RECEIPT_META.brandAr,
      RECEIPT_META.brandEn,
      "      " + RECEIPT_META.branchAr,
      "  " + RECEIPT_META.phones,
      "================================",
      `رقم الفاتورة: ${order.id}`,
      `التاريخ: ${formatStamp(order.createdAt)}`,
      `الدفع / النوع: ${methodLabel}`,
      ...(order.table ? [`الطاولة / Table: ${order.table}`] : []),
      "--------------------------------"
    ];

    items.forEach((row) => {
      const qty = Number(row.qty) || 1;
      const price = Number(row.price) || 0;
      const sum = (qty * price).toFixed(2);
      const ar = row.ar || row.en || "صنف";
      const en = row.en || "";
      lines.push(`${qty}x ${ar} — ${sum} ${RECEIPT_META.currencyAr}`);
      if (en && en !== ar) {
        lines.push(`   ${en} (${price.toFixed(2)} ${RECEIPT_META.currencyEn})`);
      }
    });

    lines.push(
      "--------------------------------",
      `الأصناف: ${items.length} | الكميات: ${qtyTotal}`,
      "================================",
      `الإجمالي / TOTAL: ${total.toFixed(2)} ${RECEIPT_META.currencyAr} (${RECEIPT_META.currencyEn})`
    );

    if (order.method === "cash" && Number(order.tendered) > 0) {
      const chg = Math.max(0, Number(order.tendered) - total);
      lines.push(`المستلم / Cash: ${Number(order.tendered).toFixed(2)} ${RECEIPT_META.currencyAr}`);
      lines.push(`الباقي / Change: ${chg.toFixed(2)} ${RECEIPT_META.currencyAr}`);
    }

    lines.push(
      "================================",
      "  " + RECEIPT_META.welcomeAr,
      "  " + RECEIPT_META.welcomeEn,
      "\n\n\n"
    );

    return lines.join("\n");
  }

  function printViaRawbt(order) {
    const text = buildReceiptPayload(order);
    const intent = `intent:${encodeURIComponent(text)}#Intent;scheme=rawbt;package=ru.a402d.rawbtprinter;end;`;
    window.location.href = intent;
  }

  // =====================================================================
  // عمليات الكاشير والنوافذ المنبثقة
  // =====================================================================

  function cartTotal() {
    return state.cart.reduce((sum, r) => sum + (Number(r.price) || 0) * (Number(r.qty) || 1), 0);
  }

  function cartQty() {
    return state.cart.reduce((sum, r) => sum + (Number(r.qty) || 1), 0);
  }

  function openModuleWindow(modId) {
    if (!state.windows[modId]) return;
    state.windows[modId].open = true;
    state.windows[modId].minimized = false;
    persistState(false);
    render();
  }

  function minimizeModuleWindow(modId) {
    if (!state.windows[modId]) return;
    state.windows[modId].open = true;
    state.windows[modId].minimized = true;
    persistState(false);
    render();
  }

  function closeModuleWindow(modId) {
    if (!state.windows[modId]) return;
    state.windows[modId].open = false;
    state.windows[modId].minimized = false;
    persistState(false);
    render();
  }

  function addToCart(itemId) {
    const found = state.items.find((i) => i.id === itemId);
    if (!found) return;
    const existing = state.cart.find((c) => c.id === found.id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.cart.push({
        id: found.id,
        ar: found.ar,
        en: found.en,
        price: Number(found.price) || 0,
        qty: 1
      });
    }
    persistState();
    render();
  }

  function changeQty(idx, delta) {
    const row = state.cart[idx];
    if (!row) return;
    row.qty += delta;
    if (row.qty <= 0) state.cart.splice(idx, 1);
    persistState();
    render();
  }

  function clearTicket() {
    state.cart = [];
    state.tendered = 0;
    persistState();
    render();
  }

  function addCashDenom(val) {
    state.tendered = (Number(state.tendered) || 0) + Number(val);
    persistState(false);
    render();
  }

  function checkout(method) {
    if (!state.cart.length) return;
    const total = cartTotal();
    const tendered = method === "cash" ? (Number(state.tendered) > 0 ? Number(state.tendered) : total) : total;
    const record = {
      id: "ND-" + String(Date.now()).slice(-6),
      method,
      table: state.selectedTable,
      items: state.cart.map((x) => ({ ...x })),
      total,
      tendered,
      createdAt: new Date().toISOString()
    };
    state.sales.unshift(record);
    state.cart = [];
    state.tendered = 0;
    persistState();
    render();
    printViaRawbt(record);
  }

  function submitSpecial() {
    if (!state.cart.length) return;
    const total = cartTotal();
    const entry = {
      id: (state.specialType === "manager" ? "MGR-" : "WTR-") + String(Date.now()).slice(-5),
      type: state.specialType,
      table: state.selectedTable,
      items: state.cart.map((x) => ({ ...x })),
      total,
      createdAt: new Date().toISOString()
    };
    state.specialLogs.unshift(entry);
    state.cart = [];
    state.tendered = 0;
    persistState();
    render();
    printViaRawbt({ ...entry, method: state.specialType });
  }

  // =====================================================================
  // الأنماط وبناء العناصر النظيف
  // =====================================================================

  function applyStyles() {
    if (document.getElementById("nd-pro-styles")) return;
    const st = document.createElement("style");
    st.id = "nd-pro-styles";
    st.textContent = `
      * { box-sizing: border-box; font-family: system-ui, -apple-system, "Segoe UI", Tahoma, sans-serif; }
      html, body { margin: 0; padding: 0; min-height: 100vh; background: #eef1f5; color: #0f172a; }
      .pos-wrap { min-height: 100vh; display: flex; flex-direction: column; }
      .pos-header {
        background: #0f172a; color: #f8fafc; padding: 10px 16px;
        display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 10px;
        position: sticky; top: 0; z-index: 40; box-shadow: 0 2px 10px rgba(15,23,42,0.18);
      }
      .pos-brand-group { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }
      .pos-cloud { background: #065f46; color: #ecfdf5; font-size: 12px; font-weight: 700; padding: 5px 10px; border-radius: 999px; }
      .pos-title { font-size: 18px; font-weight: 800; color: #fbbf24; }
      .pos-sub { font-size: 12px; color: #cbd5e1; font-weight: 600; }
      .pos-actions-top { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
      .btn { border: 1px solid transparent; border-radius: 8px; padding: 8px 13px; font-weight: 700; font-size: 13px; cursor: pointer; }
      .btn-blue { background: #2563eb; color: #fff; }
      .btn-amber { background: #d97706; color: #fff; }
      .btn-dark { background: #1e293b; color: #f8fafc; border-color: #334155; }
      .btn-light { background: #f8fafc; color: #0f172a; border-color: #cbd5e1; }
      .btn-green { background: #15803d; color: #fff; }
      .pos-nav {
        background: #ffffff; border-bottom: 1px solid #cbd5e1; padding: 8px 14px;
        display: flex; align-items: center; gap: 8px; flex-wrap: wrap;
      }
      .pos-main { flex: 1; padding: 14px; max-width: 1460px; width: 100%; margin: 0 auto; }
      .pos-grid { display: grid; grid-template-columns: minmax(320px, 420px) 1fr; gap: 14px; align-items: start; }
      @media (max-width: 920px) { .pos-grid { grid-template-columns: 1fr; } }
      .panel { background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px; overflow: hidden; box-shadow: 0 2px 6px rgba(15,23,42,0.05); }
      .panel-head {
        background: #fef3c7; border-bottom: 1px solid #fde68a; padding: 11px 14px;
        display: flex; justify-content: space-between; align-items: center; font-weight: 800; font-size: 13px;
      }
      .ticket-list { padding: 10px 14px; max-height: 290px; overflow-y: auto; min-height: 170px; }
      .ticket-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; border-bottom: 1px dashed #e2e8f0; gap: 8px; }
      .qty-box { display: flex; align-items: center; gap: 6px; }
      .qty-btn { width: 28px; height: 28px; border-radius: 7px; border: 1px solid #cbd5e1; background: #f8fafc; font-weight: 800; cursor: pointer; }
      .pay-zone { padding: 12px 14px; background: #f8fafc; border-top: 2px solid #e2e8f0; }
      .total-row { display: flex; justify-content: space-between; font-size: 18px; font-weight: 800; margin-bottom: 8px; }
      .calc-meta { display: flex; justify-content: space-between; font-size: 12px; font-weight: 700; color: #334155; margin-bottom: 10px; }
      .denom-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 10px; }
      .denom-btn { background: #ecfdf5; border: 1px solid #10b981; color: #065f46; border-radius: 8px; padding: 8px 4px; font-weight: 800; cursor: pointer; }
      .pay-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
      .pay-cash { background: #15803d; color: #fff; border: none; border-radius: 10px; padding: 12px; font-size: 15px; font-weight: 800; cursor: pointer; }
      .pay-card { background: #1d4ed8; color: #fff; border: none; border-radius: 10px; padding: 12px; font-size: 15px; font-weight: 800; cursor: pointer; }
      .menu-pad { padding: 14px; }
      .menu-bar { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
      .cat-list { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 14px; }
      .cat-chip { padding: 8px 12px; border-radius: 9px; border: 1px solid #cbd5e1; background: #f1f5f9; color: #0f172a; font-weight: 700; font-size: 13px; cursor: pointer; }
      .cat-chip.active { background: #0f172a; color: #fbbf24; border-color: #0f172a; }
      .items-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); gap: 10px; }
      .item-tile {
        background: #fffbeb; border: 1px solid #fcd34d; border-radius: 10px;
        padding: 12px; text-align: center; cursor: pointer; user-select: none;
      }
      .item-tile-name { font-weight: 800; font-size: 15px; margin-bottom: 6px; color: #1e293b; }
      .item-tile-price { font-weight: 800; font-size: 14px; color: #b45309; }
      .minimized-dock {
        background: #ffffff; border-top: 1px solid #cbd5e1; padding: 8px 14px;
        display: flex; align-items: center; gap: 8px; flex-wrap: wrap; position: sticky; bottom: 0; z-index: 35;
      }
      .modal-overlay {
        position: fixed; inset: 0; background: rgba(15, 23, 42, 0.58);
        display: flex; align-items: center; justify-content: center; z-index: 60; padding: 14px;
      }
      .modal-box {
        background: #ffffff; border-radius: 14px; width: 100%; max-width: 720px; max-height: 88vh;
        display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 20px 45px rgba(15, 23, 42, 0.28);
      }
      .modal-box.narrow { max-width: 430px; }
      .modal-head {
        background: #0f172a; color: #f8fafc; padding: 12px 16px;
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
      }
      .modal-title { font-size: 15px; font-weight: 800; color: #fbbf24; }
      .modal-win-btns { display: flex; align-items: center; gap: 6px; }
      .win-btn {
        background: #1e293b; color: #f8fafc; border: 1px solid #475569;
        border-radius: 6px; padding: 4px 10px; font-size: 12px; font-weight: 700; cursor: pointer;
      }
      .win-btn.close { background: #991b1b; border-color: #dc2626; }
      .modal-body { padding: 16px; overflow-y: auto; flex: 1; }
      .field-label { display: block; font-size: 12px; font-weight: 700; color: #334155; margin-bottom: 4px; }
      .field-input { width: 100%; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 14px; margin-bottom: 10px; }
      .stats-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
      .stat-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; }
      .stat-lbl { font-size: 12px; color: #475569; font-weight: 700; }
      .stat-val { font-size: 18px; font-weight: 800; color: #0f172a; margin-top: 4px; }
      .data-tbl { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 12px; }
      .data-tbl th, .data-tbl td { border: 1px solid #e2e8f0; padding: 8px; text-align: start; }
      .login-screen {
        min-height: 100vh; display: flex; align-items: center; justify-content: center;
        padding: 18px; background: #e2e8f0;
      }
      .login-card {
        background: #ffffff; border: 1px solid #cbd5e1; border-radius: 16px;
        padding: 24px; width: 100%; max-width: 420px; box-shadow: 0 12px 30px rgba(15,23,42,0.12);
      }
      .err-text { color: #b91c1c; font-size: 13px; font-weight: 700; margin-bottom: 10px; }
      .ok-text { color: #15803d; font-size: 13px; font-weight: 700; margin-bottom: 10px; }
      .divider { border: none; border-top: 1px solid #e2e8f0; margin: 14px 0; }
      .link-btn {
        background: none; border: none; color: #2563eb; font-weight: 700;
        font-size: 13px; cursor: pointer; padding: 0; text-decoration: underline;
      }
    `;
    document.head.appendChild(st);
  }

  function bindLongPress(el, onLong) {
    let timer = null;
    const start = () => {
      timer = setTimeout(() => onLong(), 550);
    };
    const stop = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    };
    el.addEventListener("mousedown", start);
    el.addEventListener("touchstart", start, { passive: true });
    el.addEventListener("mouseup", stop);
    el.addEventListener("mouseleave", stop);
    el.addEventListener("touchend", stop);
    el.addEventListener("touchcancel", stop);
    el.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      onLong();
    });
  }

  // =====================================================================
  // شاشة تسجيل الدخول والإيميل واستعادة كلمة السر
  // =====================================================================

  function renderRecoveryView(card) {
    const h2 = document.createElement("h2");
    h2.style.cssText = "margin:0 0 10px;font-size:19px;";
    h2.textContent = t("recoveryTitle");

    // قسم حفظ/تحديث الإيميل
    const emailLbl = document.createElement("label");
    emailLbl.className = "field-label";
    emailLbl.textContent = t("emailLabel");

    const emailIn = document.createElement("input");
    emailIn.className = "field-input";
    emailIn.type = "email";
    emailIn.placeholder = t("emailPlaceholder");
    emailIn.value = state.auth.recoveryEmail || "";

    const saveEmailBtn = document.createElement("button");
    saveEmailBtn.className = "btn btn-blue";
    saveEmailBtn.style.cssText = "width:100%;margin-bottom:8px;";
    saveEmailBtn.textContent = t("saveEmailBtn");
    saveEmailBtn.onclick = () => {
      const cleanEmail = emailIn.value.trim();
      if (!cleanEmail || !cleanEmail.includes("@")) {
        authFeedback = { type: "err", text: t("emailRequiredErr") };
        render();
        return;
      }
      state.auth.recoveryEmail = cleanEmail;
      persistState(false);
      authFeedback = { type: "ok", text: t("emailSavedOk") };
      render();
    };

    const hr = document.createElement("hr");
    hr.className = "divider";

    // قسم تعيين كلمة سر جديدة عبر الإيميل
    const newPassLbl = document.createElement("label");
    newPassLbl.className = "field-label";
    newPassLbl.textContent = t("newPassLabel");

    const newPassIn = document.createElement("input");
    newPassIn.className = "field-input";
    newPassIn.type = "password";

    const confPassLbl = document.createElement("label");
    confPassLbl.className = "field-label";
    confPassLbl.textContent = t("confirmPassLabel");

    const confPassIn = document.createElement("input");
    confPassIn.className = "field-input";
    confPassIn.type = "password";

    const resetBtn = document.createElement("button");
    resetBtn.className = "btn btn-amber";
    resetBtn.style.cssText = "width:100%;padding:10px;margin-bottom:10px;";
    resetBtn.textContent = t("resetPassBtn");
    resetBtn.onclick = () => {
      const enteredEmail = emailIn.value.trim();
      const p1 = newPassIn.value;
      const p2 = confPassIn.value;

      if (!enteredEmail || !enteredEmail.includes("@")) {
        authFeedback = { type: "err", text: t("emailRequiredErr") };
        render();
        return;
      }
      if (state.auth.recoveryEmail && enteredEmail.toLowerCase() !== state.auth.recoveryEmail.toLowerCase()) {
        authFeedback = { type: "err", text: t("emailMismatchErr") };
        render();
        return;
      }
      if (!p1 || p1.length < 3) {
        authFeedback = { type: "err", text: t("passShortErr") };
        render();
        return;
      }
      if (p1 !== p2) {
        authFeedback = { type: "err", text: t("passMismatchErr") };
        render();
        return;
      }

      state.auth.recoveryEmail = enteredEmail;
      state.auth.password = p1;
      persistState(false);
      authFeedback = { type: "ok", text: t("passUpdatedOk") };
      render();
    };

    const backWrap = document.createElement("div");
    backWrap.style.textAlign = "center";

    const backBtn = document.createElement("button");
    backBtn.className = "link-btn";
    backBtn.textContent = t("backToLogin");
    backBtn.onclick = () => {
      state.authScreen = "login";
      authFeedback = { type: "", text: "" };
      persistState(false);
      render();
    };
    backWrap.appendChild(backBtn);

    card.append(h2, emailLbl, emailIn, saveEmailBtn, hr, newPassLbl, newPassIn, confPassLbl, confPassIn);

    if (authFeedback.text) {
      const msg = document.createElement("div");
      msg.className = authFeedback.type === "ok" ? "ok-text" : "err-text";
      msg.textContent = authFeedback.text;
      card.appendChild(msg);
    }

    card.append(resetBtn, backWrap);
  }

  function renderLoginScreen(root) {
    const screen = document.createElement("div");
    screen.className = "login-screen";

    const card = document.createElement("div");
    card.className = "login-card";

    const topRow = document.createElement("div");
    topRow.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;";

    const brand = document.createElement("div");
    brand.style.cssText = "font-size:13px;font-weight:800;color:#b45309;";
    brand.textContent = `${t("brand")} — ${t("branch")}`;

    const langSwitch = document.createElement("button");
    langSwitch.className = "btn btn-light";
    langSwitch.style.padding = "5px 10px";
    langSwitch.textContent = t("langBtn");
    langSwitch.onclick = () => {
      state.lang = state.lang === "ar" ? "en" : "ar";
      persistState(false);
      render();
    };

    topRow.append(brand, langSwitch);
    card.appendChild(topRow);

    if (state.authScreen === "recovery") {
      renderRecoveryView(card);
      screen.appendChild(card);
      root.appendChild(screen);
      return;
    }

    const h2 = document.createElement("h2");
    h2.style.cssText = "margin:0 0 6px;font-size:20px;";
    h2.textContent = t("loginTitle");

    const sub = document.createElement("div");
    sub.style.cssText = "font-size:13px;color:#475569;margin-bottom:16px;";
    sub.textContent = t("loginSub");

    const userInput = document.createElement("input");
    userInput.className = "field-input";
    userInput.placeholder = t("userLabel");
    userInput.autocomplete = "username";

    const passInput = document.createElement("input");
    passInput.className = "field-input";
    passInput.type = "password";
    passInput.placeholder = t("passLabel");
    passInput.autocomplete = "current-password";

    const submitBtn = document.createElement("button");
    submitBtn.className = "btn btn-amber";
    submitBtn.style.cssText = "width:100%;padding:11px;font-size:15px;margin-bottom:12px;";
    submitBtn.textContent = t("loginBtn");

    const tryLogin = () => {
      if (userInput.value.trim() === state.auth.username && passInput.value === state.auth.password) {
        state.authenticated = true;
        authFeedback = { type: "", text: "" };
        persistState(false);
        render();
      } else {
        authFeedback = { type: "err", text: t("loginErr") };
        render();
      }
    };

    submitBtn.onclick = tryLogin;
    passInput.onkeydown = (e) => {
      if (e.key === "Enter") tryLogin();
    };

    const forgotWrap = document.createElement("div");
    forgotWrap.style.textAlign = "center";

    const forgotBtn = document.createElement("button");
    forgotBtn.className = "link-btn";
    forgotBtn.textContent = t("forgotBtn");
    forgotBtn.onclick = () => {
      state.authScreen = "recovery";
      authFeedback = { type: "", text: "" };
      persistState(false);
      render();
    };
    forgotWrap.appendChild(forgotBtn);

    card.append(h2, sub, userInput, passInput);
    if (authFeedback.text) {
      const err = document.createElement("div");
      err.className = authFeedback.type === "ok" ? "ok-text" : "err-text";
      err.textContent = authFeedback.text;
      card.appendChild(err);
    }
    card.append(submitBtn, forgotWrap);
    screen.appendChild(card);
    root.appendChild(screen);
  }

  // =====================================================================
  // محتوى النوافذ المنبثقة (قابلة للتصغير والإغلاق)
  // =====================================================================

  function buildModuleContent(modId, target) {
    const curr = currencyText();

    if (modId === "reports") {
      const cashTotal = state.sales.filter((s) => s.method === "cash").reduce((a, b) => a + (Number(b.total) || 0), 0);
      const cardTotal = state.sales.filter((s) => s.method === "card").reduce((a, b) => a + (Number(b.total) || 0), 0);
      const expTotal = state.expenses.reduce((a, b) => a + (Number(b.amount) || 0), 0);
      const allSales = cashTotal + cardTotal;
      const netCash = cashTotal - expTotal;

      const row = document.createElement("div");
      row.className = "stats-row";

      [
        [t("totalSales"), `${allSales.toFixed(2)} ${curr}`],
        [t("cashSales"), `${cashTotal.toFixed(2)} ${curr}`],
        [t("cardSales"), `${cardTotal.toFixed(2)} ${curr}`],
        [t("totalExpenses"), `${expTotal.toFixed(2)} ${curr}`],
        [t("netCash"), `${netCash.toFixed(2)} ${curr}`]
      ].forEach(([k, v]) => {
        const c = document.createElement("div");
        c.className = "stat-card";
        const l = document.createElement("div");
        l.className = "stat-lbl";
        l.textContent = k;
        const val = document.createElement("div");
        val.className = "stat-val";
        val.textContent = v;
        c.append(l, val);
        row.appendChild(c);
      });
      target.appendChild(row);
      return;
    }

    if (modId === "expenses") {
      const comp = document.createElement("input");
      comp.className = "field-input";
      comp.placeholder = t("company");

      const inv = document.createElement("input");
      inv.className = "field-input";
      inv.placeholder = t("invoiceNo");

      const amt = document.createElement("input");
      amt.className = "field-input";
      amt.type = "number";
      amt.step = "0.01";
      amt.placeholder = t("amount");

      const addBtn = document.createElement("button");
      addBtn.className = "btn btn-amber";
      addBtn.textContent = t("addExpense");
      addBtn.onclick = () => {
        const num = parseFloat(amt.value);
        if (!comp.value.trim() || Number.isNaN(num) || num <= 0) return;
        state.expenses.unshift({
          id: "EXP-" + String(Date.now()).slice(-5),
          company: comp.value.trim(),
          invoiceNo: inv.value.trim() || "-",
          amount: num,
          createdAt: new Date().toISOString()
        });
        comp.value = "";
        inv.value = "";
        amt.value = "";
        persistState();
        render();
      };

      target.append(comp, inv, amt, addBtn);

      if (state.expenses.length) {
        const tbl = document.createElement("table");
        tbl.className = "data-tbl";
        tbl.innerHTML = `<thead><tr><th>${t("company")}</th><th>${t("invoiceNo")}</th><th>${t("amount")}</th></tr></thead><tbody>${state.expenses
          .map((e) => `<tr><td>${e.company}</td><td>${e.invoiceNo}</td><td>${Number(e.amount).toFixed(2)} ${curr}</td></tr>`)
          .join("")}</tbody>`;
        target.appendChild(tbl);
      }
      return;
    }

    if (modId === "managerWaiter") {
      const bar = document.createElement("div");
      bar.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;";

      const bMgr = document.createElement("button");
      bMgr.className = "cat-chip" + (state.specialType === "manager" ? " active" : "");
      bMgr.textContent = t("managerMode");
      bMgr.onclick = () => {
        state.specialType = "manager";
        persistState(false);
        render();
      };

      const bWtr = document.createElement("button");
      bWtr.className = "cat-chip" + (state.specialType === "waiter" ? " active" : "");
      bWtr.textContent = t("waiterMode");
      bWtr.onclick = () => {
        state.specialType = "waiter";
        persistState(false);
        render();
      };

      const bSub = document.createElement("button");
      bSub.className = "btn btn-green";
      bSub.textContent = `${t("submitSpecial")} (${cartTotal().toFixed(2)} ${curr})`;
      bSub.onclick = submitSpecial;

      bar.append(bMgr, bWtr, bSub);
      target.appendChild(bar);

      if (state.specialLogs.length) {
        const tbl = document.createElement("table");
        tbl.className = "data-tbl";
        tbl.innerHTML = `<thead><tr><th>#</th><th>Mode</th><th>${t("total")}</th></tr></thead><tbody>${state.specialLogs
          .map((s) => `<tr><td>${s.id}</td><td>${s.type === "manager" ? t("managerMode") : t("waiterMode")}</td><td>${Number(s.total).toFixed(2)} ${curr}</td></tr>`)
          .join("")}</tbody>`;
        target.appendChild(tbl);
      }
      return;
    }

    if (modId === "tables") {
      const inp = document.createElement("input");
      inp.className = "field-input";
      inp.placeholder = t("tablePh");

      const addBtn = document.createElement("button");
      addBtn.className = "btn btn-amber";
      addBtn.style.marginBottom = "12px";
      addBtn.textContent = t("addTable");
      addBtn.onclick = () => {
        const clean = inp.value.trim();
        if (!clean || state.tables.includes(clean)) return;
        state.tables.push(clean);
        state.selectedTable = clean;
        inp.value = "";
        persistState();
        render();
      };

      target.append(inp, addBtn);

      const list = document.createElement("div");
      list.className = "cat-list";
      state.tables.forEach((tblName) => {
        const chip = document.createElement("button");
        chip.className = "cat-chip" + (state.selectedTable === tblName ? " active" : "");
        chip.textContent = tblName;
        chip.onclick = () => {
          state.selectedTable = tblName;
          persistState(false);
          closeModuleWindow("tables");
        };
        list.appendChild(chip);
      });
      target.appendChild(list);
      return;
    }

    if (modId === "chart") {
      const cashSum = state.sales.filter((s) => s.method === "cash").reduce((a, b) => a + (Number(b.total) || 0), 0);
      const cardSum = state.sales.filter((s) => s.method === "card").reduce((a, b) => a + (Number(b.total) || 0), 0);
      const expSum = state.expenses.reduce((a, b) => a + (Number(b.amount) || 0), 0);

      const canvas = document.createElement("canvas");
      canvas.width = 640;
      canvas.height = 260;
      canvas.style.cssText = "width:100%;height:auto;background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;";

      const ctx = canvas.getContext("2d");
      const bars = [
        { label: t("cashSales"), val: cashSum, color: "#15803d" },
        { label: t("cardSales"), val: cardSum, color: "#1d4ed8" },
        { label: t("totalExpenses"), val: expSum, color: "#b91c1c" }
      ];
      const maxVal = Math.max(100, ...bars.map((b) => b.val));

      bars.forEach((b, idx) => {
        const x = 75 + idx * 180;
        const h = Math.round((b.val / maxVal) * 145);
        const y = 205 - h;
        ctx.fillStyle = b.color;
        ctx.fillRect(x, y, 95, h);
        ctx.fillStyle = "#0f172a";
        ctx.font = "bold 13px sans-serif";
        ctx.fillText(b.val.toFixed(1), x + 12, y - 8);
        ctx.fillText(b.label, x, 228);
      });

      target.appendChild(canvas);
    }
  }

  function renderFloatingWindows(container) {
    MODULES.forEach((mod) => {
      const winState = state.windows[mod.id];
      if (!winState || !winState.open || winState.minimized) return;

      const overlay = document.createElement("div");
      overlay.className = "modal-overlay";

      const box = document.createElement("div");
      box.className = "modal-box";

      const head = document.createElement("div");
      head.className = "modal-head";

      const title = document.createElement("div");
      title.className = "modal-title";
      title.textContent = moduleText(mod);

      const winBtns = document.createElement("div");
      winBtns.className = "modal-win-btns";

      const minBtn = document.createElement("button");
      minBtn.className = "win-btn";
      minBtn.textContent = `− ${t("minimize")}`;
      minBtn.onclick = () => minimizeModuleWindow(mod.id);

      const clsBtn = document.createElement("button");
      clsBtn.className = "win-btn close";
      clsBtn.textContent = `✕ ${t("close")}`;
      clsBtn.onclick = () => closeModuleWindow(mod.id);

      winBtns.append(minBtn, clsBtn);
      head.append(title, winBtns);

      const body = document.createElement("div");
      body.className = "modal-body";
      buildModuleContent(mod.id, body);

      box.append(head, body);
      overlay.appendChild(box);
      container.appendChild(overlay);
    });
  }

  function renderActionDialog(container) {
    if (!dialog) return;

    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";

    const box = document.createElement("div");
    box.className = "modal-box narrow";

    const head = document.createElement("div");
    head.className = "modal-head";

    const title = document.createElement("div");
    title.className = "modal-title";

    const clsBtn = document.createElement("button");
    clsBtn.className = "win-btn close";
    clsBtn.textContent = "✕";
    clsBtn.onclick = () => {
      dialog = null;
      render();
    };

    head.append(title, clsBtn);

    const body = document.createElement("div");
    body.className = "modal-body";

    const cancelBtn = document.createElement("button");
    cancelBtn.className = "btn btn-light";
    cancelBtn.textContent = t("cancel");
    cancelBtn.onclick = () => {
      dialog = null;
      render();
    };

    const saveBtn = document.createElement("button");
    saveBtn.className = "btn btn-amber";
    saveBtn.textContent = t("save");

    const foot = document.createElement("div");
    foot.style.cssText = "display:flex;justify-content:flex-end;gap:8px;margin-top:8px;";
    foot.append(cancelBtn, saveBtn);

    if (dialog.mode === "addCategory") {
      title.textContent = t("addCat");
      const ar = document.createElement("input");
      ar.className = "field-input";
      ar.placeholder = t("catAr");

      const en = document.createElement("input");
      en.className = "field-input";
      en.placeholder = t("catEn");

      saveBtn.onclick = () => {
        const cleanAr = ar.value.trim();
        if (!cleanAr) return;
        const created = { id: "c_" + Date.now(), ar: cleanAr, en: en.value.trim() || cleanAr };
        state.categories.push(created);
        state.selectedCategoryId = created.id;
        dialog = null;
        persistState();
        render();
      };

      body.append(ar, en, foot);
    } else if (dialog.mode === "addItem") {
      title.textContent = t("addItem");
      const ar = document.createElement("input");
      ar.className = "field-input";
      ar.placeholder = t("itemAr");

      const en = document.createElement("input");
      en.className = "field-input";
      en.placeholder = t("itemEn");

      const pr = document.createElement("input");
      pr.className = "field-input";
      pr.type = "number";
      pr.step = "0.01";
      pr.placeholder = t("itemPrice");

      saveBtn.onclick = () => {
        const cleanAr = ar.value.trim();
        const price = parseFloat(pr.value);
        if (!cleanAr || Number.isNaN(price) || price < 0) return;
        state.items.push({
          id: "p_" + Date.now(),
          catId: state.selectedCategoryId,
          ar: cleanAr,
          en: en.value.trim() || cleanAr,
          price
        });
        dialog = null;
        persistState();
        render();
      };

      body.append(ar, en, pr, foot);
    } else if (dialog.mode === "editItem") {
      const target = dialog.item;
      title.textContent = t("editItemTitle");

      const ar = document.createElement("input");
      ar.className = "field-input";
      ar.value = target.ar || "";
      ar.placeholder = t("itemAr");

      const en = document.createElement("input");
      en.className = "field-input";
      en.value = target.en || "";
      en.placeholder = t("itemEn");

      const pr = document.createElement("input");
      pr.className = "field-input";
      pr.type = "number";
      pr.step = "0.01";
      pr.value = String(target.price ?? 0);
      pr.placeholder = t("itemPrice");

      saveBtn.onclick = () => {
        const itemRef = state.items.find((x) => x.id === target.id);
        if (itemRef) {
          const price = parseFloat(pr.value);
          itemRef.ar = ar.value.trim() || itemRef.ar;
          itemRef.en = en.value.trim() || itemRef.en;
          if (!Number.isNaN(price) && price >= 0) itemRef.price = price;
        }
        dialog = null;
        persistState();
        render();
      };

      body.append(ar, en, pr, foot);
    }

    box.append(head, body);
    overlay.appendChild(box);
    container.appendChild(overlay);
  }

  // =====================================================================
  // الواجهة الرئيسية للكاشير
  // =====================================================================

  function render() {
    applyStyles();
    document.documentElement.lang = state.lang;
    document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

    let root = document.getElementById("app");
    if (!root) {
      root = document.createElement("div");
      root.id = "app";
      document.body.appendChild(root);
    }
    root.innerHTML = "";

    if (!state.authenticated) {
      renderLoginScreen(root);
      return;
    }

    const wrap = document.createElement("div");
    wrap.className = "pos-wrap";

    const header = document.createElement("div");
    header.className = "pos-header";

    const brandGroup = document.createElement("div");
    brandGroup.className = "pos-brand-group";

    const cloudBadge = document.createElement("span");
    cloudBadge.className = "pos-cloud";
    cloudBadge.textContent = cloudConnected ? t("cloudOnline") : t("cloudLocal");

    const brandTitle = document.createElement("span");
    brandTitle.className = "pos-title";
    brandTitle.textContent = t("brand");

    const branchSub = document.createElement("span");
    branchSub.className = "pos-sub";
    branchSub.textContent = `${t("branch")} • ${state.selectedTable}`;

    brandGroup.append(cloudBadge, brandTitle, branchSub);

    const topActions = document.createElement("div");
    topActions.className = "pos-actions-top";

    const lockBtn = document.createElement("button");
    lockBtn.className = "btn btn-dark";
    lockBtn.textContent = t("lockBtn");
    lockBtn.onclick = () => {
      state.authenticated = false;
      state.authScreen = "login";
      authFeedback = { type: "", text: "" };
      persistState(false);
      render();
    };

    const langBtn = document.createElement("button");
    langBtn.className = "btn btn-blue";
    langBtn.textContent = t("langBtn");
    langBtn.onclick = () => {
      state.lang = state.lang === "ar" ? "en" : "ar";
      persistState();
      render();
    };

    topActions.append(lockBtn, langBtn);
    header.append(brandGroup, topActions);
    wrap.appendChild(header);

    const nav = document.createElement("div");
    nav.className = "pos-nav";

    const homeBtn = document.createElement("button");
    homeBtn.className = "btn btn-amber";
    homeBtn.textContent = t("cashierHome");
    homeBtn.onclick = () => {
      Object.keys(state.windows).forEach((k) => {
        if (state.windows[k].open) state.windows[k].minimized = true;
      });
      render();
    };
    nav.appendChild(homeBtn);

    MODULES.forEach((mod) => {
      const btn = document.createElement("button");
      btn.className = "btn btn-light";
      btn.textContent = moduleText(mod);
      btn.onclick = () => openModuleWindow(mod.id);
      nav.appendChild(btn);
    });

    wrap.appendChild(nav);

    const main = document.createElement("div");
    main.className = "pos-main";

    const grid = document.createElement("div");
    grid.className = "pos-grid";

    const leftPanel = document.createElement("div");
    leftPanel.className = "panel";

    const ticketHead = document.createElement("div");
    ticketHead.className = "panel-head";
    ticketHead.textContent = `${t("ticketTitle")} (${state.selectedTable}) | ${t("items")}: ${state.cart.length} | ${t("qty")}: ${cartQty()}`;
    leftPanel.appendChild(ticketHead);

    const ticketList = document.createElement("div");
    ticketList.className = "ticket-list";

    if (!state.cart.length) {
      const empty = document.createElement("div");
      empty.style.cssText = "text-align:center;padding:32px 10px;color:#64748b;font-weight:700;";
      empty.textContent = t("emptyTicket");
      ticketList.appendChild(empty);
    } else {
      state.cart.forEach((row, idx) => {
        const lineSum = ((Number(row.price) || 0) * (Number(row.qty) || 1)).toFixed(2);
        const itemRow = document.createElement("div");
        itemRow.className = "ticket-row";

        const info = document.createElement("div");
        const nm = document.createElement("div");
        nm.style.fontWeight = "800";
        nm.textContent = state.lang === "en" ? row.en || row.ar : row.ar || row.en;

        const pr = document.createElement("div");
        pr.style.cssText = "font-size:12px;color:#475569;";
        pr.textContent = `${Number(row.price).toFixed(2)} × ${row.qty} = ${lineSum}`;

        info.append(nm, pr);

        const qBox = document.createElement("div");
        qBox.className = "qty-box";

        const minus = document.createElement("button");
        minus.className = "qty-btn";
        minus.textContent = "-";
        minus.onclick = () => changeQty(idx, -1);

        const qNum = document.createElement("span");
        qNum.style.fontWeight = "800";
        qNum.textContent = String(row.qty);

        const plus = document.createElement("button");
        plus.className = "qty-btn";
        plus.textContent = "+";
        plus.onclick = () => changeQty(idx, 1);

        qBox.append(minus, qNum, plus);
        itemRow.append(info, qBox);
        ticketList.appendChild(itemRow);
      });
    }
    leftPanel.appendChild(ticketList);

    const payZone = document.createElement("div");
    payZone.className = "pay-zone";

    const curr = currencyText();
    const totalVal = cartTotal();
    const tenderedVal = Number(state.tendered) || 0;
    const changeVal = Math.max(0, tenderedVal - totalVal);

    const totalLine = document.createElement("div");
    totalLine.className = "total-row";
    totalLine.textContent = `${t("total")}: ${totalVal.toFixed(2)} ${curr}`;
    payZone.appendChild(totalLine);

    const calcLine = document.createElement("div");
    calcLine.className = "calc-meta";
    calcLine.textContent = `${t("tendered")}: ${tenderedVal.toFixed(2)}  |  ${t("change")}: ${changeVal.toFixed(2)}`;
    payZone.appendChild(calcLine);

    const denomGrid = document.createElement("div");
    denomGrid.className = "denom-grid";
    [50, 100, 200, 500].forEach((dVal) => {
      const db = document.createElement("button");
      db.className = "denom-btn";
      db.textContent = `+${dVal}`;
      db.onclick = () => addCashDenom(dVal);
      denomGrid.appendChild(db);
    });
    payZone.appendChild(denomGrid);

    const payGrid = document.createElement("div");
    payGrid.className = "pay-grid";

    const cashBtn = document.createElement("button");
    cashBtn.className = "pay-cash";
    cashBtn.textContent = t("cashPay");
    cashBtn.onclick = () => checkout("cash");

    const cardBtn = document.createElement("button");
    cardBtn.className = "pay-card";
    cardBtn.textContent = t("cardPay");
    cardBtn.onclick = () => checkout("card");

    payGrid.append(cashBtn, cardBtn);
    payZone.appendChild(payGrid);

    if (state.cart.length || tenderedVal > 0) {
      const clrBtn = document.createElement("button");
      clrBtn.className = "btn btn-light";
      clrBtn.style.cssText = "width:100%;margin-top:8px;";
      clrBtn.textContent = t("clear");
      clrBtn.onclick = clearTicket;
      payZone.appendChild(clrBtn);
    }

    leftPanel.appendChild(payZone);
    grid.appendChild(leftPanel);

    const rightPanel = document.createElement("div");
    rightPanel.className = "panel menu-pad";

    const menuBar = document.createElement("div");
    menuBar.className = "menu-bar";

    const tip = document.createElement("div");
    tip.style.cssText = "font-size:12px;color:#475569;font-weight:700;";
    tip.textContent = t("longPressTip");

    const addGroup = document.createElement("div");
    addGroup.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;";

    const addCatBtn = document.createElement("button");
    addCatBtn.className = "btn btn-amber";
    addCatBtn.textContent = t("addCat");
    addCatBtn.onclick = () => {
      dialog = { mode: "addCategory" };
      render();
    };

    const addItemBtn = document.createElement("button");
    addItemBtn.className = "btn btn-dark";
    addItemBtn.textContent = t("addItem");
    addItemBtn.onclick = () => {
      dialog = { mode: "addItem" };
      render();
    };

    addGroup.append(addCatBtn, addItemBtn);
    menuBar.append(tip, addGroup);
    rightPanel.appendChild(menuBar);

    const catList = document.createElement("div");
    catList.className = "cat-list";
    state.categories.forEach((cat) => {
      const chip = document.createElement("button");
      chip.className = "cat-chip" + (state.selectedCategoryId === cat.id ? " active" : "");
      chip.textContent = catText(cat);
      chip.onclick = () => {
        state.selectedCategoryId = cat.id;
        persistState(false);
        render();
      };
      catList.appendChild(chip);
    });
    rightPanel.appendChild(catList);

    const itemsGrid = document.createElement("div");
    itemsGrid.className = "items-grid";

    state.items
      .filter((it) => it.catId === state.selectedCategoryId)
      .forEach((item) => {
        const tile = document.createElement("div");
        tile.className = "item-tile";

        const nameEl = document.createElement("div");
        nameEl.className = "item-tile-name";
        nameEl.textContent = itemText(item);

        const priceEl = document.createElement("div");
        priceEl.className = "item-tile-price";
        priceEl.textContent = `${Number(item.price).toFixed(2)} ${curr}`;

        tile.append(nameEl, priceEl);

        let longFired = false;
        bindLongPress(tile, () => {
          longFired = true;
          dialog = { mode: "editItem", item };
          render();
        });

        tile.onclick = () => {
          if (longFired) {
            longFired = false;
            return;
          }
          addToCart(item.id);
        };

        itemsGrid.appendChild(tile);
      });

    rightPanel.appendChild(itemsGrid);
    grid.appendChild(rightPanel);
    main.appendChild(grid);
    wrap.appendChild(main);

    const minimizedMods = MODULES.filter((m) => state.windows[m.id]?.open && state.windows[m.id]?.minimized);
    if (minimizedMods.length) {
      const dock = document.createElement("div");
      dock.className = "minimized-dock";

      const lbl = document.createElement("span");
      lbl.style.cssText = "font-size:12px;font-weight:800;color:#334155;";
      lbl.textContent = t("minimizedBar");
      dock.appendChild(lbl);

      minimizedMods.forEach((m) => {
        const openBtn = document.createElement("button");
        openBtn.className = "btn btn-dark";
        openBtn.textContent = `${moduleText(m)} (${t("restore")})`;
        openBtn.onclick = () => openModuleWindow(m.id);
        dock.appendChild(openBtn);
      });

      wrap.appendChild(dock);
    }

    renderFloatingWindows(wrap);
    renderActionDialog(wrap);
    root.appendChild(wrap);
  }

  initCloudSync();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();
