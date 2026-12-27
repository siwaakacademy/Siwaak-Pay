import * as SQLite from "expo-sqlite";

export const db = SQLite.openDatabaseSync("siwaak-pay.db");

export type DemoUser = {
  id: number;
  full_name: string;
  account_number: string;
  phone: string;
  pin: string;
  balance_kobo: number;
};

export type DemoTransaction = {
  id: number;
  reference: string;
  sender_account: string;
  recipient_account: string;
  recipient_name: string;
  amount_kobo: number;
  narration: string;
  status: string;
  created_at: string;
};

export async function initializeDatabase() {
  db.execSync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      full_name TEXT NOT NULL,
      account_number TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL UNIQUE,
      pin TEXT NOT NULL,
      balance_kobo INTEGER NOT NULL DEFAULT 0,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference TEXT NOT NULL UNIQUE,
      sender_account TEXT NOT NULL,
      recipient_account TEXT NOT NULL,
      recipient_name TEXT NOT NULL,
      amount_kobo INTEGER NOT NULL,
      narration TEXT NOT NULL,
      status TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
  `);

  const count = db.getFirstSync<{ count: number }>("SELECT COUNT(*) AS count FROM users");
  if ((count?.count ?? 0) === 0) {
    const samples = [
      ["Amina Yusuf", "2000000001", "08030000001", 25000000],
      ["Abdullah Musa", "2000000002", "08030000002", 18000000],
      ["Maryam Bello", "2000000003", "08030000003", 9500000],
      ["Ibrahim Sani", "2000000004", "08030000004", 42000000],
      ["Zainab Ahmed", "2000000005", "08030000005", 12500000]
    ] as const;
    const insert = db.prepareSync(
      "INSERT INTO users (full_name, account_number, phone, pin, balance_kobo) VALUES (?, ?, ?, '1234', ?)"
    );
    try {
      for (const user of samples) insert.executeSync(user);
    } finally {
      insert.finalizeSync();
    }
  }
}

export function getUser(accountNumber: string) {
  return db.getFirstSync<DemoUser>(
    "SELECT id, full_name, account_number, phone, pin, balance_kobo FROM users WHERE account_number = ?",
    [accountNumber]
  );
}

export function registerUser(fullName: string, phone: string, pin: string) {
  const accountNumber = String(Math.floor(1000000000 + Math.random() * 9000000000));
  db.runSync(
    "INSERT INTO users (full_name, account_number, phone, pin, balance_kobo) VALUES (?, ?, ?, ?, 0)",
    [fullName.trim(), accountNumber, phone.trim(), pin]
  );
  return accountNumber;
}

export function getTransactions(accountNumber: string) {
  return db.getAllSync<DemoTransaction>(
    "SELECT * FROM transactions WHERE sender_account = ? OR recipient_account = ? ORDER BY id DESC",
    [accountNumber, accountNumber]
  );
}

export function transferFunds(
  senderAccount: string,
  recipientAccount: string,
  amountNaira: number,
  narration: string,
  pin: string
) {
  if (!Number.isFinite(amountNaira) || amountNaira <= 0 || amountNaira > 5000000) {
    throw new Error("Enter a valid amount between ₦1 and ₦5,000,000.");
  }
  if (senderAccount === recipientAccount) throw new Error("You cannot transfer to your own account.");

  const amountKobo = Math.round(amountNaira * 100);
  const reference = `SWP${Date.now()}${Math.floor(Math.random() * 1000)}`;

  db.withTransactionSync(() => {
    const sender = db.getFirstSync<DemoUser>(
      "SELECT id, full_name, account_number, phone, pin, balance_kobo FROM users WHERE account_number = ?",
      [senderAccount]
    );
    const recipient = db.getFirstSync<DemoUser>(
      "SELECT id, full_name, account_number, phone, pin, balance_kobo FROM users WHERE account_number = ?",
      [recipientAccount]
    );

    if (!sender) throw new Error("Sender account not found.");
    if (!recipient) throw new Error("Recipient account not found in this demo.");
    if (sender.pin !== pin) throw new Error("Incorrect transaction PIN.");
    if (sender.balance_kobo < amountKobo) throw new Error("Insufficient demo balance.");

    db.runSync("UPDATE users SET balance_kobo = balance_kobo - ? WHERE account_number = ?", [amountKobo, senderAccount]);
    db.runSync("UPDATE users SET balance_kobo = balance_kobo + ? WHERE account_number = ?", [amountKobo, recipientAccount]);
    db.runSync(
      "INSERT INTO transactions (reference, sender_account, recipient_account, recipient_name, amount_kobo, narration, status) VALUES (?, ?, ?, ?, ?, ?, 'SUCCESSFUL')",
      [reference, senderAccount, recipientAccount, recipient.full_name, amountKobo, narration.trim() || "Demo transfer"]
    );
  });

  return reference;
}