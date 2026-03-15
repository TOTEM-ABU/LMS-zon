const { db } = require("./config/database");
require("./models/index.model");

async function fix() {
  try {
    console.log("Synchronizing database with alter: true...");
    await db.sync({ alter: true });
    console.log("🟢 Database synchronized successfully!");
    process.exit(0);
  } catch (err) {
    console.error("🔴 Synchronization error:", err);
    process.exit(1);
  }
}

fix();
