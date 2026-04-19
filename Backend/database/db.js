const mysql = require("mysql2");
const dotenv = require("dotenv");

dotenv.config();

const pool = mysql.createPool(process.env.MYSQL_URL);

// TEST CONNECTION
pool.getConnection((err, connection) => {
  if (err) {
    console.error("❌ DB Connection Failed:", err);
  } else {
    console.log("✅ DB Connected 🚀");
    connection.release();
  }
});

// Query function
const db = (...args) => {
  return new Promise((resolve, reject) => {
    pool.query(...args, (err, results) => {
      if (err) {
        console.error("Database query error:", err);
        reject(err);
      } else {
        resolve(results);
      }
    });
  });
};

module.exports = db;