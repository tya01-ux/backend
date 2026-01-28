import db from "../config/db.js";

// GET semua detail penjualan
export const getDetailPenjualan = (req, res) => {
  const sql = `
    SELECT dp.*, p.PRODUCT_NAME
    FROM detail_penjualan dp
    JOIN products p ON dp.PRODUCT_ID = p.PRODUCT_ID
  `;

  db.query(sql, (err, results) => {
    if (err) {
      console.log("ERROR GET DETAIL:", err);
      return res.status(500).json({ message: err.message });
    }
    res.json(results);
  });
};

// GET detail penjualan berdasarkan ORDER_ID
export const showDetailPenjualan = (req, res) => {
  const { penjualan_id } = req.params;

  const sql = `
    SELECT dp.*, p.PRODUCT_NAME
    FROM detail_penjualan dp
    JOIN products p ON dp.PRODUCT_ID = p.PRODUCT_ID
    WHERE dp.ORDER_ID = ?
  `;

  db.query(sql, [penjualan_id], (err, results) => {
    if (err) {
      console.log("ERROR SHOW DETAIL:", err);
      return res.status(500).json({ message: err.message });
    }
    res.json(results);
  });
};

// POST tambah detail penjualan
export const insertDetailPenjualan = (req, res) => {
  const { penjualan_id, product_id, qty, harga } = req.body;
  const subtotal = qty * harga;

  const insertSql = `
    INSERT INTO detail_penjualan
    (ORDER_ID, PRODUCT_ID, QTY, PRICE)
    VALUES (?, ?, ?, ?)
  `;

  const updateTotalSql = `
    UPDATE penjualan
    SET TOTAL = TOTAL + ?
    WHERE ORDER_ID = ?
  `;

  db.query(insertSql, [penjualan_id, product_id, qty, harga], (err) => {
    if (err) {
      console.log("ERROR INSERT DETAIL:", err);
      return res.status(500).json({ message: err.message });
    }

    db.query(updateTotalSql, [subtotal, penjualan_id], (err2) => {
      if (err2) {
        console.log("ERROR UPDATE TOTAL:", err2);
        return res.status(500).json({ message: err2.message });
      }

      res.status(201).json({
        message: "Detail penjualan berhasil ditambahkan",
      });
    });
  });
};
