import express from "express";
import {getProducts, getProductsByCategory, insertProduct, updateProduct, deleteProduct} from "../controllers/productsController.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/category/:id", getProductsByCategory);
router.post("/", insertProduct);
router.put("/:id", updateProduct);
router.delete("/:id", deleteProduct);

export default router;
