-- Database Schema for Bule Town Administration Economic Cluster

CREATE TABLE IF NOT EXISTS fayda_sessions (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  full_name TEXT NOT NULL,
  fan_number TEXT NOT NULL,
  verified_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS reports (
  id TEXT PRIMARY KEY,
  unit_id TEXT NOT NULL,
  period_id TEXT NOT NULL,
  title TEXT NOT NULL,
  submitter TEXT NOT NULL,
  summary TEXT NOT NULL,
  file_name TEXT DEFAULT '',
  file_path TEXT DEFAULT '',
  report_date TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS appointments (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  unit_id TEXT NOT NULL,
  apt_date TEXT NOT NULL,
  slot_id TEXT NOT NULL,
  full_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  purpose TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'scheduled',
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS grievances (
  id TEXT PRIMARY KEY,
  code TEXT NOT NULL UNIQUE,
  unit_id TEXT NOT NULL,
  cat_id TEXT NOT NULL,
  full_name TEXT DEFAULT '',
  phone TEXT DEFAULT '',
  details TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'received',
  submitted_date TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS notices (
  id TEXT PRIMARY KEY,
  unit_id TEXT NOT NULL,
  title TEXT NOT NULL,
  body TEXT NOT NULL,
  notice_date TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
