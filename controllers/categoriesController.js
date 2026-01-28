import db from "../config/db.js";

//    GET ALL CATEGORIES
export const getCategories = (req, res) => {
  db.query("SELECT * FROM product_categories", (err, results) => {
    if (err) {
      return res.status(500).json({ message: err.message });
    }

    res.json(results);
  });
};

//    INSERT CATEGORY (MANUAL ID)
export const insertCategory = (req, res) => {
  const { CATEGORY_ID, CATEGORY } = req.body;

  if (!CATEGORY_ID || !CATEGORY) {
    return res.status(400).json({
      message: "CATEGORY_ID dan CATEGORY wajib diisi",
    });
  }

  db.query(
    "INSERT INTO product_categories (CATEGORY_ID, CATEGORY) VALUES (?, ?)",
    [CATEGORY_ID, CATEGORY],
    (err) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      res.status(201).json({
        message: "Kategori berhasil ditambahkan",
      });
    }
  );
};

//    GET CATEGORY BY ID
export const showCategory = (req, res) => {
  const { id } = req.params;

  db.query(
    "SELECT * FROM product_categories WHERE CATEGORY_ID = ?",
    [id],
    (err, results) => {
      if (err) return res.status(500).json({ message: err.message });

      if (results.length === 0) {
        return res.status(404).json({ message: "Kategori tidak ditemukan" });
      }

      res.json(results[0]);
    }
  );
};


//    UPDATE CATEGORY
export const updateCategory = (req, res) => {
  const { id } = req.params;
  const { CATEGORY } = req.body;

  if (!CATEGORY) {
    return res.status(400).json({ message: "Nama kategori wajib diisi" });
  }

  db.query(
    "UPDATE product_categories SET CATEGORY = ? WHERE CATEGORY_ID = ?",
    [CATEGORY, id],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });

      res.json({ message: "Kategori berhasil diupdate" });
    }
  );
};


//    DELETE CATEGORY

export const deleteCategory = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM product_categories WHERE CATEGORY_ID = ?",
    [id],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });

      res.json({ message: "Kategori berhasil dihapus" });
    }
  );
    };