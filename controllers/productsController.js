import db from "../config/db.js";

// GET all products
export const getProducts = (req, res) => {
  const sql = `
    SELECT 
      p.PRODUCT_ID AS id,
      p.PRODUCT_NAME AS name,
      p.PRICE AS price,
      p.STOCK AS stock,
      p.IMAGE AS image,
      p.CATEGORY_ID AS category_id,
      c.CATEGORY AS category_name
    FROM products p
    JOIN product_categories c 
      ON p.CATEGORY_ID = c.CATEGORY_ID
    ORDER BY p.PRODUCT_NAME ASC
  `;

  db.query(sql, (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// GET by Category
export const getProductsByCategory = (req, res) => {
  const { id } = req.params;
  const sql = `
    SELECT 
      p.PRODUCT_ID AS id,
      p.PRODUCT_NAME AS name,
      p.PRICE AS price,
      p.STOCK AS stock,
      p.IMAGE AS image,
      p.CATEGORY_ID AS category_id,
      c.CATEGORY AS category_name
    FROM products p
    JOIN product_categories c 
      ON p.CATEGORY_ID = c.CATEGORY_ID
    WHERE p.CATEGORY_ID = ?
    ORDER BY p.PRODUCT_NAME ASC
  `;
  db.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};

// POST
export const insertProduct = (req, res) => {
  const { name, price, stock, category_id, image, created_by } = req.body;

  const sql = `
    INSERT INTO products 
    (PRODUCT_NAME, PRICE, STOCK, CATEGORY_ID, IMAGE, CREATED_AT, CREATED_BY)
    VALUES (?, ?, ?, ?, ?, NOW(), ?)
  `;

  db.query(
    sql,
    [name, price, stock, category_id, image, created_by],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Produk berhasil ditambahkan" });
    }
  );
};

// PUT
export const updateProduct = (req, res) => {
  const { id } = req.params;
  const { name, price, stock, category_id, image, updated_by } = req.body;

  const sql = `
    UPDATE products SET
      PRODUCT_NAME = ?,
      PRICE = ?,
      STOCK = ?,
      CATEGORY_ID = ?,
      IMAGE = ?,
      UPDATED_AT = NOW(),
      UPDATED_BY = ?
    WHERE PRODUCT_ID = ?
  `;

  db.query(
    sql,
    [name, price, stock, category_id, image, updated_by, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Produk berhasil diupdate" });
    }
  );
};

// DELETE
export const deleteProduct = (req, res) => {
  db.query(
    "DELETE FROM products WHERE PRODUCT_ID = ?",
    [req.params.id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Produk berhasil dihapus" });
    }
  );
};
