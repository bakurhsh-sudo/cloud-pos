const express = require('express');
const Database = require('better-sqlite3');
const crypto = require('crypto');
const path = require('path');

const db = new Database(process.env.DB_PATH || 'pos.db');
db.exec(`
CREATE TABLE IF NOT EXISTS users(id INTEGER PRIMARY KEY, username TEXT UNIQUE, pin TEXT, role TEXT, name TEXT);
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY, user_id INTEGER);
CREATE TABLE IF NOT EXISTS products(id INTEGER PRIMARY KEY, name_ar TEXT, name_en TEXT, price REAL, category TEXT);
CREATE TABLE IF NOT EXISTS orders(id INTEGER PRIMARY KEY, table_no TEXT, waiter TEXT, items TEXT, total REAL, method TEXT, day TEXT, created_at TEXT);
CREATE TABLE IF NOT EXISTS expenses(id INTEGER PRIMARY KEY, company TEXT, invoice_no TEXT, amount REAL, day TEXT, created_at TEXT);
`);

const hash = p => crypto.createHash('sha256').update('dmq' + p).digest('hex');
const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Qatar' });
const nowStr = () => new Date().toLocaleString('en-GB', { timeZone: 'Asia/Qatar' });

if (!db.prepare('SELECT 1 FROM users').get()) {
  db.prepare('INSERT INTO users(username,pin,role,name) VALUES(?,?,?,?)').run('admin', hash('1234'), 'admin', 'المدير');
}

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

const auth = (req, res, next) => {
  const s = db.prepare('SELECT u.* FROM sessions s JOIN users u ON u.id=s.user_id WHERE s.token=?').get(req.headers['x-token'] || '');
  if (!s) return res.status(401).json({ error: 'unauthorized' });
  req.user = s; next();
};
const adminOnly = (req, res, next) => req.user.role === 'admin' ? next() : res.status(403).json({ error: 'admin only' });

app.post('/api/login', (req, res) => {
  const { username, pin } = req.body;
  const u = db.prepare('SELECT * FROM users WHERE username=? AND pin=?').get(username, hash(pin || ''));
  if (!u) return res.status(401).json({ error: 'بيانات الدخول خاطئة' });
  const token = crypto.randomBytes(24).toString('hex');
  db.prepare('INSERT INTO sessions VALUES(?,?)').run(token, u.id);
  res.json({ token, name: u.name, role: u.role });
});

app.get('/api/products', auth, (req, res) => res.json(db.prepare('SELECT * FROM products ORDER BY category,id').all()));
app.post('/api/products', auth, (req, res) => {
  const p = req.body;
  const r = db.prepare('INSERT INTO products(name_ar,name_en,price,category) VALUES(?,?,?,?)').run(p.name_ar, p.name_en || '', +p.price, p.category || 'عام');
  res.json({ id: r.lastInsertRowid });
});
app.put('/api/products/:id', auth, (req, res) => {
  const p = req.body;
  db.prepare('UPDATE products SET name_ar=?,name_en=?,price=? WHERE id=?').run(p.name_ar, p.name_en || '', +p.price, req.params.id);
  res.json({ ok: true });
});
app.delete('/api/products/:id', auth, adminOnly, (req, res) => {
  db.prepare('DELETE FROM products WHERE id=?').run(req.params.id);
  res.json({ ok: true });
});

app.post('/api/orders', auth, (req, res) => {
  const { table_no, items, method } = req.body;
  const total = items.reduce((s, i) => s + i.price * i.qty, 0);
  const r = db.prepare('INSERT INTO orders(table_no,waiter,items,total,method,day,created_at) VALUES(?,?,?,?,?,?,?)')
    .run(table_no || '', req.user.name, JSON.stringify(items), total, method, today(), nowStr());
  res.json({ id: r.lastInsertRowid, total, created_at: nowStr() });
});

app.get('/api/expenses', auth, (req, res) => res.json(db.prepare('SELECT * FROM expenses WHERE day=? ORDER BY id').all(req.query.day || today())));
app.post('/api/expenses', auth, (req, res) => {
  const e = req.body;
  db.prepare('INSERT INTO expenses(company,invoice_no,amount,day,created_at) VALUES(?,?,?,?,?)').run(e.company, e.invoice_no || '', +e.amount, today(), nowStr());
  res.json({ ok: true });
});
app.delete('/api/expenses/:id', auth, adminOnly, (req, res) => {
  db.prepare('DELETE FROM expenses WHERE id=?').run(req.params.id);
  res.json({ ok: true });
});

app.get('/api/report', auth, (req, res) => {
  const day = req.query.day || today();
  const sum = m => db.prepare('SELECT COALESCE(SUM(total),0) t, COUNT(*) c FROM orders WHERE day=? AND method=?').get(day, m);
  const cash = sum('cash'), card = sum('card');
  const expenses = db.prepare('SELECT * FROM expenses WHERE day=? ORDER BY id').all(day);
  const totalExp = expenses.reduce((s, e) => s + e.amount, 0);
  res.json({
    day, cash: cash.t, card: card.t, orders: cash.c + card.c,
    sales: cash.t + card.t, expenses, totalExp, net: cash.t + card.t - totalExp
  });
});

app.get('/api/users', auth, adminOnly, (req, res) => res.json(db.prepare('SELECT id,username,role,name FROM users').all()));
app.post('/api/users', auth, adminOnly, (req, res) => {
  const u = req.body;
  try {
    db.prepare('INSERT INTO users(username,pin,role,name) VALUES(?,?,?,?)').run(u.username, hash(u.pin), u.role || 'waiter', u.name || u.username);
    res.json({ ok: true });
  } catch (e) { res.status(400).json({ error: 'اسم المستخدم موجود' }); }
});

app.listen(process.env.PORT || 3000, () => console.log('POS running'));
