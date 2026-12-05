const STORAGE_KEY = "najmat_dimashq_montazah_pos_v3";
const BACKUP_EMAIL = "bakur.hsh@gmail.com";
const SYNC_CHANNEL_NAME = "najmat_dimashq_pos_sync_v3";
const AUTH_SESSION_KEY = "najmat_dimashq_auth_user_v3";
const CLOUD_DOC_PATH = "najmat_dimashq_montazah/pos_state_v3";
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
  {
    username: "hossam",
    password: "12345",
    email: "bakur.hsh@gmail.com",
    nameAr: "حسام",
    nameEn: "Hossam",
    role: "cashier"
  },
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
  { key: "tables", ar: "الطاولات", en: "Tables" },
  { key: "takeaway", ar: "السفري", en: "Takeaway" },
  { key: "snoonu", ar: "سنونو", en: "Snoonu" },
  { key: "keeta", ar: "كيتا", en: "Keeta" },
  { key: "orders", ar: "طلبات", en: "Orders" }
];

const POS_I18N = {
  ar: {
    brandName: "مطعم نجمة دمشق",
    branchName: "فرع المنتزه",
    phonesText: "هاتف 44255336-44355227",
    cashierBtn: "الكاشير",
    reportsBtn: "التقارير اليومية للبيع",
    expensesBtn: "المصروفات / الفواتير الشرائية",
    chartBtn: "الرسم البياني للبيع",
    catsBtn: "الأقسام",
    cloudConnected: "السحابة: متصل",
    cloudLocal: "السحابة: وضع محلي",
    loginBtn: "دخول",
    logoutBtn: "خروج",
    forgotLink: "نسيت كلمة المرور؟",
    forgotTitle: "نسيت كلمة المرور",
    forgotDesc: "أدخل اسم المستخدم أو البريد الإلكتروني لإرسال بيانات الاستعادة.",
    forgotLabel: "اسم المستخدم أو البريد الإلكتروني",
    forgotPlaceholder: "مثال: hossam أو bakur.hsh@gmail.com",
    forgotSend: "إرسال للإيميل",
    cancel: "إلغاء",
    currentInvoice: "الفاتورة الحالية",
    paidCash: "المدفوع نقداً:",
    change: "الباقي:",
    payCash: "دفع نقداً / Cash",
    payCard: "دفع بطاقة / Card",
    printReceipt: "طباعة الفاتورة",
    clearInvoice: "تفريغ الفاتورة",
    currency: "ر.ق"
  },
  en: {
    brandName: "Najmat Dimashq Restaurant",
    branchName: "Al Montazah Branch",
    phonesText: "Tel 44255336-44355227",
    cashierBtn: "Cashier",
    reportsBtn: "Daily Sales Reports",
    expensesBtn: "Purchase Invoices / Expenses",
    chartBtn: "Sales Chart",
    catsBtn: "Categories",
    cloudConnected: "Cloud: Connected",
    cloudLocal: "Cloud: Local Mode",
    loginBtn: "Login",
    logoutBtn: "Logout",
    forgotLink: "Forgot password?",
    forgotTitle: "Forgot Password",
    forgotDesc: "Enter your username or email to send recovery details.",
    forgotLabel: "Username or Email",
    forgotPlaceholder: "e.g. hossam or bakur.hsh@gmail.com",
    forgotSend: "Send to Email",
    cancel: "Cancel",
    currentInvoice: "Current Receipt",
    paidCash: "Paid Cash:",
    change: "Change:",
    payCash: "دفع نقداً / Cash",
    payCard: "دفع بطاقة / Card",
    printReceipt: "Print Receipt",
    clearInvoice: "Clear Receipt",
    currency: "QAR"
  }
};
