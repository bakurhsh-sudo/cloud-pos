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
  lines.push(`إجمالي الكمية / Total Qty: ${sale.items.reduce((s, x) => s + (Number(x.qty) || 1), 0)}`);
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
  const grandTotal = typeof saleData.total === "number"
    ? saleData.total
    : rawItems.reduce((sum, item) => sum + ((Number(item.qty) || 1) * (Number(item.price) || 0)), 0);

  const rowsHtml = rawItems.map((item) => {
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
  }).join("");

  const receiptHtml = `
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8" />
      <title>Receipt - Najmat Dimashq</title>
      <style>
        @page {
          size: 80mm auto;
          margin: 2mm;
        }
        * {
          box-sizing: border-box;
          color: #000000 !important;
          background: #ffffff !important;
        }
        body {
          width: 76mm;
          margin: 0 auto;
          padding: 2px;
          font-family: "Tahoma", "Arial", sans-serif;
          font-size: 12px;
          line-height: 1.35;
          font-weight: 700;
        }
        .center { text-align: center; }
        .star {
          font-size: 30px;
          line-height: 1.05;
          margin: 2px 0 3px;
          font-weight: 900;
        }
        .title-ar { font-size: 16px; font-weight: 900; }
        .title-en { font-size: 12px; font-weight: 700; direction: ltr; }
        .sub-ar { font-size: 13px; font-weight: 800; margin-top: 2px; }
        .sub-en { font-size: 11px; font-weight: 700; direction: ltr; }
        .phones {
          font-size: 11px;
          margin-top: 3px;
          direction: ltr;
        }
        .meta {
          font-size: 10px;
          margin: 4px 0;
        }
        .divider {
          border-top: 1.5px dashed #000;
          margin: 6px 0;
        }
        table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0 3px;
        }
        th, td {
          padding: 3px 4px;
          vertical-align: middle;
          border-bottom: 1px dashed #000;
          border-left: 1.5px solid #000;
        }
        th:last-child, td:last-child {
          border-left: none;
        }
        th {
          font-size: 11px;
          border-top: 1.5px solid #000;
          border-bottom: 1.5px solid #000;
        }
        .col-qty { width: 16%; text-align: center; }
        .col-item { width: 58%; text-align: right; }
        .col-price { width: 26%; text-align: left; direction: ltr; }
        .ar { font-size: 12px; font-weight: 800; }
        .en { font-size: 10px; font-weight: 600; direction: ltr; text-align: right; }
        .summary-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 2px 0;
          font-size: 12px;
        }
        .grand-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 5px 0;
          font-size: 14px;
          font-weight: 900;
          border-top: 1.5px solid #000;
          border-bottom: 1.5px solid #000;
          margin: 5px 0;
        }
        .welcome-ar {
          margin-top: 8px;
          font-size: 13px;
          font-weight: 800;
        }
        .welcome-en {
          font-size: 11px;
          font-weight: 700;
          direction: ltr;
        }
      </style>
    </head>
    <body>
      <div class="center star">★</div>
      <div class="center title-ar">${storeNameAr}</div>
      <div class="center title-en">${storeNameEn}</div>
      <div class="center sub-ar">${branchAr}</div>
      <div class="center sub-en">${branchEn}</div>
      <div class="center phones">هاتف / Tel: ${phones}</div>

      ${saleData.id ? `<div class="center meta">#${saleData.id} | طاولة ${saleData.table || "-"} | ${saleData.time || ""}</div>` : ""}

      <div class="divider"></div>

      <table>
        <thead>
          <tr>
            <th class="col-qty">العدد<br>Qty</th>
            <th class="col-item">الصنف<br>Item</th>
            <th class="col-price">السعر<br>Price</th>
          </tr>
        </thead>
        <tbody>
          ${rowsHtml}
        </tbody>
      </table>

      <div class="divider"></div>

      <div class="summary-row">
        <span>عدد الأصناف / Items Count:</span>
        <span>${itemsCount}</span>
      </div>
      <div class="summary-row">
        <span>إجمالي الكمية / Total Qty:</span>
        <span>${totalQty}</span>
      </div>

      <div class="grand-total">
        <span>المجموع الإجمالي / Grand Total:</span>
        <span>${grandTotal.toFixed(2)} ر.ق</span>
      </div>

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
  const encoded = encodeURIComponent(receiptTextOrSale);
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

  printThermalReceiptBilingual(sale);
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
    attachLongPress(
