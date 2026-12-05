const STORAGE_KEY = "najmat_dimashq_montazah_pos_v2";
const BACKUP_EMAIL = "bakur.hsh@gmail.com";
const SYNC_CHANNEL_NAME = "najmat_dimashq_pos_sync_v1";
const AUTH_SESSION_KEY = "najmat_dimashq_auth_user_v1";
const CLOUD_DOC_PATH = "najmat_dimashq_montazah/pos_state";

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
  {
    username: "admin",
    password: "123",
    email: "bakur.hsh@gmail.com",
    nameAr: "المدير العام",
    nameEn: "Admin",
    role: "cashier"
  },
  {
    username: "cashier1",
    password: "111",
    email: "bakur.hsh@gmail.com",
    nameAr: "كاشير 1",
    nameEn: "Cashier 1",
    role: "cashier"
  },
  {
    username: "waiter1",
    password: "222",
    email: "bakur.hsh@gmail.com",
    nameAr: "ويتر 1",
    nameEn: "Waiter 1",
    role: "waiter"
  }
];

const DEFAULT_CATEGORIES = [
  { ar: "المقبلات", en: "Appetizers" },
  { ar: "السندويشات", en: "Sandwiches" },
  { ar: "الوجبات الخفيفة", en: "Snacks" },
  { ar: "المشاوي", en: "Grills" },
  { ar: "المشروبات", en: "Beverages" }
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

const POS_I18N = {
  ar: {
    posTitle: "نقطة بيع نجمة دمشق — فرع المنتزه",
    phones: "هاتف: 44355226 - 44355227",
    cloudConnected: "السحابة: متصل",
    cloudLocal: "السحابة: وضع محلي",
    loginBtn: "دخول",
    logoutBtn: "خروج",
    forgotLink: "نسيت كلمة المرور؟",
    forgotTitle: "نسيت كلمة المرور",
    forgotDesc: "أدخل اسم المستخدم أو البريد الإلكتروني لإرسال بيانات الاستعادة.",
    forgotLabel: "اسم المستخدم أو البريد الإلكتروني",
    forgotPlaceholder: "مثال: admin أو bakur.hsh@gmail.com",
    forgotSend: "إرسال للإيميل",
    cancel: "إلغاء",
    itemArPh: "اسم الصنف (عربي)",
    itemEnPh: "Item Name (EN)",
    pricePh: "السعر (ر.ق)",
    addItemBtn: "إضافة صنف",
    catArPh: "اسم القسم (عربي)",
    catEnPh: "Category Name (EN)",
    addCatBtn: "إضافة قسم",
    currentInvoice: "الفاتورة الحالية",
    paidCash: "المدفوع نقداً:",
    change: "الباقي:",
    payCash: "دفع نقداً",
    payCard: "دفع بطاقة",
    reprint: "إعادة طباعة",
    printA4: "طباعة فاتورة",
    clearTable: "تفريغ الطاولة",
    navPos: "الكاشير والطاولات",
    navReports: "التقارير",
    navChart: "الرسم البياني",
    navHosp: "الضيافة",
    navCats: "الأقسام",
    currency: "ر.ق"
  },
  en: {
    posTitle: "Najmat Dimashq POS — Al Montazah",
    phones: "Tel: 44355226 - 44355227",
    cloudConnected: "Cloud: Connected",
    cloudLocal: "Cloud: Local Mode",
    loginBtn: "Login",
    logoutBtn: "Logout",
    forgotLink: "Forgot password?",
    forgotTitle: "Forgot Password",
    forgotDesc: "Enter your username or email to send recovery details.",
    forgotLabel: "Username or Email",
    forgotPlaceholder: "e.g. admin or bakur.hsh@gmail.com",
    forgotSend: "Send to Email",
    cancel: "Cancel",
    itemArPh: "Item Name (AR)",
    itemEnPh: "Item Name (EN)",
    pricePh: "Price (QAR)",
    addItemBtn: "Add Item",
    catArPh: "Category Name (AR)",
    catEnPh: "Category Name (EN)",
    addCatBtn: "Add Category",
    currentInvoice: "Current Receipt",
    paidCash: "Paid Cash:",
    change: "Change:",
    payCash: "Pay Cash",
    payCard: "Pay Card",
    reprint: "Reprint",
    printA4: "Print Receipt",
    clearTable: "Clear Table",
    navPos: "POS & Tables",
    navReports: "Reports",
    navChart: "Chart",
    navHosp: "Hospitality",
    navCats: "Categories",
    currency: "QAR"
  }
};

function createDefaultState() {
  const tables = {};
  for (let i = 1; i <= 12; i++) {
    tables[String(i)] = [];
  }
  return {
    lang: "ar",
    tables,
    categories: DEFAULT_CATEGORIES.map((c) => ({ ...c })),
    items: DEFAULT_ITEMS.map((it) => ({ ...it })),
    sales: [],
    hospitalities: []
  };
}

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const base = createDefaultState();
    return {
      ...base,
      ...parsed,
      tables: { ...base.tables, ...(parsed.tables || {}) }
    };
  } catch (e) {
    return createDefaultState();
  }
}

let state = loadLocalState();
let activeTable = "1";
let activeCategory = state.categories[0]?.ar || "المقبلات";
let paidCash = 0;
let lastReceipt = null;
let roleMode = "cashier";
let syncChannel = null;
let cloudConnectedFlag = false;
let dbRef = null;
let isApplyingCloudState = false;
let currentUser = null;

function getActiveLang() {
  return state && state.lang === "en" ? "en" : "ar";
}

function ensureTablesIntegrity() {
  if (!state.tables || typeof state.tables !== "object") state.tables = {};
  for (let i = 1; i <= 12; i++) {
    if (!Array.isArray(state.tables[String(i)])) state.tables[String(i)] = [];
  }
  if (!Array.isArray(state.categories) || !state.categories.length) {
    state.categories = DEFAULT_CATEGORIES.map((c) => ({ ...c }));
  }
  if (!Array.isArray(state.items)) state.items = DEFAULT_ITEMS.map((it) => ({ ...it }));
  if (!Array.isArray(state.sales)) state.sales = [];
  if (!Array.isArray(state.hospitalities)) state.hospitalities = [];
}

function updateCloudIndicator() {
  const statusEl = document.getElementById("cloudStatus");
  if (!statusEl) return;
  const t = POS_I18N[getActiveLang()];
  statusEl.textContent = cloudConnectedFlag ? t.cloudConnected : t.cloudLocal;
}

function saveState(pushToCloud = true) {
  ensureTablesIntegrity();
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {}
  if (syncChannel) {
    try {
      syncChannel.postMessage({ type: "STATE_UPDATED", payload: state });
    } catch (e) {}
  }
  if (pushToCloud && dbRef && !isApplyingCloudState) {
    dbRef
      .set(state)
      .then(() => {
        cloudConnectedFlag = true;
        updateCloudIndicator();
      })
      .catch(() => {});
  }
}

