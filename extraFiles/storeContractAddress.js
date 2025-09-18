const mysql = require('mysql2/promise');
const ExcelJS = require('exceljs');

async function exportToExcel() {
  const connection = await mysql.createConnection({
    host: '10.236.2.140',
    user: 'bitzup_crypto_user',
    password: 'shjghy167827HJG8H9Pr',
    database: 'bitzup_crypto_db',
  });

  const [rows] = await connection.execute(`
    SELECT 
        c.coin, 
        c.symbol, 
        cn.contract_address,
        ch.chain_name
    FROM 
        currency_network cn
    JOIN 
        currencies c ON cn.currency_id = c.currency_id
    JOIN 
        chains ch ON cn.network_id = ch.chain_id
  `);

  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet('Currency Contracts');

  // Add header row
  worksheet.columns = [
    { header: 'Coin', key: 'coin', width: 20 },
    { header: 'Symbol', key: 'symbol', width: 20 },
    { header: 'Contract Address', key: 'contract_address', width: 45 },
    { header: 'Chain Name', key: 'chain_name', width: 25 },
  ];

  // Add data rows
  rows.forEach(row => {
    worksheet.addRow({
      coin: row.coin,
      symbol: row.symbol,
      contract_address: row.contract_address,
      chain_name: row.chain_name,
    });
  });

  await workbook.xlsx.writeFile('currency_contracts_with_chain.xlsx');
  console.log('Excel file created: currency_contracts_with_chain.xlsx');

  await connection.end();
}

exportToExcel().catch(console.error);
