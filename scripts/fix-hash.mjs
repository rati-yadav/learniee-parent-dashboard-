import bcrypt from "../node_modules/bcryptjs/index.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, "../data/db.json");

const password = "test123456";
const hash = await bcrypt.hash(password, 12);

// verify it works
const ok = await bcrypt.compare(password, hash);
console.log("Hash:", hash);
console.log("Verify:", ok);

// Patch db.json
const db = JSON.parse(fs.readFileSync(DB_PATH, "utf-8"));
if (db.users[0]) {
  db.users[0].passwordHash = hash;
  fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2), "utf-8");
  console.log("db.json updated.");
}