function initCloudSync() {
  cloudConnectedFlag = false;
  updateCloudIndicator();

  try {
    if ("BroadcastChannel" in window) {
      syncChannel = new BroadcastChannel(SYNC_CHANNEL_NAME);
      syncChannel.onmessage = (event) => {
        if (event.data?.type === "STATE_UPDATED" && event.data.payload) {
          isApplyingCloudState = true;
          state = {
            ...createDefaultState(),
            ...event.data.payload,
            tables: {
              ...createDefaultState().tables,
              ...(event.data.payload.tables || {})
            }
          };
          ensureTablesIntegrity();
          if (!state.categories.some((c) => c.ar === activeCategory)) {
            activeCategory = state.categories[0]?.ar || "";
          }
          renderAllViews();
          isApplyingCloudState = false;
        }
      };
    }
  } catch (e) {}

  try {
    if (typeof firebase !== "undefined" && !firebase.apps.length) {
      firebase.initializeApp(FIREBASE_CONFIG);
    }
    if (typeof firebase !== "undefined" && firebase.database) {
      dbRef = firebase.database().ref(CLOUD_DOC_PATH);
      firebase.database().ref(".info/connected").on("value", (connSnap) => {
        cloudConnectedFlag = Boolean(connSnap.val());
        updateCloudIndicator();
      });
      dbRef.on("value", (snap) => {
        cloudConnectedFlag = true;
        updateCloudIndicator();
        const val = snap.val();
        if (val && typeof val === "object") {
          isApplyingCloudState = true;
          state = {
            ...createDefaultState(),
            ...val,
            tables: { ...createDefaultState().tables, ...(val.tables || {}) }
          };
          ensureTablesIntegrity();
          if (!state.categories.some((c) => c.ar === activeCategory)) {
            activeCategory = state.categories[0]?.ar || "";
          }
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
          } catch (e) {}
          renderAllViews();
          isApplyingCloudState = false;
        }
      });
    }
  } catch (e) {
    cloudConnectedFlag = false;
    updateCloudIndicator();
  }
}

