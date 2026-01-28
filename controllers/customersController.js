import db from "../config/db.js";  


// 1. GET semua customers
export const getCustomers = (req, res) => {
  db.query(
    `SELECT 
        CUST_ID,
        CUST_NAME,
        ADDRESS,
        EMAIL,
        GENDER_ID
     FROM customers`,
    (err, results) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json(results);
    }
  );
};


// Menyimpan data
// sql : insert into customers (name, email) values (?, ?)
export const createCustomer = (req, res) => {
  const { CUST_NAME, ADDRESS, EMAIL, GENDER_ID } = req.body;

  db.query(
    "INSERT INTO customers (CUST_NAME, ADDRESS, EMAIL, GENDER_ID) VALUES (?, ?, ?, ?)",
    [CUST_NAME, ADDRESS, EMAIL, GENDER_ID],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.status(201).json({ message: "Customer berhasil ditambahkan" });
    }
  );
};


// Menampilkan data berdaasa ID
// select * from customers where id = ?
export const getCustomerById = (req, res) => {
  const { id } = req.params;

  db.query(
    `SELECT 
        CUST_ID,
        CUST_NAME,
        ADDRESS,
        EMAIL,
        GENDER_ID
     FROM customers
     WHERE CUST_ID = ? OR CUST_NAME = ?`,
    [id, id],
    (err, results) => {
      if (err) return res.status(500).json({ message: err.message });
      if (results.length === 0) {
        return res.status(404).json({ message: "Customer tidak ditemukan" });
      }
      res.json(results[0]);
    }
  );
};

// Update data
// sql : update customers set name = ?, email = ? where id = ?
export const updateCustomer = (req, res) => {
  const { id } = req.params;
  const { CUST_NAME, ADDRESS, EMAIL, GENDER_ID } = req.body;

  db.query(
    "UPDATE customers SET CUST_NAME=?, ADDRESS=?, EMAIL=?, GENDER_ID=? WHERE CUST_ID=?",
    [CUST_NAME, ADDRESS, EMAIL, GENDER_ID, id],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: "Customer berhasil diupdate" });
    }
  );
};

// Menghapus data
// sql : delete from customers where id = ?
export const deleteCustomer = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM customers WHERE CUST_ID=? OR CUST_NAME=?",
    [id, id],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: "Customer berhasil dihapus" });
    }
  );
};