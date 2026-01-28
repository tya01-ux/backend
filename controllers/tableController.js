import db from "../config/db.js";

// 6. Profit penjualan bulanan tahun sebelumnya per produk
export const getLabaBulananPerProduk = (req, res) => {
  const query = `
    SELECT 
      p.PRODUCT_NAME AS product_name,

      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 1  THEN od.QTY * od.PRICE ELSE 0 END) AS Januari,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 2  THEN od.QTY * od.PRICE ELSE 0 END) AS Februari,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 3  THEN od.QTY * od.PRICE ELSE 0 END) AS Maret,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 4  THEN od.QTY * od.PRICE ELSE 0 END) AS April,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 5  THEN od.QTY * od.PRICE ELSE 0 END) AS Mei,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 6  THEN od.QTY * od.PRICE ELSE 0 END) AS Juni,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 7  THEN od.QTY * od.PRICE ELSE 0 END) AS Juli,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 8  THEN od.QTY * od.PRICE ELSE 0 END) AS Agustus,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 9  THEN od.QTY * od.PRICE ELSE 0 END) AS September,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 10 THEN od.QTY * od.PRICE ELSE 0 END) AS Oktober,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 11 THEN od.QTY * od.PRICE ELSE 0 END) AS November,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 12 THEN od.QTY * od.PRICE ELSE 0 END) AS Desember

    FROM penjualan o
    INNER JOIN detail_penjualan od ON o.ORDER_ID = od.ORDER_ID
    INNER JOIN products p ON od.PRODUCT_ID = p.PRODUCT_ID
    WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
    GROUP BY p.PRODUCT_ID, p.PRODUCT_NAME
    ORDER BY p.PRODUCT_NAME
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

// 7. Penjualan bulanan tahun sebelumnya per produk
export const getPenjualanBulananPerProduk = (req, res) => {
  const query = `
    SELECT 
      p.PRODUCT_NAME AS product_name,

      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 1  THEN od.QTY ELSE 0 END) AS Januari,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 2  THEN od.QTY ELSE 0 END) AS Februari,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 3  THEN od.QTY ELSE 0 END) AS Maret,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 4  THEN od.QTY ELSE 0 END) AS April,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 5  THEN od.QTY ELSE 0 END) AS Mei,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 6  THEN od.QTY ELSE 0 END) AS Juni,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 7  THEN od.QTY ELSE 0 END) AS Juli,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 8  THEN od.QTY ELSE 0 END) AS Agustus,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 9  THEN od.QTY ELSE 0 END) AS September,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 10 THEN od.QTY ELSE 0 END) AS Oktober,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 11 THEN od.QTY ELSE 0 END) AS November,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 12 THEN od.QTY ELSE 0 END) AS Desember,
      SUM(od.QTY) AS Total_Tahunan

    FROM penjualan o
    INNER JOIN detail_penjualan od ON o.ORDER_ID = od.ORDER_ID
    INNER JOIN products p ON od.PRODUCT_ID = p.PRODUCT_ID
    WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
    GROUP BY p.PRODUCT_ID, p.PRODUCT_NAME
    ORDER BY p.PRODUCT_NAME
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

// 8. Jumlah order bulanan tahun sebelumnya per customer
export const getPesananBulananPerPelanggan = (req, res) => {
  const query = `
    SELECT 
      c.CUST_NAME AS customer_name,

      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 1  THEN 1 ELSE 0 END) AS Januari,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 2  THEN 1 ELSE 0 END) AS Februari,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 3  THEN 1 ELSE 0 END) AS Maret,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 4  THEN 1 ELSE 0 END) AS April,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 5  THEN 1 ELSE 0 END) AS Mei,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 6  THEN 1 ELSE 0 END) AS Juni,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 7  THEN 1 ELSE 0 END) AS Juli,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 8  THEN 1 ELSE 0 END) AS Agustus,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 9  THEN 1 ELSE 0 END) AS September,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 10 THEN 1 ELSE 0 END) AS Oktober,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 11 THEN 1 ELSE 0 END) AS November,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 12 THEN 1 ELSE 0 END) AS Desember,
      COUNT(o.ORDER_ID) AS Total_Tahunan

    FROM penjualan o
    INNER JOIN customers c ON o.CUST_ID = c.CUST_ID
    WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
    GROUP BY c.CUST_ID, c.CUST_NAME
    ORDER BY c.CUST_NAME
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

//  9. Total nominal order per customer pada tahun sebelumnya
export const getPesananNominalPelangganTahunLalu = (req, res) => {
  const query = `
    SELECT
      c.CUST_NAME AS customer_name,

      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 1  THEN o.TOTAL ELSE 0 END) AS Januari,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 2  THEN o.TOTAL ELSE 0 END) AS Februari,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 3  THEN o.TOTAL ELSE 0 END) AS Maret,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 4  THEN o.TOTAL ELSE 0 END) AS April,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 5  THEN o.TOTAL ELSE 0 END) AS Mei,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 6  THEN o.TOTAL ELSE 0 END) AS Juni,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 7  THEN o.TOTAL ELSE 0 END) AS Juli,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 8  THEN o.TOTAL ELSE 0 END) AS Agustus,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 9  THEN o.TOTAL ELSE 0 END) AS September,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 10 THEN o.TOTAL ELSE 0 END) AS Oktober,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 11 THEN o.TOTAL ELSE 0 END) AS November,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 12 THEN o.TOTAL ELSE 0 END) AS Desember,
      SUM(o.TOTAL) AS Total_Tahunan

    FROM penjualan o
    INNER JOIN customers c ON o.CUST_ID = c.CUST_ID
    WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
    GROUP BY c.CUST_ID, c.CUST_NAME
    ORDER BY c.CUST_NAME
    LIMIT 15
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};

// 10. Jumlah layanan bulanan oleh masing-masing kasir pada tahun sebelumnya
export const getLayananBulananTahunLalu = (req, res) => {
  const query = `
    SELECT 
      c.USERNAME AS cashier_name,

      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 1  THEN 1 ELSE 0 END) AS Januari,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 2  THEN 1 ELSE 0 END) AS Februari,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 3  THEN 1 ELSE 0 END) AS Maret,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 4  THEN 1 ELSE 0 END) AS April,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 5  THEN 1 ELSE 0 END) AS Mei,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 6  THEN 1 ELSE 0 END) AS Juni,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 7  THEN 1 ELSE 0 END) AS Juli,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 8  THEN 1 ELSE 0 END) AS Agustus,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 9  THEN 1 ELSE 0 END) AS September,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 10 THEN 1 ELSE 0 END) AS Oktober,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 11 THEN 1 ELSE 0 END) AS November,
      SUM(CASE WHEN MONTH(o.ORDER_DATE) = 12 THEN 1 ELSE 0 END) AS Desember,
      COUNT(o.ORDER_ID) AS Total_Tahunan

    FROM penjualan o
    INNER JOIN cashiers c ON o.USER_ID = c.USER_ID
    WHERE YEAR(o.ORDER_DATE) = YEAR(CURDATE()) - 1
    GROUP BY c.USER_ID, c.USERNAME
    ORDER BY c.USERNAME
  `;

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(results);
  });
};