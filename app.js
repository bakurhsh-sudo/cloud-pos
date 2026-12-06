(function () {
  "use strict";

  const STORAGE_KEY = "najmat_dimashq_pos_hossam_v4";

  const DEFAULT_AUTH = {
    username: "Hossam",
    password: "12345",
    recoveryEmail: ""
  };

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
    brandAr: "نجمة دمشق",
    brandEn: "DAMASCUS STAR",
    branchAr: "فرع المنتزه",
    branchEn: "Al Muntazah Branch",
    phones: "هاتف 44255336-44355227",
    currencyAr: "ر.ق",
    currencyEn: "QAR",
    welcomeAr: "اهلا وسهلا بكم",
    welcomeEn: "Welcome"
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
    { id: "i_fal", catId: "snacks", ar: "فلافل 3 حبات", en: "Falafel 3 Pieces", price: 1 },
    { id: "i_pot", catId: "snacks", ar: "بطاطا شيبس كبير", en: "Large Potato Chips", price: 10 },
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
      lockBtn: "قفل الدخول",
      unlockedBadge: "تم التحقق: Hossam",
      lockedBadge: "مقفل — أدخل البيانات بالأسفل",
      authFooterTitle: "تسجيل الدخول وإدارة كلمة السر والإيميل",
      authFooterSub: "اسم المستخدم: Hossam — كلمة المرور: 12345",
      userLabel: "اسم المستخدم",
      passLabel: "كلمة المرور",
      loginBtn: "فتح / تأكيد الدخول",
      forgotBtn: "نسيت كلمة السر / إضافة إيميل",
      backToLogin: "العودة لحقول الدخول",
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
      passUpdatedOk: "تم تحديث كلمة السر بنجاح.",
      loginOk: "تم تسجيل الدخول بنجاح بحساب Hossam.",
      loginErr: "اسم المستخدم أو كلمة المرور غير صحيحة (الافتراضي: Hossam / 12345).",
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
      lockBtn: "Lock Auth",
      unlockedBadge: "Verified: Hossam",
      lockedBadge: "Locked — Enter credentials below",
      authFooterTitle: "Sign In, Password & Recovery Email",
      authFooterSub: "Default User: Hossam — Password: 12345",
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
      passUpdatedOk: "Password updated successfully.",
      loginOk: "Signed in successfully as Hossam.",
      loginErr: "Invalid username or password (Default: Hossam / 12345).",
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
      selectedTable: "Takeaway",
      specialType: "manager",
      tendered: 0,
      categories: DEFAULT_CATEGORIES.map((c) => ({ ...c })),
      items: DEFAULT_ITEMS.map((i) => ({ ...i })),
      cart: [],
      tables: ["Takeaway", "T-01", "T-02", "T-03", "T-04", "T-05", "T-06"],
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
  // طباعة الفاتورة عبر Rawbt بالتصميم المطلوب (صورة + احتياطي نصي)
  // =====================================================================

  function formatReceiptDateTime(iso) {
    const d = iso ? new Date(iso) : new Date();
    const valid = !Number.isNaN(d.getTime()) ? d : new Date();
    const dd = String(valid.getDate()).padStart(2, "0");
    const mm = String(valid.getMonth() + 1).padStart(2, "0");
    const yyyy = valid.getFullYear();
    const hh = String(valid.getHours()).padStart(2, "0");
    const min = String(valid.getMinutes()).padStart(2, "0");
    return {
      dateStr: `${dd}/${mm}/${yyyy}`,
      timeStr: `${hh}:${min}`
    };
  }

  function wrapCanvasText(ctx, text, maxWidth) {
    if (!text) return [];
    const words = String(text).split(/\s+/);
    const lines = [];
    let current = "";
    for (const w of words) {
      const test = current ? `${current} ${w}` : w;
      if (ctx.measureText(test).width <= maxWidth) {
        current = test;
      } else {
        if (current) lines.push(current);
        current = w;
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  function renderReceiptToCanvas(order) {
    const width = 576;
    const padX = 20;
    const contentW = width - padX * 2;
    const items = order.items || [];
    const total = Number(order.total) || 0;
    const qtySum = items.reduce((a, b) => a + (Number(b.qty) || 1), 0);
    const { dateStr, timeStr } = formatReceiptDateTime(order.createdAt);
    const cashierName = state.auth?.username ? String(state.auth.username).toLowerCase() : "hossam";
    const isTakeaway = !order.table || order.table === "Takeaway";
    const orderTypeLabel = isTakeaway ? "سفري / Takeaway" : `طاولة / ${order.table}`;
    const payLabel =
      order.method === "card"
        ? "بطاقة / Card"
        : order.method === "manager"
        ? "المدير / Manager"
        : order.method === "waiter"
        ? "ويتري / Waiter"
        : "نقدا / Cash";

    const measureCanvas = document.createElement("canvas");
    const mctx = measureCanvas.getContext("2d");

    const colTotalW = 92;
    const colPriceW = 92;
    const colQtyW = 72;
    const colItemW = contentW - (colTotalW + colPriceW + colQtyW);

    let itemsHeight = 0;
    const preparedItems = items.map((row) => {
      const qty = Number(row.qty) || 1;
      const price = Number(row.price) || 0;
      const lineTotal = qty * price;
      mctx.font = "bold 17px Tahoma, Arial, sans-serif";
      const arLines = row.ar ? wrapCanvasText(mctx, row.ar, colItemW - 16) : [];
      mctx.font = "15px Tahoma, Arial, sans-serif";
      const enLines = row.en ? wrapCanvasText(mctx, row.en, colItemW - 16) : [];
      const rowH = Math.max(54, (arLines.length + enLines.length) * 22 + 16);
      itemsHeight += rowH;
      return {
        qty,
        price,
        lineTotal,
        arLines,
        enLines,
        rowH
      };
    });

    const totalHeight = 430 + itemsHeight;
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = totalHeight;
    const ctx = canvas.getContext("2d");

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, width, totalHeight);
    ctx.fillStyle = "#111111";

    let y = 36;

    ctx.textAlign = "center";
    ctx.font = "bold 28px Tahoma, Arial, sans-serif";
    ctx.fillText(RECEIPT_META.brandAr, width / 2, y);
    y += 26;

    ctx.font = "bold 18px Tahoma, Arial, sans-serif";
    ctx.fillText(RECEIPT_META.brandEn, width / 2, y);
    y += 18;

    const drawDashed = (yy) => {
      ctx.save();
      ctx.setLineDash([5, 5]);
      ctx.strokeStyle = "#222222";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(padX, yy);
      ctx.lineTo(width - padX, yy);
      ctx.stroke();
      ctx.restore();
    };

    drawDashed(y);
    y += 26;

    const cleanInv = `#${String(order.id || "").replace(/^(ND-|MGR-|WTR-)/, "")}`;
    ctx.font = "bold 19px Tahoma, Arial, sans-serif";

    ctx.textAlign = "left";
    ctx.fillText(cleanInv, padX, y);
    ctx.textAlign = "right";
    ctx.fillText("فاتورة / Invoice", width - padX, y);
    y += 28;

    ctx.textAlign = "left";
    ctx.fillText(dateStr, padX, y);
    ctx.textAlign = "right";
    ctx.fillText("التاريخ / Date", width - padX, y);
    y += 28;

    ctx.textAlign = "left";
    ctx.fillText(timeStr, padX, y);
    ctx.textAlign = "right";
    ctx.fillText("الوقت / Time", width - padX, y);
    y += 28;

    ctx.textAlign = "left";
    ctx.fillText(cashierName, padX, y);
    ctx.textAlign = "right";
    ctx.fillText(orderTypeLabel, width - padX, y);
    y += 16;

    drawDashed(y);
    y += 12;

    const xTotal = padX;
    const xPrice = xTotal + colTotalW;
    const xItem = xPrice + colPriceW;
    const xQty = xItem + colItemW;

    const headH = 52;
    ctx.strokeStyle = "#111111";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(padX, y, contentW, headH);

    [xPrice, xItem, xQty].forEach((xx) => {
      ctx.beginPath();
      ctx.moveTo(xx, y);
      ctx.lineTo(xx, y + headH);
      ctx.stroke();
    });

    ctx.font = "bold 16px Tahoma, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("المجموع", xTotal + colTotalW / 2, y + 21);
    ctx.fillText("Total", xTotal + colTotalW / 2, y + 43);

    ctx.fillText("السعر", xPrice + colPriceW / 2, y + 21);
    ctx.fillText("Price", xPrice + colPriceW / 2, y + 43);

    ctx.fillText("الصنف", xItem + colItemW / 2, y + 21);
    ctx.fillText("Item", xItem + colItemW / 2, y + 43);

    ctx.fillText("الكمية", xQty + colQtyW / 2, y + 21);
    ctx.fillText("Qty", xQty + colQtyW / 2, y + 43);

    y += headH;

    preparedItems.forEach((it) => {
      ctx.strokeRect(padX, y, contentW, it.rowH);
      [xPrice, xItem, xQty].forEach((xx) => {
        ctx.beginPath();
        ctx.moveTo(xx, y);
        ctx.lineTo(xx, y + it.rowH);
        ctx.stroke();
      });

      ctx.font = "bold 17px Tahoma, Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(it.lineTotal.toFixed(2), xTotal + colTotalW / 2, y + it.rowH / 2 + 6);
      ctx.fillText(it.price.toFixed(2), xPrice + colPriceW / 2, y + it.rowH / 2 + 6);
      ctx.fillText(String(it.qty), xQty + colQtyW / 2, y + it.rowH / 2 + 6);

      ctx.textAlign = "right";
      let textY = y + 22;
      it.arLines.forEach((line) => {
        ctx.font = "bold 17px Tahoma, Arial, sans-serif";
        ctx.fillText(line, xItem + colItemW - 8, textY);
        textY += 22;
      });
      it.enLines.forEach((line) => {
        ctx.font = "15px Tahoma, Arial, sans-serif";
        ctx.fillText(line, xItem + colItemW - 8, textY);
        textY += 20;
      });

      y += it.rowH;
    });

    y += 14;
    drawDashed(y);
    y += 26;

    ctx.font = "bold 18px Tahoma, Arial, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(String(items.length), padX + 6, y);
    ctx.textAlign = "right";
    ctx.fillText("عدد الأصناف / Items", width - padX, y);
    y += 28;

    ctx.textAlign = "left";
    ctx.fillText(String(qtySum), padX + 6, y);
    ctx.textAlign = "right";
    ctx.fillText("إجمالي الكميات / Qty", width - padX, y);
    y += 30;

    ctx.font = "bold 20px Tahoma, Arial, sans-serif";
    ctx.textAlign = "left";
    ctx.fillText(`${total.toFixed(2)} ${RECEIPT_META.currencyAr}`, padX + 6, y);
    ctx.textAlign = "right";
    ctx.fillText("الإجمالي / Total", width - padX, y);
    y += 24;

    ctx.font = "bold 16px Tahoma, Arial, sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(payLabel, width - padX, y);
    y += 16;

    drawDashed(y);
    y += 28;

    ctx.textAlign = "center";
    ctx.font = "bold 18px Tahoma, Arial, sans-serif";
    ctx.fillText(RECEIPT_META.welcomeAr, width / 2, y);
    y += 24;
    ctx.font = "16px Tahoma, Arial, sans-serif";
    ctx.fillText(RECEIPT_META.welcomeEn, width / 2, y);

    return canvas;
  }

  function buildReceiptTextFallback(order) {
    const { dateStr, timeStr } = formatReceiptDateTime(order.createdAt);
    const items = order.items || [];
    const total = Number(order.total) || 0;
    const qtySum = items.reduce((a, b) => a + (Number(b.qty) || 1), 0);
    const lines = [
      RECEIPT_META.brandAr,
      RECEIPT_META.brandEn,
      "--------------------------------",
      "Invoice: " + order.id,
      "Date: " + dateStr + "  Time: " + timeStr,
      "--------------------------------"
    ];
    items.forEach((r) => {
      const q = Number(r.qty) || 1;
      const p = Number(r.price) || 0;
      lines.push(q + "x " + (r.en || r.ar || "Item") + " = " + (q * p).toFixed(2) + " QAR");
    });
    lines.push(
      "--------------------------------",
      "Items: " + items.length + " | Qty: " + qtySum,
      "Total: " + total.toFixed(2) + " QAR",
      "--------------------------------",
      RECEIPT_META.welcomeEn,
      "\n\n\n"
    );
    return lines.join("\n");
  }

  function printViaRawbt(order) {
    try {
      const canvas = renderReceiptToCanvas(order);
      const dataUrl = canvas.toDataURL("image/png");
      const base64Data = dataUrl.split(",")[1] || "";
      if (base64Data) {
        const intentImg = `intent:${encodeURIComponent(base64Data)}#Intent;scheme=rawbt;package=ru.a402d.rawbtprinter;type=image/png;end;`;
        window.location.href = intentImg;
        return;
      }
    } catch (_) {}

    const text = buildReceiptTextFallback(order);
    const intentText = `intent:${encodeURIComponent(text)}#Intent;scheme=rawbt;package=ru.a402d.rawbtprinter;end;`;
    window.location.href = intentText;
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
  // الأنماط وبناء العناصر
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
      .pos-auth-pill { font-size: 12px; font-weight: 700; padding: 5px 10px; border-radius: 999px; }
      .pos-auth-pill.ok { background: #dcfce7; color: #166534; }
      .pos-auth-pill.locked { background: #fef3c7; color: #92400e; }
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
      .bottom-auth-sec {
        max-width: 1460px; width: 100%; margin: 0 auto 18px; padding: 0 14px;
      }
      .bottom-auth-card {
        background: #ffffff; border: 1px solid #cbd5e1; border-radius: 12px;
        padding: 16px; box-shadow: 0 2px 8px rgba(15,23,42,0.06);
      }
      .auth-row-grid {
        display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 10px; align-items: end;
      }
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
      .field-input { width: 100%; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 14px; }
      .stats-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px; }
      .stat-card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; }
      .stat-lbl { font-size: 12px; color: #475569; font-weight: 700; }
      .stat-val { font-size: 18px; font-weight: 800; color: #0f172a; margin-top: 4px; }
      .data-tbl { width: 100%; border-collapse: collapse; font-size: 13px; margin-top: 12px; }
      .data-tbl th, .data-tbl td { border: 1px solid #e2e8f0; padding: 8px; text-align: start; }
      .err-text { color: #b91c1c; font-size: 13px; font-weight: 700; margin-top: 8px; }
      .ok-text { color: #15803d; font-size: 13px; font-weight: 700; margin-top: 8px; }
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
      comp.style.marginBottom = "10px";
      comp.placeholder = t("company");

      const inv = document.createElement("input");
      inv.className = "field-input";
      inv.style.marginBottom = "10px";
      inv.placeholder = t("invoiceNo");

      const amt = document.createElement("input");
      amt.className = "field-input";
      amt.style.marginBottom = "10px";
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
      inp.style.marginBottom = "10px";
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
      ar.style.marginBottom = "10px";
      ar.placeholder = t("catAr");

      const en = document.createElement("input");
      en.className = "field-input";
      en.style.marginBottom = "10px";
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
      ar.style.marginBottom = "10px";
      ar.placeholder = t("itemAr");

      const en = document.createElement("input");
      en.className = "field-input";
      en.style.marginBottom = "10px";
      en.placeholder = t("itemEn");

      const pr = document.createElement("input");
      pr.className = "field-input";
      pr.style.marginBottom = "10px";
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
      ar.style.marginBottom = "10px";
      ar.value = target.ar || "";
      ar.placeholder = t("itemAr");

      const en = document.createElement("input");
      en.className = "field-input";
      en.style.marginBottom = "10px";
      en.value = target.en || "";
      en.placeholder = t("itemEn");

      const pr = document.createElement("input");
      pr.className = "field-input";
      pr.style.marginBottom = "10px";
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

  function renderBottomAuthSection(wrap) {
    const sec = document.createElement("div");
    sec.className = "bottom-auth-sec";

    const card = document.createElement("div");
    card.className = "bottom-auth-card";

    const headRow = document.createElement("div");
    headRow.style.cssText = "display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;";

    const titleBox = document.createElement("div");
    const h = document.createElement("div");
    h.style.cssText = "font-size:15px;font-weight:800;color:#0f172a;";
    h.textContent = state.authScreen === "recovery" ? t("recoveryTitle") : t("authFooterTitle");

    const s = document.createElement("div");
    s.style.cssText = "font-size:12px;color:#475569;font-weight:600;";
    s.textContent = t("authFooterSub");

    titleBox.append(h, s);

    const toggleModeBtn = document.createElement("button");
    toggleModeBtn.className = "link-btn";
    toggleModeBtn.textContent = state.authScreen === "recovery" ? t("backToLogin") : t("forgotBtn");
    toggleModeBtn.onclick = () => {
      state.authScreen = state.authScreen === "recovery" ? "login" : "recovery";
      authFeedback = { type: "", text: "" };
      persistState(false);
      render();
    };

    headRow.append(titleBox, toggleModeBtn);
    card.appendChild(headRow);

    if (state.authScreen === "recovery") {
      const grid = document.createElement("div");
      grid.className = "auth-row-grid";

      const emailWrap = document.createElement("div");
      const emailLbl = document.createElement("label");
      emailLbl.className = "field-label";
      emailLbl.textContent = t("emailLabel");
      const emailIn = document.createElement("input");
      emailIn.className = "field-input";
      emailIn.type = "email";
      emailIn.placeholder = t("emailPlaceholder");
      emailIn.value = state.auth.recoveryEmail || "";
      emailWrap.append(emailLbl, emailIn);

      const p1Wrap = document.createElement("div");
      const p1Lbl = document.createElement("label");
      p1Lbl.className = "field-label";
      p1Lbl.textContent = t("newPassLabel");
      const p1In = document.createElement("input");
      p1In.className = "field-input";
      p1In.type = "password";
      p1Wrap.append(p1Lbl, p1In);

      const p2Wrap = document.createElement("div");
      const p2Lbl = document.createElement("label");
      p2Lbl.className = "field-label";
      p2Lbl.textContent = t("confirmPassLabel");
      const p2In = document.createElement("input");
      p2In.className = "field-input";
      p2In.type = "password";
      p2Wrap.append(p2Lbl, p2In);

      const btnsWrap = document.createElement("div");
      btnsWrap.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;";

      const saveEmBtn = document.createElement("button");
      saveEmBtn.className = "btn btn-blue";
      saveEmBtn.textContent = t("saveEmailBtn");
      saveEmBtn.onclick = () => {
        const cleanEm = emailIn.value.trim();
        if (!cleanEm || !cleanEm.includes("@")) {
          authFeedback = { type: "err", text: t("emailRequiredErr") };
          render();
          return;
        }
        state.auth.recoveryEmail = cleanEm;
        persistState(false);
        authFeedback = { type: "ok", text: t("emailSavedOk") };
        render();
      };

      const updPassBtn = document.createElement("button");
      updPassBtn.className = "btn btn-amber";
      updPassBtn.textContent = t("resetPassBtn");
      updPassBtn.onclick = () => {
        const cleanEm = emailIn.value.trim();
        const pass1 = p1In.value;
        const pass2 = p2In.value;
        if (!cleanEm || !cleanEm.includes("@")) {
          authFeedback = { type: "err", text: t("emailRequiredErr") };
          render();
          return;
        }
        if (state.auth.recoveryEmail && cleanEm.toLowerCase() !== state.auth.recoveryEmail.toLowerCase()) {
          authFeedback = { type: "err", text: t("emailMismatchErr") };
          render();
          return;
        }
        if (!pass1 || pass1.length < 3) {
          authFeedback = { type: "err", text: t("passShortErr") };
          render();
          return;
        }
        if (pass1 !== pass2) {
          authFeedback = { type: "err", text: t("passMismatchErr") };
          render();
          return;
        }
        state.auth.recoveryEmail = cleanEm;
        state.auth.password = pass1;
        persistState(false);
        authFeedback = { type: "ok", text: t("passUpdatedOk") };
        render();
      };

      btnsWrap.append(saveEmBtn, updPassBtn);
      grid.append(emailWrap, p1Wrap, p2Wrap, btnsWrap);
      card.appendChild(grid);
    } else {
      const grid = document.createElement("div");
      grid.className = "auth-row-grid";

      const uWrap = document.createElement("div");
      const uLbl = document.createElement("label");
      uLbl.className = "field-label";
      uLbl.textContent = t("userLabel");
      const uIn = document.createElement("input");
      uIn.className = "field-input";
      uIn.type = "text";
      uIn.placeholder = "Hossam";
      uIn.autocomplete = "username";
      uWrap.append(uLbl, uIn);

      const pWrap = document.createElement("div");
      const pLbl = document.createElement("label");
      pLbl.className = "field-label";
      pLbl.textContent = t("passLabel");
      const pIn = document.createElement("input");
      pIn.className = "field-input";
      pIn.type = "password";
      pIn.placeholder = "12345";
      pIn.autocomplete = "current-password";
      pWrap.append(pLbl, pIn);

      const actWrap = document.createElement("div");
      const subBtn = document.createElement("button");
      subBtn.className = "btn btn-amber";
      subBtn.style.cssText = "width:100%;padding:10px;";
      subBtn.textContent = t("loginBtn");

      const runAuth = () => {
        const enteredUser = uIn.value.trim();
        const enteredPass = pIn.value.trim();
        if (
          enteredUser.toLowerCase() === String(state.auth.username).trim().toLowerCase() &&
          enteredPass === String(state.auth.password).trim()
        ) {
          state.authenticated = true;
          authFeedback = { type: "ok", text: t("loginOk") };
          persistState(false);
          render();
        } else {
          state.authenticated = false;
          authFeedback = { type: "err", text: t("loginErr") };
          render();
        }
      };

      subBtn.onclick = runAuth;
      pIn.onkeydown = (e) => {
        if (e.key === "Enter") runAuth();
      };

      actWrap.appendChild(subBtn);
      grid.append(uWrap, pWrap, actWrap);
      card.appendChild(grid);
    }

    if (authFeedback.text) {
      const fb = document.createElement("div");
      fb.className = authFeedback.type === "ok" ? "ok-text" : "err-text";
      fb.textContent = authFeedback.text;
      card.appendChild(fb);
    }

    sec.appendChild(card);
    wrap.appendChild(sec);
  }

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

    const wrap = document.createElement("div");
    wrap.className = "pos-wrap";

    const header = document.createElement("div");
    header.className = "pos-header";

    const brandGroup = document.createElement("div");
    brandGroup.className = "pos-brand-group";

    const cloudBadge = document.createElement("span");
    cloudBadge.className = "pos-cloud";
    cloudBadge.textContent = cloudConnected ? t("cloudOnline") : t("cloudLocal");

    const authPill = document.createElement("span");
    authPill.className = "pos-auth-pill " + (state.authenticated ? "ok" : "locked");
    authPill.textContent = state.authenticated ? t("unlockedBadge") : t("lockedBadge");

    const brandTitle = document.createElement("span");
    brandTitle.className = "pos-title";
    brandTitle.textContent = t("brand");

    const branchSub = document.createElement("span");
    branchSub.className = "pos-sub";
    branchSub.textContent = `${t("branch")} • ${state.selectedTable}`;

    brandGroup.append(cloudBadge, authPill, brandTitle, branchSub);

    const topActions = document.createElement("div");
    topActions.className = "pos-actions-top";

    if (state.authenticated) {
      const lockBtn = document.createElement("button");
      lockBtn.className = "btn btn-dark";
      lockBtn.textContent = t("lockBtn");
      lockBtn.onclick = () => {
        state.authenticated = false;
        authFeedback = { type: "", text: "" };
        persistState(false);
        render();
      };
      topActions.appendChild(lockBtn);
    }

    const langBtn = document.createElement("button");
    langBtn.className = "btn btn-blue";
    langBtn.textContent = t("langBtn");
    langBtn.onclick = () => {
      state.lang = state.lang === "ar" ? "en" : "ar";
      persistState();
      render();
    };

    topActions.appendChild(langBtn);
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

    renderBottomAuthSection(wrap);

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
