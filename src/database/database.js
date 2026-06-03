import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("expenses.db");

export function createTable() {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      descricao TEXT NOT NULL,
      categoria TEXT NOT NULL,
      valor REAL NOT NULL,
      data TEXT NOT NULL
    );
  `);
}

export function addExpense(expense) {
  db.runSync(
    `
    INSERT INTO expenses
    (descricao,categoria,valor,data)
    VALUES (?,?,?,?)
    `,
    [
      expense.descricao,
      expense.categoria,
      expense.valor,
      expense.data,
    ]
  );
}

export function getExpenses() {
  return db.getAllSync(
    "SELECT * FROM expenses ORDER BY id DESC"
  );
}