function getSavedSessionUser() {
  try {
    const raw = sessionStorage.getItem(AUTH_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return (
      AUTH_USERS.find(
        (u) => u.username === parsed.username && u.password === parsed.password
      ) || null
    );
  } catch (e) {
    return null;
  }
}

function sendPasswordRecoveryEmail(account, targetEmail) {
  const recipient = targetEmail || account?.email || BACKUP_EMAIL;
  const subject = encodeURIComponent(
    `استعادة كلمة المرور - نقطة بيع نجمة دمشق (${account ? account.username : "POS"})`
  );
  const bodyLines = [
    "مرحباً،",
    "تم طلب استعادة بيانات الدخول لنظام نقطة بيع نجمة دمشق - فرع المنتزه:",
    "",
    `اسم المستخدم: ${account ? account.username : "غير محدد"}`,
    `الاسم / الصلاحية: ${account ? account.nameAr : ""}`,
    `كلمة المرور الحالية: ${account ? account.password : ""}`,
    `التاريخ والوقت: ${new Date().toLocaleString("ar-QA")}`,
    "",
    "يرجى تغيير كلمة المرور بعد الدخول لحماية الحساب."
  ];
  window.location.href = `mailto:${encodeURIComponent(recipient)}?subject=${subject}&body=${encodeURIComponent(
    bodyLines.join("\n")
  )}`;
}

function showForgotPasswordModal(prefillUsername = "") {
  document.getElementById("posForgotModal")?.remove();
  const lang = getActiveLang();
  const isEn = lang === "en";
  const t = POS_I18N[lang];

  const modal = document.createElement("div");
  modal.id = "posForgotModal";
  modal.style.cssText = `
    position: fixed; inset: 0; z-index: 100000; background: rgba(2, 6, 23, 0.85);
    display: flex; align-items: center; justify-content: center; padding: 16px;
    font-family: Tahoma, Arial, sans-serif; direction: ${isEn ? "ltr" : "rtl"};
  `;
  modal.innerHTML = `
    <div style="width:100%; max-width:360px; background:#111827; border:1px solid #334155; border-radius:14px; padding:20px; color:#f8fafc;">
      <h3 style="margin:0 0 6px; font-size:16px; color:#fbbf24; text-align:center;">${t.forgotTitle}</h3>
      <p style="margin:0 0 14px; font-size:12px; color:#94a3b8; text-align:center;">${t.forgotDesc}</p>
      <label style="display:block; font-size:12px; margin-bottom:6px; color:#cbd5e1;">${t.forgotLabel}</label>
      <input id="forgotIdentifierInput" type="text" value="${prefillUsername}" placeholder="${t.forgotPlaceholder}" style="
        width:100%; padding:10px 12px; margin-bottom:10px; border-radius:8px;
        border:1px solid #475569; background:#0f172a; color:#fff; font-size:13px; box-sizing:border-box;
      " />
      <div id="forgotStatusMsg" style="min-height:18px; font-size:12px; margin-bottom:10px; text-align:center; color:#f87171;"></div>
      <div style="display:flex; gap:8px;">
        <button id="forgotSendBtn" type="button" style="flex:1; padding:10px; border:none; border-radius:8px; background:#3b82f6; color:#fff; font-weight:bold; cursor:pointer;">${t.forgotSend}</button>
        <button id="forgotCancelBtn" type="button" style="padding:10px 14px; border:1px solid #475569; border-radius:8px; background:#1e293b; color:#e2e8f0; cursor:pointer;">${t.cancel}</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  const inputEl = document.getElementById("forgotIdentifierInput");
  const statusEl = document.getElementById("forgotStatusMsg");
  document.getElementById("forgotCancelBtn").addEventListener("click", () => modal.remove());
  document.getElementById("forgotSendBtn").addEventListener("click", () => {
    const val = (inputEl.value || "").trim().toLowerCase();
    if (!val) {
      statusEl.textContent = isEn
        ? "Please enter a username or email."
        : "يرجى إدخال اسم المستخدم أو البريد الإلكتروني.";
      return;
    }
    const matchedUser = AUTH_USERS.find(
      (u) => u.username.toLowerCase() === val || (u.email && u.email.toLowerCase() === val)
    );
    const targetEmail = val.includes("@") ? val : matchedUser?.email || BACKUP_EMAIL;
    if (!matchedUser && !val.includes("@")) {
      statusEl.textContent = isEn ? "User not found." : "اسم المستخدم غير موجود.";
      return;
    }
    statusEl.style.color = "#22c55e";
    statusEl.textContent = isEn ? "Opening email client..." : "جاري فتح البريد الإلكتروني...";
    sendPasswordRecoveryEmail(matchedUser, targetEmail);
    setTimeout(() => modal.remove(), 600);
  });
  setTimeout(() => inputEl.focus(), 50);
}

function showLoginScreen() {
  document.getElementById("posLoginOverlay")?.remove();
  const lang = getActiveLang();
  const isEn = lang === "en";
  const t = POS_I18N[lang];

  const overlay = document.createElement("div");
  overlay.id = "posLoginOverlay";
  overlay.style.cssText = `
    position: fixed; inset: 0; z-index: 99999; background: #0b1120; color: #f8fafc;
    display: flex; align-items: center; justify-content: center; padding: 16px;
    font-family: Tahoma, Arial, sans-serif; direction: ${isEn ? "ltr" : "rtl"};
  `;
  overlay.innerHTML = `
    <div style="width:100%; max-width:360px; background:#111827; border:1px solid #334155; border-radius:14px; padding:22px;">
      <div style="text-align:center; font-size:28px; color:#fbbf24; margin-bottom:6px;">★</div>
      <h2 style="margin:0 0 4px; text-align:center; font-size:18px;">${t.posTitle}</h2>
      <p style="margin:0 0 18px; text-align:center; font-size:12px; color:#94a3b8;">${
        isEn ? "Sign in with username and password" : "تسجيل الدخول باسم المستخدم وكلمة المرور"
      }</p>
      <label style="display:block; font-size:12px; margin-bottom:6px; color:#cbd5e1;">${
        isEn ? "Username" : "اسم المستخدم"
      }</label>
      <input id="loginUsernameInput" type="text" autocomplete="username" placeholder="${
        isEn ? "Enter username" : "أدخل اسم المستخدم"
      }" style="width:100%; padding:10px 12px; margin-bottom:12px; border-radius:8px; border:1px solid #475569; background:#0f172a; color:#fff; box-sizing:border-box;" />
      <label style="display:block; font-size:12px; margin-bottom:6px; color:#cbd5e1;">${
        isEn ? "Password" : "كلمة المرور"
      }</label>
      <input id="loginPasswordInput" type="password" autocomplete="current-password" placeholder="${
        isEn ? "Enter password" : "أدخل كلمة المرور"
      }" style="width:100%; padding:10px 12px; margin-bottom:8px; border-radius:8px; border:1px solid #475569; background:#0f172a; color:#fff; box-sizing:border-box;" />
      <div style="text-align:${isEn ? "right" : "left"}; margin-bottom:10px;">
        <button id="forgotPasswordBtn" type="button" style="background:none; border:none; padding:0; color:#60a5fa; font-size:12px; cursor:pointer; text-decoration:underline;">${
          t.forgotLink
        }</button>
      </div>
      <div id="loginErrorMsg" style="min-height:18px; font-size:12px; color:#f87171; margin-bottom:10px; text-align:center;"></div>
      <button id="loginSubmitBtn" type="button" style="width:100%; padding:11px; border:none; border-radius:8px; background:#22c55e; color:#052e16; font-weight:bold; cursor:pointer;">${
        t.loginBtn
      }</button>
    </div>
  `;
  document.body.appendChild(overlay);

  const userInput = document.getElementById("loginUsernameInput");
  const passInput = document.getElementById("loginPasswordInput");
  const errEl = document.getElementById("loginErrorMsg");

  document.getElementById("forgotPasswordBtn").addEventListener("click", () => {
    showForgotPasswordModal((userInput.value || "").trim());
  });

  const attemptLogin = () => {
    const uVal = (userInput.value || "").trim().toLowerCase();
    const pVal = (passInput.value || "").trim();
    const matched = AUTH_USERS.find(
      (u) => u.username.toLowerCase() === uVal && u.password === pVal
    );
    if (!matched) {
      errEl.textContent = isEn
        ? "Invalid username or password."
        : "اسم المستخدم أو كلمة المرور غير صحيحة.";
      return;
    }
    currentUser = matched;
    sessionStorage.setItem(
      AUTH_SESSION_KEY,
      JSON.stringify({ username: matched.username, password: matched.password })
    );
    if (matched.role === "waiter" || matched.role === "cashier") {
      roleMode = matched.role;
    }
    overlay.remove();
    startPosApp();
  };

  document.getElementById("loginSubmitBtn").addEventListener("click", attemptLogin);
  passInput.addEventListener("keydown", (e) => e.key === "Enter" && attemptLogin());
  userInput.addEventListener("keydown", (e) => e.key === "Enter" && passInput.focus());
  setTimeout(() => userInput.focus(), 50);
}

function logoutPosUser() {
  currentUser = null;
  sessionStorage.removeItem(AUTH_SESSION_KEY);
  showLoginScreen();
}

function ensureLogoutButton() {
  const t = POS_I18N[getActiveLang()];
  let btn = document.getElementById("posLogoutBtn");
  if (!btn) {
    const headerTarget =
      document.getElementById("langToggleBtn")?.parentElement ||
      document.querySelector("header") ||
      document.body;
    btn = document.createElement("button");
    btn.id = "posLogoutBtn";
    btn.type = "button";
    btn.className = "btn btn-red btn-sm";
    btn.style.marginInlineStart = "6px";
    btn.addEventListener("click", logoutPosUser);
    headerTarget.appendChild(btn);
  }
  btn.textContent = t.logoutBtn;
}

function applyLanguageDirection() {
  const lang = getActiveLang();
  const isEn = lang === "en";
  const t = POS_I18N[lang];

  document.documentElement.lang = lang;
  document.documentElement.dir = isEn ? "ltr" : "rtl";
  document.body.dir = isEn ? "ltr" : "rtl";

  const langBtn = document.getElementById("langToggleBtn");
  if (langBtn) langBtn.textContent = isEn ? "العربية" : "English";

  ensureLogoutButton();
  updateCloudIndicator();

  const setTextById = (id, text) => {
    const el = document.getElementById(id);
    if (el && text) el.textContent = text;
  };

  setTextById("appTitle", t.posTitle);
  setTextById("appPhones", t.phones);
  setTextById("payCashBtn", t.payCash);
  setTextById("payCardBtn", t.payCard);
  setTextById("reprintBtn", t.reprint);
  setTextById("printA4Btn", t.printA4);
  setTextById("clearTableBtn", t.clearTable);
  setTextById("addItemBtn", t.addItemBtn);
  setTextById("addCatBtn", t.addCatBtn);

  const setPlaceholder = (selectors, text) => {
    selectors.forEach((sel) => {
      const el = document.querySelector(sel);
      if (el) el.placeholder = text;
    });
  };

  setPlaceholder(["#itemArInput", "#newItemAr", '[placeholder*="عربي"]'], t.itemArPh);
  setPlaceholder(["#itemEnInput", "#newItemEn", '[placeholder*="EN"]'], t.itemEnPh);
  setPlaceholder(["#itemPriceInput", "#newItemPrice", '[placeholder*="السعر"]'], t.pricePh);
  setPlaceholder(["#catArInput", "#newCatAr"], t.catArPh);
  setPlaceholder(["#catEnInput", "#newCatEn"], t.catEnPh);

  document.querySelectorAll("[data-page]").forEach((btn) => {
    const page = btn.dataset.page;
    if (page === "posPage") btn.textContent = t.navPos;
    if (page === "reportsPage") btn.textContent = t.navReports;
    if (page === "chartPage") btn.textContent = t.navChart;
    if (page === "hospPage") btn.textContent = t.navHosp;
    if (page === "catsPage") btn.textContent = t.navCats;
  });

  document.querySelectorAll("button").forEach((btn) => {
    const txt = (btn.textContent || "").trim();
    if (lang === "en" && txt === "إضافة صنف") btn.textContent = t.addItemBtn;
    if (lang === "ar" && txt === "Add Item") btn.textContent = t.addItemBtn;
    if (lang === "en" && txt === "إضافة قسم") btn.textContent = t.addCatBtn;
    if (lang === "ar" && txt === "Add Category") btn.textContent = t.addCatBtn;
  });

  document.querySelectorAll("h1, h2, h3, h4, label, span, div").forEach((el) => {
    if (el.id === "cloudStatus" || el.children.length > 0) return;
    const txt = (el.textContent || "").trim();
    if (lang === "en") {
      if (txt === "الفاتورة الحالية") el.textContent = t.currentInvoice;
      if (txt.startsWith("المدفوع نقداً")) el.textContent = t.paidCash;
      if (txt.startsWith("الباقي")) el.textContent = t.change;
    } else {
      if (txt === "Current Receipt") el.textContent = t.currentInvoice;
      if (txt.startsWith("Paid Cash")) el.textContent = t.paidCash;
      if (txt.startsWith("Change")) el.textContent = t.change;
    }
  });
}

function attachLongPress(el, onLongPress, onClick) {
  let timer = null;
  let longPressed = false;
  const start = () => {
    longPressed = false;
    timer = setTimeout(() => {
      longPressed = true;
      if (typeof onLongPress === "function") onLongPress();
    }, 600);
  };
  const clear = () => {
    if (timer) clearTimeout(timer);
  };
  el.addEventListener("mousedown", start);
  el.addEventListener("touchstart", start, { passive: true });
  el.addEventListener("mouseup", clear);
  el.addEventListener("mouseleave", clear);
  el.addEventListener("touchend", clear);
  el.addEventListener("click", () => {
    if (!longPressed && typeof onClick === "function") onClick();
  });
}

function getCurrentTableCart() {
  ensureTablesIntegrity();
  return state.tables[activeTable] || [];
}

function getCartTotal() {
  return getCurrentTableCart().reduce(
    (sum, it) => sum + (Number(it.qty) || 1) * (Number(it.price) || 0),
    0
  );
}

function renderTablesBar() {
  ensureTablesIntegrity();
  const bar = document.getElementById("tablesBar");
  if (!bar) return;
  bar.innerHTML = "";
  const isEn = getActiveLang() === "en";

  for (let i = 1; i <= 12; i++) {
    const tKey = String(i);
    const hasItems = (state.tables[tKey] || []).length > 0;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-sm";
    btn.style.margin = "3px";
    btn.style.background =
      tKey === activeTable ? "#22c55e" : hasItems ? "#eab308" : "#1e293b";
    btn.style.color = tKey === activeTable || hasItems ? "#052e16" : "#f8fafc";
    btn.textContent = isEn ? `T-${i}` : `طاولة ${i}`;
    btn.addEventListener("click", () => {
      activeTable = tKey;
      paidCash = 0;
      renderTablesBar();
      renderCart();
    });
    bar.appendChild(btn);
  }
}

function openEditCatModal(cat) {
  const isEn = getActiveLang() === "en";
  const nextAr = prompt(isEn ? "Edit Arabic category name:" : "تعديل الاسم بالعربي:", cat.ar);
  if (nextAr === null) return;
  const nextEn = prompt(isEn ? "Edit English category name:" : "تعديل الاسم بالإنجليزي:", cat.en);
  if (nextEn === null) return;

  const oldAr = cat.ar;
  cat.ar = nextAr.trim() || cat.ar;
  cat.en = nextEn.trim() || cat.en;
  state.items.forEach((it) => {
    if (it.cat === oldAr) it.cat = cat.ar;
  });
  if (activeCategory === oldAr) activeCategory = cat.ar;

  saveState();
  renderCategoriesBar();
  renderCategoriesPage();
  renderItems();
}

function addNewCategoryFromForm() {
  ensureTablesIntegrity();
  const isEn = getActiveLang() === "en";
  const arInput = document.getElementById("catArInput") || document.getElementById("newCatAr");
  const enInput = document.getElementById("catEnInput") || document.getElementById("newCatEn");

  let arVal = (arInput?.value || "").trim();
  let enVal = (enInput?.value || "").trim();

  if (!arVal && !enVal) {
    arVal = (
      prompt(isEn ? "Enter Arabic category name:" : "أدخل اسم القسم بالعربي:") || ""
    ).trim();
    if (!arVal) return;
    enVal = (
      prompt(isEn ? "Enter English category name:" : "أدخل اسم القسم بالإنجليزي:") || arVal
    ).trim();
  } else if (!arVal) {
    arVal = enVal;
  } else if (!enVal) {
    enVal = arVal;
  }

  if (!state.categories.some((c) => c.ar.toLowerCase() === arVal.toLowerCase())) {
    state.categories.push({ ar: arVal, en: enVal });
  }
  activeCategory = arVal;
  if (arInput) arInput.value = "";
  if (enInput) enInput.value = "";

  saveState();
  renderCategoriesBar();
  renderCategoriesPage();
  renderItems();
}

function ensureCategoryBanner(parentEl) {
  let banner = document.getElementById("activeCategoryBanner");
  if (!banner && parentEl && parentEl.parentElement) {
    banner = document.createElement("div");
    banner.id = "activeCategoryBanner";
    banner.style.cssText = `
      display: flex; align-items: center; justify-content: space-between;
      flex-wrap: wrap; gap: 8px; padding: 8px 12px; margin: 8px 0;
      border-radius: 10px; background: #0f172a; border: 1px solid #3b82f6;
      color: #f8fafc; font-size: 13px;
    `;
    parentEl.parentElement.insertBefore(banner, parentEl);
  }
  return banner;
}

function renderCategoriesBar() {
  ensureTablesIntegrity();
  const bar = document.getElementById("categoriesBar");
  if (!bar) return;
  bar.innerHTML = "";

  const lang = getActiveLang();
  const isEn = lang === "en";
  const currency = POS_I18N[lang].currency;

  if (!activeCategory && state.categories.length) {
    activeCategory = state.categories[0].ar;
  }

  const currentCatObj =
    state.categories.find((c) => c.ar === activeCategory) ||
    state.categories[0] || { ar: "الكل", en: "All" };

  const catItemsCount = state.items.filter(
    (it) => !activeCategory || it.cat === activeCategory
  ).length;

  const banner = ensureCategoryBanner(bar);
  if (banner) {
    banner.innerHTML = `
      <div>
        <span style="color:#94a3b8;">${isEn ? "Category:" : "القسم:"}</span>
        <strong style="color:#fbbf24; margin:0 6px;">${currentCatObj.ar}</strong>
        <span style="color:#cbd5e1;">/</span>
        <strong style="color:#60a5fa; margin:0 6px;">${currentCatObj.en}</strong>
      </div>
      <div style="font-size:12px; color:#22c55e; font-weight:bold;">
        ${isEn ? `Items: ${catItemsCount}` : `عدد المنتجات: ${catItemsCount}`} (${currency})
      </div>
    `;
  }

  state.categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.type = "button";
    const isActive = activeCategory === cat.ar;
    btn.className = "btn btn-sm";
    btn.style.margin = "3px";
    btn.style.padding = "7px 12px";
    btn.style.borderRadius = "8px";
    btn.style.background = isActive ? "#2563eb" : "#1e293b";
    btn.style.border = isActive ? "1px solid #93c5fd" : "1px solid #334155";
    btn.style.color = "#ffffff";
    btn.style.fontWeight = isActive ? "bold" : "normal";
    btn.textContent = isEn ? `${cat.en} (${cat.ar})` : `${cat.ar} (${cat.en})`;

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
  const isEn = getActiveLang() === "en";
  const nextAr = prompt(isEn ? "Edit Arabic name:" : "تعديل اسم الصنف بالعربي:", item.ar);
  if (nextAr === null) return;
  const nextEn = prompt(isEn ? "Edit English name:" : "تعديل اسم الصنف بالإنجليزي:", item.en);
  if (nextEn === null) return;
  const nextPriceRaw = prompt(
    isEn ? "Edit price (QAR):" : "تعديل السعر (ر.ق):",
    String(item.price)
  );
  if (nextPriceRaw === null) return;

  const parsedPrice = parseFloat(nextPriceRaw);
  item.ar = nextAr.trim() || item.ar;
  item.en = nextEn.trim() || item.en;
  if (!isNaN(parsedPrice) && parsedPrice >= 0) item.price = parsedPrice;

  saveState();
  renderItems();
  renderCart();
}

function addNewItemFromForm() {
  ensureTablesIntegrity();
  const isEn = getActiveLang() === "en";
  const arInput =
    document.getElementById("itemArInput") ||
    document.getElementById("newItemAr") ||
    document.querySelector('[placeholder*="عربي"]');
  const enInput =
    document.getElementById("itemEnInput") ||
    document.getElementById("newItemEn") ||
    document.querySelector('[placeholder*="EN"]');
  const priceInput =
    document.getElementById("itemPriceInput") ||
    document.getElementById("newItemPrice") ||
    document.querySelector('[placeholder*="السعر"]');

  const arVal = (arInput?.value || "").trim();
  const enVal = (enInput?.value || "").trim() || arVal;
  const priceVal = parseFloat(priceInput?.value || "0");

  if (!arVal || isNaN(priceVal) || priceVal <= 0) {
    alert(
      isEn ? "Please enter item name and valid price." : "يرجى إدخال اسم الصنف وسعر صحيح."
    );
    return;
  }

  const targetCat = activeCategory || state.categories[0]?.ar || "المقبلات";
  if (!state.categories.some((c) => c.ar === targetCat)) {
    state.categories.push({ ar: targetCat, en: targetCat });
  }

  const newId =
    state.items.reduce((maxId, it) => Math.max(maxId, Number(it.id) || 0), 0) + 1;
  state.items.push({ id: newId, cat: targetCat, ar: arVal, en: enVal, price: priceVal });

  if (arInput) arInput.value = "";
  if (enInput) enInput.value = "";
  if (priceInput) priceInput.value = "";

  saveState();
  renderCategoriesBar();
  renderItems();
}

function addItemToCart(item) {
  ensureTablesIntegrity();
  const cart = state.tables[activeTable];
  const existing = cart.find((c) => c.id === item.id);
  if (existing) {
    existing.qty = (Number(existing.qty) || 1) + 1;
  } else {
    cart.push({
      id: item.id,
      ar: item.ar,
      en: item.en,
      price: Number(item.price) || 0,
      qty: 1
    });
  }
  saveState();
  renderTablesBar();
  renderCart();
}

function updateCartItemQty(index, delta) {
  ensureTablesIntegrity();
  const cart = state.tables[activeTable];
  if (!cart[index]) return;
  const nextQty = (Number(cart[index].qty) || 1) + delta;
  if (nextQty <= 0) cart.splice(index, 1);
  else cart[index].qty = nextQty;
  saveState();
  renderTablesBar();
  renderCart();
}

function renderItems() {
  ensureTablesIntegrity();
  const grid = document.getElementById("itemsGrid");
  if (!grid) return;
  grid.innerHTML = "";

  const lang = getActiveLang();
  const isEn = lang === "en";
  const currency = POS_I18N[lang].currency;

  const currentCatObj =
    state.categories.find((c) => c.ar === activeCategory) || {
      ar: activeCategory || "",
      en: activeCategory || ""
    };

  const filtered = state.items.filter(
    (it) => !activeCategory || it.cat === activeCategory
  );

  if (!filtered.length) {
    grid.innerHTML = `
      <div style="grid-column: 1 / -1; padding: 14px; text-align:center; color:#94a3b8; background:#111827; border:1px dashed #334155; border-radius:10px;">
        ${
          isEn
            ? `No items in "${currentCatObj.en || currentCatObj.ar}" yet.`
            : `لا توجد منتجات في قسم "${currentCatObj.ar}" بعد.`
        }
      </div>
    `;
    return;
  }

  filtered.forEach((item) => {
    const itemCatObj =
      state.categories.find((c) => c.ar === item.cat) || currentCatObj;
    const priceFormatted = `${Number(item.price || 0).toFixed(2)} ${currency}`;

    const card = document.createElement("button");
    card.type = "button";
    card.style.cssText = `
      display: flex; flex-direction: column; justify-content: space-between;
      align-items: stretch; gap: 6px; padding: 10px 12px; border-radius: 10px;
      border: 1px solid #334155; background: #111827; color: #f8fafc;
      cursor: pointer; text-align: start; min-height: 92px;
    `;
    card.innerHTML = `
      <div style="font-size:11px; color:#93c5fd;">
        <span>${itemCatObj.ar}${itemCatObj.en ? ` / ${itemCatObj.en}` : ""}</span>
      </div>
      <div>
        <div style="font-weight:bold; font-size:14px; color:#f8fafc;">${item.ar || item.en}</div>
        <div style="font-size:12px; color:#cbd5e1; direction:ltr; text-align:start;">${item.en || item.ar}</div>
      </div>
      <div style="display:flex; justify-content:space-between; align-items:center; padding-top:4px; border-top:1px solid #1e293b;">
        <span style="font-size:11px; color:#94a3b8;">${isEn ? "Price" : "السعر"}</span>
        <span style="color:#22c55e; font-weight:bold; font-size:14px;">${priceFormatted}</span>
      </div>
    `;
    attachLongPress(
      card,
      () => openEditItemModal(item),
      () => addItemToCart(item)
    );
    grid.appendChild(card);
  });
}

function renderCart() {
  const tbody = document.getElementById("cartTableBody");
  const totalEl = document.getElementById("cartTotal");
  const cart = getCurrentTableCart();
  const total = getCartTotal();
  const lang = getActiveLang();
  const isEn = lang === "en";
  const currency = POS_I18N[lang].currency;

  if (totalEl) totalEl.textContent = `${total.toFixed(2)} ${currency}`;
  if (!tbody) return;

  tbody.innerHTML = "";
  if (!cart.length) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:#94a3b8; padding:12px;">${
      isEn ? "Table is empty" : "الطاولة فارغة"
    }</td></tr>`;
    return;
  }

  cart.forEach((it, idx) => {
    const tr = document.createElement("tr");
    const lineTotal = ((Number(it.qty) || 1) * (Number(it.price) || 0)).toFixed(2);
    tr.innerHTML = `
      <td>${isEn ? it.en : it.ar}</td>
      <td>
        <button type="button" class="btn btn-sm" data-dec="${idx}">-</button>
        <span style="margin:0 6px; font-weight:bold;">${it.qty}</span>
        <button type="button" class="btn btn-sm" data-inc="${idx}">+</button>
      </td>
      <td>${lineTotal}</td>
      <td><button type="button" class="btn btn-red btn-sm" data-del="${idx}">×</button></td>
    `;
    tr.querySelector(`[data-dec="${idx}"]`)?.addEventListener("click", () =>
      updateCartItemQty(idx, -1)
    );
    tr.querySelector(`[data-inc="${idx}"]`)?.addEventListener("click", () =>
      updateCartItemQty(idx, 1)
    );
    tr.querySelector(`[data-del="${idx}"]`)?.addEventListener("click", () => {
      cart.splice(idx, 1);
      saveState();
      renderTablesBar();
      renderCart();
    });
    tbody.appendChild(tr);
  });
}

