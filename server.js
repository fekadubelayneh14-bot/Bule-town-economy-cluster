const express = require("express");
const cors = require("cors");
const path = require("path");
const fs = require("fs");
const multer = require("multer");
const Database = require("better-sqlite3");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

// File upload configuration
const uploadDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });
const upload = multer({
  dest: uploadDir,
  limits: { fileSize: 10 * 1024 * 1024 } // 10 MB limit
});
app.use("/uploads", express.static(uploadDir));

// Initialize SQLite database
const db = new Database(path.join(__dirname, "bule_cluster.db"));
const schema = fs.readFileSync(path.join(__dirname, "schema.sql"), "utf8");
db.exec(schema);

// 1. Fayda / FAN verification endpoint
// Note: Replace digit-length validation with NIDP Fayda e-Signet OIDC verification for production.
app.post("/api/fayda/verify", (req, res) => {
  const { name, fan } = req.body || {};
  const digits = String(fan || "").replace(/\D/g, "");
  if (!name || (digits.length !== 12 && digits.length !== 16)) {
    return res.status(400).json({ error: "Valid name and 12/16-digit FAN/FIN required." });
  }
  db.prepare("INSERT INTO fayda_sessions (full_name, fan_number) VALUES (?, ?)").run(name.trim(), digits);
  res.json({ verified: true, name: name.trim(), fanLast4: digits.slice(-4) });
});

// 2. Periodic Reports API
app.get("/api/reports", (req, res) => {
  const rows = db.prepare("SELECT * FROM reports ORDER BY created_at DESC").all();
  res.json(rows);
});

app.post("/api/reports", upload.single("file"), (req, res) => {
  const { unitId, periodId, title, submitter, summary } = req.body || {};
  if (!unitId || !periodId || !title || !submitter || !summary) {
    return res.status(400).json({ error: "Missing required report fields." });
  }
  const id = "rep-" + Date.now();
  const reportDate = new Date().toISOString().slice(0, 10);
  const fileName = req.file ? req.file.originalname : "";
  const filePath = req.file ? `/uploads/${req.file.filename}` : "";

  db.prepare(`
    INSERT INTO reports (id, unit_id, period_id, title, submitter, summary, file_name, file_path, report_date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, unitId, periodId, title.trim(), submitter.trim(), summary.trim(), fileName, filePath, reportDate);

  res.status(201).json({ id, unitId, periodId, title, submitter, summary, fileName, filePath, date: reportDate });
});

app.delete("/api/reports/:id", (req, res) => {
  db.prepare("DELETE FROM reports WHERE id = ?").run(req.params.id);
  res.json({ deleted: true });
});

// 3. Appointments API
app.get("/api/appointments", (req, res) => {
  const rows = db.prepare("SELECT * FROM appointments ORDER BY created_at DESC").all();
  res.json(rows);
});

app.post("/api/appointments", (req, res) => {
  const { unitId, date, slotId, name, phone, purpose } = req.body || {};
  if (!unitId || !date || !slotId || !name || !phone || !purpose) {
    return res.status(400).json({ error: "Missing required appointment fields." });
  }
  const id = "apt-" + Date.now();
  const code = "APT-" + Math.floor(1000 + Math.random() * 9000);
  db.prepare(`
    INSERT INTO appointments (id, code, unit_id, apt_date, slot_id, full_name, phone, purpose)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, code, unitId, date, slotId, name.trim(), phone.trim(), purpose.trim());
  res.status(201).json({ id, code, unitId, date, slotId, name, phone, purpose });
});

app.delete("/api/appointments/:id", (req, res) => {
  db.prepare("DELETE FROM appointments WHERE id = ?").run(req.params.id);
  res.json({ deleted: true });
});

// 4. Grievances / Complaints API
app.get("/api/grievances", (req, res) => {
  const rows = db.prepare("SELECT * FROM grievances ORDER BY created_at DESC").all();
  res.json(rows);
});

app.post("/api/grievances", (req, res) => {
  const { unitId, catId, name, phone, details } = req.body || {};
  if (!unitId || !catId || !details) {
    return res.status(400).json({ error: "Missing required grievance fields." });
  }
  const id = "grv-" + Date.now();
  const code = "GRV-" + Math.floor(1000 + Math.random() * 9000);
  const date = new Date().toISOString().slice(0, 10);
  db.prepare(`
    INSERT INTO grievances (id, code, unit_id, cat_id, full_name, phone, details, submitted_date)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, code, unitId, catId, (name || "").trim(), (phone || "").trim(), details.trim(), date);
  res.status(201).json({ id, code, unitId, catId, name, phone, details, date, status: "received" });
});

// 5. Public Notices API
app.get("/api/notices", (req, res) => {
  const rows = db.prepare("SELECT * FROM notices ORDER BY created_at DESC").all();
  res.json(rows);
});

app.post("/api/notices", (req, res) => {
  const { unitId, title, body } = req.body || {};
  if (!unitId || !title || !body) {
    return res.status(400).json({ error: "Missing required notice fields." });
  }
  const id = "not-" + Date.now();
  const date = new Date().toISOString().slice(0, 10);
  db.prepare(`
    INSERT INTO notices (id, unit_id, title, body, notice_date)
    VALUES (?, ?, ?, ?, ?)
  `).run(id, unitId, title.trim(), body.trim(), date);
  res.status(201).json({ id, unitId, title, body, date });
});

app.listen(PORT, () => {
  console.log(`Bule Economic Cluster server running at http://localhost:${PORT}`);
});
