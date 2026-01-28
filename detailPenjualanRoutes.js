import express from "express";
import {getDetailPenjualan, showDetailPenjualan, insertDetailPenjualan} from "../controllers/detailPenjualanController.js";

const router = express.Router();

router.get("/", getDetailPenjualan);
router.get("/:penjualan_id", showDetailPenjualan);
router.post("/", insertDetailPenjualan);

export default router;
