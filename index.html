<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>نجمة دمشق - فرع المنتزه POS</title>
  <style>
    :root { --bg: #0f172a; --card: #1e293b; --panel: #111827; --text: #f8fafc; --muted: #94a3b8; --gold: #fbbf24; --green: #22c55e; --blue: #3b82f6; --red: #ef4444; }
    * { box-sizing: border-box; font-family: Tahoma, Arial, sans-serif; user-select: none; }
    input, textarea, select { user-select: text; }
    body { margin: 0; background: var(--bg); color: var(--text); }
    .topbar { background: var(--panel); padding: 10px 14px; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 10px; border-bottom: 1px solid #334155; }
    .brand h1 { margin: 0; font-size: 18px; color: var(--gold); }
    .brand small { color: var(--muted); font-size: 12px; display: block; }
    .top-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
    .cloud-status { display: inline-flex; align-items: center; gap: 6px; padding: 6px 10px; border-radius: 20px; background: #1e293b; font-size: 12px; border: 1px solid #334155; }
    .dot { width: 10px; height: 10px; border-radius: 50%; background: #64748b; }
    .dot.online { background: var(--green); box-shadow: 0 0 10px var(--green); }
    .nav-tabs { display: flex; flex-wrap: wrap; gap: 6px; padding: 8px 12px; background: #172033; border-bottom: 1px solid #334155; }
    .tab-btn { background: #1e293b; color: var(--text); border: 1px solid #334155; padding: 8px 12px; border-radius: 8px; cursor: pointer; font-size: 13px; font-weight: bold; }
    .tab-btn.active { background: var(--gold); color: #0f172a; border-color: var(--gold); }
    .main-layout { display: grid; grid-template-columns: 3fr 1fr; gap: 12px; padding: 12px; min-height: calc(100vh - 125px); }
    @media (max-width: 900px) { .main-layout { grid-template-columns: 1fr; } }
    .cats-bar { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 12px; }
    .cat-btn { background: var(--card); color: var(--text); border: 1px solid #334155; padding: 8px 10px; border-radius: 8px; cursor: pointer; font-size: 12px; font-weight: bold; }
    .cat-btn.active { background: var(--green); color: #052e16; border-color: var(--green); }
    .add-form { background: var(--card); padding: 10px; border-radius: 10px; display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
    .add-form input, .add-form select { padding: 8px 10px; border-radius: 8px; border: 1px solid #475569; background: #0f172a; color: #fff; flex: 1; min-width: 120px; }
    .btn { padding: 8px 12px; border-radius: 8px; border: none; cursor: pointer; font-weight: bold; font-size: 13px; }
    .btn-gold { background: var(--gold); color: #0f172a; }
    .btn-green { background: var(--green); color: #052e16; }
    .btn-blue { background: var(--blue); color: #fff; }
    .btn-red { background: var(--red); color: #fff; }
    .items-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(145px, 1fr)); gap: 10px; }
    .item-card { background: var(--card); border: 1px solid #334155; border-radius: 10px; padding: 10px; text-align: center; cursor: pointer; }
    .item-ar { font-weight: bold; font-size: 14px; margin-bottom: 3px; }
    .item-en { font-size: 12px; color: var(--muted); margin-bottom: 6px; }
    .item-price { font-weight: bold; font-size: 15px; color: var(--gold); }
    .item-price.alt-green { color: var(--green); }
    .invoice-panel { background: var(--card); border: 1px solid #334155; border-radius: 12px; padding: 12px; display: flex; flex-direction: column; justify-content: space-between; gap: 10px; }
    .invoice-lines { max-height: 240px; overflow-y: auto; border-top: 1px solid #334155; border-bottom: 1px solid #334155; padding: 8px 0; }
    .line-row { display: flex; justify-content: space-between; align-items: center; gap: 6px; padding: 6px 0; border-bottom: 1px dashed #334155; font-size: 13px; }
    .total-row { display: flex; justify-content: space-between; font-size: 18px; font-weight: bold; color: var(--gold); padding: 6px 0; }
    .cash-notes { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin: 6px 0; }
    .pay-actions { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
    .secondary-view { background: var(--card); border: 1px solid #334155; border-radius: 12px; padding: 12px; margin: 12px; }
    .hidden { display: none !important; }
    table { width: 100%; border-collapse: collapse; margin-top: 8px; font-size: 13px; }
    th, td { border: 1px solid #334155; padding: 8px; text-align: center; }
    th { background: #111827; color: var(--gold); }
  </style>
</head>
<body>
  <header class="topbar">
    <div class="brand">
      <h1 id="storeTitle">نجمة دمشق - فرع المنتزه POS</h1>
      <small id="storeContacts">هاتف: 44355226 - 44355227</small>
    </div>
    <div class="top-actions">
      <div class="cloud-status">
        <span class="dot online" id="statusDot"></span>
        <span id="statusText">جاهز / محلي</span>
      </div>
      <button class="btn btn-gold" id="langToggleBtn" type="button">AR / EN</button>
    </div>
  </header>

  <nav class="nav-tabs" id="navTabs">
    <button class="tab-btn active" data-view="pos" type="button">الكاشير</button>
    <button class="tab-btn" data-view="expenses" type="button">المصروفات</button>
    <button class="tab-btn" data-view="reports" type="button">التقارير</button>
  </nav>

  <main class="main-layout" id="posView">
    <section>
      <div class="cats-bar" id="catsBar"></div>
      <form class="add-form" id="addItemForm">
        <input type="text" id="newItemAr" placeholder="اسم الصنف (عربي)" />
        <input type="text" id="newItemEn" placeholder="Item Name (EN)" />
        <input type="number" step="0.01" id="newItemPrice" placeholder="السعر (QAR)" />
        <select id="newItemCat"></select>
        <button class="btn btn-green" type="submit">إضافة صنف</button>
      </form>
      <div class="items-grid" id="itemsGrid"></div>
    </section>

    <aside class="invoice-panel">
      <div>
        <h3 id="invoiceTitle">الفاتورة الحالية</h3>
        <div class="invoice-lines" id="invoiceLines"></div>
      </div>
      <div>
        <div class="total-row">
          <span id="totalLabel">الإجمالي:</span>
          <span id="invoiceTotal">0.00 QAR</span>
        </div>
        <div class="cash-notes" id="cashNotes">
          <button class="btn btn-blue" data-cash="10" type="button">10</button>
          <button class="btn btn-blue" data-cash="20" type="button">20</button>
          <button class="btn btn-blue" data-cash="50" type="button">50</button>
          <button class="btn btn-blue" data-cash="100" type="button">100</button>
        </div>
        <div class="pay-actions">
          <button class="btn btn-green" id="payPrintBtn" type="button">دفع وطباعة</button>
          <button class="btn btn-red" id="clearCartBtn" type="button">إلغاء الفاتورة</button>
        </div>
      </div>
    </aside>
  </main>

  <section class="secondary-view hidden" id="expensesView">
    <h3>المصروفات</h3>
    <form class="add-form" id="expenseForm">
      <input type="text" id="expenseTitle" placeholder="بيان المصروف" />
      <input type="number" step="0.01" id="expenseAmount" placeholder="المبلغ (QAR)" />
      <button class="btn btn-gold" type="submit">تسجيل مصروف</button>
    </form>
    <table>
      <thead>
        <tr>
          <th>البيان</th>
          <th>المبلغ</th>
          <th>الوقت</th>
        </tr>
      </thead>
      <tbody id="expensesBody"></tbody>
    </table>
  </section>

  <section class="secondary-view hidden" id="reportsView">
    <h3>التقارير</h3>
    <div id="reportsSummary"></div>
    <table>
      <thead>
        <tr>
          <th>رقم الفاتورة</th>
          <th>الإجمالي</th>
          <th>الوقت</th>
        </tr>
      </thead>
      <tbody id="ordersBody"></tbody>
    </table>
  </section>

  <script src="app.js"></script>
</body>
</html>
