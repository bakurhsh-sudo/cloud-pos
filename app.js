const RECEIPT_BRAND = {
  star: "★",
  nameAr: "مطعم نجمة دمشق",
  nameEn: "NAJMAT DIMASHQ RESTAURANT",
  branchAr: "فرع المنتزه",
  phones: "هاتف 44255336-44355227",
  currencyAr: "ر.ق",
  currencyEn: "QAR",
  welcomeAr: "أهلاً وسهلاً .. تشرفتا بزيارتكم",
  welcomeEn: "Welcome .. Honored by Your Visit"
};

function padRight(str, len) {
  const s = String(str ?? "");
  return s.length >= len ? s.slice(0, len) : s + " ".repeat(len - s.length);
}

function padLeft(str, len) {
  const s = String(str ?? "");
  return s.length >= len ? s.slice(0, len) : " ".repeat(len - s.length) + s;
}

function formatReceiptDateTime(dateObj) {
  const d = dateObj instanceof Date && !isNaN(dateObj) ? dateObj : new Date();
  const dateStr = d.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric"
  });
  const timeStr = d.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true
  });
  return `${dateStr} | ${timeStr}`;
}

function getCashierTopHeaderLines(sale) {
  const orderNo = sale?.id || sale?.orderNo || "POS";
  const methodLabel =
    sale?.method === "card"
      ? "بطاقة / CARD"
      : sale?.method === "cash"
      ? "نقداً / CASH"
      : "فاتورة / RECEIPT";

  return [
    padLeft(RECEIPT_BRAND.star, 17),
    padLeft(RECEIPT_BRAND.nameAr, 22),
    RECEIPT_BRAND.nameEn,
    padLeft(RECEIPT_BRAND.branchAr, 19),
    padLeft(RECEIPT_BRAND.phones, 27),
    "================================",
    `رقم الطلب: ${orderNo}`,
    `التاريخ: ${formatReceiptDateTime(sale?.createdAt ? new Date(sale.createdAt) : new Date())}`,
    `الدفع: ${methodLabel}`,
    "--------------------------------",
    `${padRight("العدد", 5)} ${padRight("الصنف", 16)} ${padLeft("المجموع", 9)}`,
    "--------------------------------"
  ];
}

function getCashierMiddleItemsLines(sale) {
  const items = Array.isArray(sale?.items) && sale.items.length ? sale.items : getCart();
  if (!items.length) {
    return ["لا توجد أصناف / No Items"];
  }

  const lines = [];
  items.forEach((item) => {
    const qty = Number(item.qty) || 1;
    const price = Number(item.price) || 0;
    const lineTotal = (qty * price).toFixed(2);
    const arName = item.ar || item.en || "صنف";
    const enName = item.en || "";

    lines.push(
      `${padRight(qty + "x", 5)} ${padRight(arName, 16)} ${padLeft(lineTotal, 9)}`
    );
    if (enName && enName !== arName) {
      lines.push(`     ${enName} (${price.toFixed(2)} ${RECEIPT_BRAND.currencyEn})`);
    } else if (qty > 1) {
      lines.push(`     سعر الوحدة: ${price.toFixed(2)} ${RECEIPT_BRAND.currencyAr}`);
    }
  });

  return lines;
}

function getCashierBottomSummaryLines(sale) {
  const items = Array.isArray(sale?.items) && sale.items.length ? sale.items : getCart();
  const total = typeof sale?.total === "number" ? sale.total : getTotal();
  const qtyTotal = items.reduce((sum, item) => sum + (Number(item.qty) || 1), 0);

  return [
    "--------------------------------",
    `عدد الأصناف: ${items.length}   |   الكميات: ${qtyTotal}`,
    "================================",
    `الإجمالي / TOTAL: ${total.toFixed(2)} ${RECEIPT_BRAND.currencyAr} (${RECEIPT_BRAND.currencyEn})`,
    "================================",
    padLeft(RECEIPT_BRAND.welcomeAr, 28),
    padLeft(RECEIPT_BRAND.welcomeEn, 30),
    "\n\n"
  ];
}

function buildProfessionalReceiptText(sale) {
  return [
    ...getCashierTopHeaderLines(sale),
    ...getCashierMiddleItemsLines(sale),
    ...getCashierBottomSummaryLines(sale)
  ].join("\n");
}

function sendProfessionalReceiptToRawbt(sale) {
  const text = buildProfessionalReceiptText(sale);
  const encoded = encodeURIComponent(text);
  const rawbtIntent = `intent:${encoded}#Intent;scheme=rawbt;package=ru.a402d.rawbtprinter;end;`;
  window.location.href = rawbtIntent;
}
