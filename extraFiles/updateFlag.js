const mysql = require("mysql2/promise");
const fs = require("fs");
const csv = require("csv-parser");

(async () => {
  // 1. MySQL connection
  const connection = await mysql.createConnection({
  host: '10.236.2.140',
  user: 'bitzup_crypto_user',
  password: 'shjghy167827HJG8H9Pr',
  database: 'bitzup_crypto_db',
  });

  const updates = [];

  // 2. Read CSV
  fs.createReadStream("countries.csv")
    .pipe(csv())
    .on("data", (row) => {
      // Assuming CSV columns: Name,img
      const name = row.Name?.trim();
      const img = row.img?.trim();

      if (name && img) {
        updates.push({ name, img });
      }
    })
    .on("end", async () => {
      console.log(`Read ${updates.length} rows from CSV.`);

      // 3. Update DB
      for (const { name, img } of updates) {
        const [result] = await connection.execute(
          "UPDATE countries SET flag = ? WHERE name = ?",
          [img, name]
        );

        if (result.affectedRows > 0) {
          console.log(`✅ Updated: ${name}`);
        } else {
          console.log(`⚠️ No match found: ${name}`);
        }
      }

      await connection.end();
      console.log("Done updating flags.");
    });
})();