function buildReceiptText(sale) {
  const lines = [
    "مطعم نجمة دمشق",
    "Najmat Dimashq Restaurant",
    "فرع المنتزه",
    "Al Montazah Branch",
    "هاتف / Tel: 44355226 - 44355227",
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
  lines.push(`عدد الأصناف / Items Count: ${sale.items.length}`);
  lines.push(
    `إجمالي الكمية / Total Qty: ${sale.items.reduce(
      (s, x) => s + (Number(x.qty) || 1),
      0
    )}`
  );
  lines.push(`المجموع الإجمالي / Grand Total: ${sale.total.toFixed(2)} ر.ق`);
  lines.push(`المدفوع: ${sale.paid.toFixed(2)} ر.ق`);
  lines.push(`الباقي: ${sale.change.toFixed(2)} ر.ق`);
  lines.push("أهلاً وسهلاً .. نتشرف بزيارتكم");
  lines.push("Welcome .. Honored by Your Visit");
  return lines.join("\n");
}

function printThermalReceiptBilingual(saleData = {}) {
  const storeNameAr = "مطعم نجمة دمشق";
  const storeNameEn = "Najmat Dimashq Restaurant";
  const branchAr = "فرع المنتزه";
  const branchEn = "Al Montazah Branch";
  const phones = "44355226 - 44355227";

  const rawItems = Array.isArray(saleData.items) ? saleData.items : [];
  const itemsCount = rawItems.length;
  const totalQty = rawItems.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);
  const grandTotal =
    typeof saleData.total === "number"
      ? saleData.total
      : rawItems.reduce(
          (sum, item) => sum + (Number(item.qty) || 1) * (Number(item.price) || 0),
          0
        );

  const rowsHtml = rawItems
    .map((item) => {
      const qty = Number(item.qty) || 1;
      const price = Number(item.price) || 0;
      const lineTotal = (qty * price).toFixed(2);
      const nameAr = item.ar || item.nameAr || item.name || "صنف";
      const nameEn = item.en || item.nameEn || "";
      return `
        <tr>
          <td class="col-qty">${qty}</td>
          <td class="col-item">
            <div class="ar">${nameAr}</div>
            ${nameEn ? `<div class="en">${nameEn}</div>` : ""}
          </td>
          <td class="col-price">${lineTotal}</td>
        </tr>
      `;
    })
    .join("");

  const receiptHtml = `
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8" />
      <title>Receipt - Najmat Dimashq</title>
      <style>
        @page { size: 80mm auto; margin: 2mm; }
        * { box-sizing: border-box; color: #000000 !important; background: #ffffff !important; }
        body { width: 76mm; margin: 0 auto; padding: 2px; font-family: "Tahoma", "Arial", sans-serif; font-size: 12px; line-height: 1.35; font-weight: 700; }
        .center { text-align: center; }
        .star { font-size: 30px; line-height: 1.05; margin: 2px 0 3px; font-weight: 900; }
        .title-ar { font-size: 16px; font-weight: 900; }
        .title-en { font-size: 12px; font-weight: 700; direction: ltr; }
        .sub-ar { font-size: 13px; font-weight: 800; margin-top: 2px; }
        .sub-en { font-size: 11px; font-weight: 700; direction: ltr; }
        .phones { font-size: 11px; margin-top: 3px; direction: ltr; }
        .meta { font-size: 10px; margin: 4px 0; }
        .divider { border-top: 1.5px dashed #000; margin: 6px 0; }
        table { width: 100%; border-collapse: separate; border-spacing: 0 3px; }
        th, td { padding: 3px 4px; vertical-align: middle; border-bottom: 1px dashed #000; border-left: 1.5px solid #000; }
        th:last-child, td:last-child { border-left: none; }
        th { font-size: 11px; border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; }
        .col-qty { width: 16%; text-align: center; }
        .col-item { width: 58%; text-align: right; }
        .col-price { width: 26%; text-align: left; direction: ltr; }
        .ar { font-size: 12px; font-weight: 800; }
        .en { font-size: 10px; font-weight: 600; direction: ltr; text-align: right; }
        .summary-row { display: flex; justify-content: space-between; align-items: center; padding: 2px 0; font-size: 12px; }
        .grand-total { display: flex; justify-content: space-between; align-items: center; padding: 5px 0; font-size: 14px; font-weight: 900; border-top: 1.5px solid #000; border-bottom: 1.5px solid #000; margin: 5px 0; }
        .welcome-ar { margin-top: 8px; font-size: 13px; font-weight: 800; }
        .welcome-en { font-size: 11px; font-weight: 700; direction: ltr; }
      </style>
    </head>
    <body>
      <div class="center star">★</div>
      <div class="center title-ar">${storeNameAr}</div>
      <div class="center title-en">${storeNameEn}</div>
      <div class="center sub-ar">${branchAr}</div>
      <div class="center sub-en">${branchEn}</div>
      <div class="center phones">هاتف / Tel: ${phones}</div>
      ${
        saleData.id
          ? `<div class="center meta">#${saleData.id} | طاولة ${saleData.table || "-"} | ${saleData.time || ""}</div>`
          : ""
      }
      <div class="divider"></div>
      <table>
        <thead>
          <tr>
            <th class="col-qty">العدد<br>Qty</th>
            <th class="col-item">الصنف<br>Item</th>
            <th class="col-price">السعر<br>Price</th>
          </tr>
        </thead>
        <tbody>${rowsHtml}</tbody>
      </table>
      <div class="divider"></div>
      <div class="summary-row"><span>عدد الأصناف / Items Count:</span><span>${itemsCount}</span></div>
      <div class="summary-row"><span>إجمالي الكمية / Total Qty:</span><span>${totalQty}</span></div>
      <div class="grand-total"><span>المجموع الإجمالي / Grand Total:</span><span>${grandTotal.toFixed(
        2
      )} ر.ق</span></div>
      <div class="center welcome-ar">أهلاً وسهلاً .. نتشرف بزيارتكم</div>
      <div class="center welcome-en">Welcome .. Honored by Your Visit</div>
      <script>
        window.onload = function () {
          setTimeout(function () {
            window.print();
            window.onafterprint = function () { window.close(); };
          }, 200);
        };
      <\/script>
    </body>
    </html>
  `;

  const printWin = window.open("", "_blank", "width=360,height=600");
  if (!printWin) {
    alert("يرجى السماح بالنوافذ المنبثقة (Pop-ups) لطباعة الفاتورة.");
    return;
  }
  printWin.document.open();
  printWin.document.write(receiptHtml);
  printWin.document.close();
}

function printViaRawBT(receiptTextOrSale) {
  if (receiptTextOrSale && typeof receiptTextOrSale === "object") {
    printThermalReceiptBilingual(receiptTextOrSale);
    return;
  }
  window.location.href = `rawbt:${encodeURIComponent(receiptTextOrSale)}`;
}

function completePayment(method) {
  const cart = getCurrentTableCart();
  if (!cart.length) {
    alert("أضف أصنافاً إلى الطاولة أولاً.");
    return;
  }
  const total = getCartTotal();
  const paid = method === "بطاقة" ? total : paidCash >= total ? paidCash : total;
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
  printThermalReceiptBilingual(sale);
}

function renderReports() {
  const summary = document.getElementById("dailySummary");
  const tbody = document.getElementById("salesTableBody");
  if (!summary || !tbody) return;
  const totalSales = state.sales.reduce((s, x) => s + (Number(x.total) || 0), 0);
  summary.innerHTML = `<p>عدد الفواتير: <strong>${state.sales.length}</strong> | إجمالي المبيعات: <strong style="color:#22c55e;">${totalSales.toFixed(
    2
  )} ر.ق</strong></p>`;
  tbody.innerHTML = "";
  state.sales.forEach((sale) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>#${sale.id}</td><td>طاولة ${sale.table || "-"}</td><td>${
      sale.method
    }</td><td>${Number(sale.total).toFixed(2)}</td><td>${Number(sale.paid).toFixed(
      2
    )}</td><td>${Number(sale.change).toFixed(2)}</td><td>${sale.time}</td>`;
    const tdBtn = document.createElement("td");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-blue btn-sm";
    btn.textContent = "طباعة";
    btn.addEventListener("click", () => {
      lastReceipt = sale;
      printThermalReceiptBilingual(sale);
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

  const maxVal = Math.max(...recent.map((r) => Number(r.total) || 0), 10);
  const barWidth = 55;
  const gap = 22;

  recent.forEach((sale, i) => {
    const val = Number(sale.total) || 0;
    const barHeight = Math.max(10, (val / maxVal) * 170);
    const x = 35 + i * (barWidth + gap);
    const y = 230 - barHeight;

    ctx.fillStyle = "#22c55e";
    ctx.fillRect(x, y, barWidth, barHeight);
    ctx.fillStyle = "#fbbf24";
    ctx.font = "11px Tahoma";
    ctx.fillText(val.toFixed(0), x + 8, y - 6);
    ctx.fillStyle = "#cbd5e1";
    ctx.fillText(`#${String(sale.id).slice(-3)}`, x + 10, 248);
  });
}

function renderHospitalities() {
  const tbody = document.getElementById("hospTableBody");
  if (!tbody) return;
  tbody.innerHTML = "";
  state.hospitalities.forEach((h) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td>${h.name}</td><td>${h.role}</td><td>${Number(h.amount).toFixed(
      2
    )}</td><td>${h.note}</td><td>${h.time}</td>`;
    tbody.appendChild(tr);
  });
}

function renderCategoriesPage() {
  const container = document.getElementById("catsPage");
  if (!container) return;

  const isEn = getActiveLang() === "en";
  const t = POS_I18N[getActiveLang()];

  if (!document.getElementById("catsFormBox")) {
    const formBox = document.createElement("div");
    formBox.id = "catsFormBox";
    formBox.style.cssText =
      "display:flex; flex-wrap:wrap; gap:8px; margin-bottom:12px; align-items:center;";
    formBox.innerHTML = `
      <input id="catArInput" type="text" placeholder="${t.catArPh}" style="flex:1; min-width:140px; padding:8px 10px; border-radius:8px; border:1px solid #475569; background:#0f172a; color:#fff;" />
      <input id="catEnInput" type="text" placeholder="${t.catEnPh}" style="flex:1; min-width:140px; padding:8px 10px; border-radius:8px; border:1px solid #475569; background:#0f172a; color:#fff;" />
      <button id="addCatBtn" type="button" class="btn btn-green btn-sm">${t.addCatBtn}</button>
    `;
    container.prepend(formBox);
    document.getElementById("addCatBtn")?.addEventListener("click", addNewCategoryFromForm);
  }

  let ul = document.getElementById("catsList");
  if (!ul) {
    ul = document.createElement("ul");
    ul.id = "catsList";
    ul.style.listStyle = "none";
    ul.style.padding = "0";
    container.appendChild(ul);
  }
  ul.innerHTML = "";

  state.categories.forEach((cat) => {
    const li = document.createElement("li");
    li.style.cssText =
      "display:flex; justify-content:space-between; align-items:center; padding:8px 10px; margin-bottom:6px; background:#111827; border:1px solid #334155; border-radius:8px;";

    const label = document.createElement("span");
    label.style.cursor = "pointer";
    label.textContent = isEn ? `${cat.en} — ${cat.ar}` : `${cat.ar} — ${cat.en}`;
    attachLongPress(
      label,
      () => openEditCatModal(cat),
      () => {
        activeCategory = cat.ar;
        renderCategoriesBar();
        renderItems();
        closeFloatingModal();
      }
    );

    const actions = document.createElement("div");
    actions.style.display = "flex";
    actions.style.gap = "6px";

    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "btn btn-blue btn-sm";
    editBtn.textContent = isEn ? "Edit" : "تعديل";
    editBtn.addEventListener("click", () => openEditCatModal(cat));

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "btn btn-red btn-sm";
    delBtn.textContent = isEn ? "Delete" : "حذف";
    delBtn.addEventListener("click", () => {
      if (state.categories.length <= 1) {
        alert(
          isEn ? "At least one category must remain." : "يجب بقاء قسم واحد على الأقل."
        );
        return;
      }
      state.categories = state.categories.filter((c) => c.ar !== cat.ar);
      if (activeCategory === cat.ar) activeCategory = state.categories[0]?.ar || "";
      saveState();
      renderCategoriesBar();
      renderCategoriesPage();
      renderItems();
    });

    actions.appendChild(editBtn);
    actions.appendChild(delBtn);
    li.appendChild(label);
    li.appendChild(actions);
    ul.appendChild(li);
  });
}

function ensureFloatingModal() {
  let modal = document.getElementById("posFloatingModal");
  if (modal) return modal;

  const isEn = getActiveLang() === "en";
  modal = document.createElement("div");
  modal.id = "posFloatingModal";
  modal.style.cssText = `
    position: fixed; top: 64px; ${isEn ? "right" : "left"}: 16px;
    width: min(560px, calc(100vw - 32px)); max-height: calc(100vh - 90px);
    background: #111827; border: 1px solid #475569; border-radius: 14px;
    box-shadow: 0 24px 60px rgba(0, 0, 0, 0.75); z-index: 9990;
    display: none; flex-direction: column; overflow: hidden; color: #f8fafc;
    font-family: Tahoma, Arial, sans-serif;
  `;
  modal.innerHTML = `
    <div id="posFloatingHeader" style="display:flex; align-items:center; justify-content:space-between; padding:10px 14px; background:#0f172a; border-bottom:1px solid #334155; user-select:none;">
      <div id="posFloatingTitle" style="font-weight:bold; font-size:14px; color:#fbbf24;"></div>
      <div style="display:flex; align-items:center; gap:6px;">
        <button id="posMinimizeModalBtn" type="button" title="تصغير / Minimize" style="width:30px; height:28px; border-radius:7px; border:1px solid #475569; background:#1e293b; color:#f8fafc; font-weight:bold; font-size:16px; line-height:1; cursor:pointer;">−</button>
        <button id="posCloseModalBtn" type="button" title="إغلاق / Close" style="width:30px; height:28px; border-radius:7px; border:1px solid #7f1d1d; background:#dc2626; color:#ffffff; font-weight:bold; font-size:15px; line-height:1; cursor:pointer;">×</button>
      </div>
    </div>
    <div id="posFloatingBody" style="padding:14px; overflow-y:auto; flex:1;"></div>
  `;
  document.body.appendChild(modal);

  const minBtn = document.getElementById("posMinimizeModalBtn");
  minBtn.addEventListener("click", () => {
    const body = document.getElementById("posFloatingBody");
    if (!body) return;
    const isCollapsed = body.style.display === "none";
    body.style.display = isCollapsed ? "block" : "none";
    modal.style.maxHeight = isCollapsed ? "calc(100vh - 90px)" : "auto";
    minBtn.textContent = isCollapsed ? "−" : "□";
  });

  document.getElementById("posCloseModalBtn").addEventListener("click", closeFloatingModal);
  return modal;
}

function returnSectionToHome(sec) {
  if (!sec || !sec.dataset.origParentId) return;
  const origParent = document.getElementById(sec.dataset.origParentId);
  if (origParent) origParent.appendChild(sec);
  sec.style.display = "none";
}

function closeFloatingModal() {
  const modal = document.getElementById("posFloatingModal");
  const body = document.getElementById("posFloatingBody");
  if (body) {
    Array.from(body.children).forEach((child) => returnSectionToHome(child));
    body.style.display = "block";
  }
  if (modal) {
    modal.style.display = "none";
    modal.style.maxHeight = "calc(100vh - 90px)";
  }
  const minBtn = document.getElementById("posMinimizeModalBtn");
  if (minBtn) minBtn.textContent = "−";

  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === "posPage");
  });
}

function showPage(pageId) {
  const isEn = getActiveLang() === "en";
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.page === pageId);
  });

  if (!pageId || pageId === "posPage") {
    closeFloatingModal();
    document.querySelectorAll(".page-section").forEach((sec) => {
      if (sec.id === "posPage") sec.style.display = "block";
    });
    return;
  }

  const targetSec = document.getElementById(pageId);
  if (!targetSec) return;

  if (!targetSec.dataset.origParentId && targetSec.parentElement) {
    const parentId = targetSec.parentElement.id || "posSectionsHolder";
    if (!targetSec.parentElement.id) targetSec.parentElement.id = parentId;
    targetSec.dataset.origParentId = parentId;
  }

  const modal = ensureFloatingModal();
  const body = document.getElementById("posFloatingBody");
  const titleEl = document.getElementById("posFloatingTitle");
  const minBtn = document.getElementById("posMinimizeModalBtn");

  if (body) {
    Array.from(body.children).forEach((child) => {
      if (child !== targetSec) returnSectionToHome(child);
    });
    body.style.display = "block";
    body.appendChild(targetSec);
  }

  targetSec.style.display = "block";
  modal.style.maxHeight = "calc(100vh - 90px)";
  if (minBtn) minBtn.textContent = "−";
  modal.style.display = "flex";

  const activeBtn = document.querySelector(`[data-page="${pageId}"]`);
  if (titleEl) {
    titleEl.textContent =
      (activeBtn?.textContent || "").trim() || (isEn ? pageId : "نافذة القسم");
  }

  if (pageId === "reportsPage") renderReports();
  if (pageId === "chartPage") renderChart();
  if (pageId === "hospPage") renderHospitalities();
  if (pageId === "catsPage") renderCategoriesPage();
}

function renderAllViews() {
  applyLanguageDirection();
  renderTablesBar();
  renderCategoriesBar();
  renderItems();
  renderCart();
  renderReports();
  renderChart();
  renderHospitalities();
  renderCategoriesPage();
}

function bindEvents() {
  if (document.body.dataset.posEventsBound === "1") return;
  document.body.dataset.posEventsBound = "1";

  document.getElementById("langToggleBtn")?.addEventListener("click", () => {
    state.lang = state.lang === "en" ? "ar" : "en";
    saveState();
    renderAllViews();
  });

  document.getElementById("addItemBtn")?.addEventListener("click", addNewItemFromForm);
  document.querySelectorAll("button").forEach((btn) => {
    const txt = (btn.textContent || "").trim();
    if ((txt === "إضافة صنف" || txt === "Add Item") && btn.id !== "addItemBtn") {
      btn.addEventListener("click", addNewItemFromForm);
    }
  });

  document.getElementById("payCashBtn")?.addEventListener("click", () => completePayment("نقداً"));
  document.getElementById("payCardBtn")?.addEventListener("click", () => completePayment("بطاقة"));

  document.getElementById("reprintBtn")?.addEventListener("click", () => {
    if (lastReceipt) {
      printThermalReceiptBilingual(lastReceipt);
      return;
    }
    const cart = getCurrentTableCart();
    if (!cart.length) {
      alert("لا توجد فاتورة سابقة أو أصناف في الطاولة للطباعة.");
      return;
    }
    printThermalReceiptBilingual({
      table: activeTable,
      items: cart,
      total: getCartTotal(),
      time: new Date().toLocaleString("ar-QA")
    });
  });

  document.getElementById("printA4Btn")?.addEventListener("click", () => {
    const payload = lastReceipt || {
      table: activeTable,
      items: getCurrentTableCart(),
      total: getCartTotal(),
      time: new Date().toLocaleString("ar-QA")
    };
    printThermalReceiptBilingual(payload);
  });

  document.getElementById("clearTableBtn")?.addEventListener("click", () => {
    ensureTablesIntegrity();
    state.tables[activeTable] = [];
    paidCash = 0;
    saveState();
    renderTablesBar();
    renderCart();
  });

  document.querySelectorAll("[data-page]").forEach((btn) => {
    btn.addEventListener("click", () => showPage(btn.dataset.page));
  });
}

function startPosApp() {
  initCloudSync();
  renderAllViews();
  bindEvents();
  showPage("posPage");
}

function initApp() {
  const savedUser = getSavedSessionUser();
  if (!savedUser) {
    showLoginScreen();
    return;
  }
  currentUser = savedUser;
  if (savedUser.role === "waiter" || savedUser.role === "cashier") {
    roleMode = savedUser.role;
  }
  startPosApp();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
