import express from "express";
import {getLabaBulananPerProduk, getPenjualanBulananPerProduk, getPesananBulananPerPelanggan, getPesananNominalPelangganTahunLalu, getLayananBulananTahunLalu} from "../controllers/tableController.js";

const router = express.Router();

router.get("/LabaBulananPerProduk", getLabaBulananPerProduk);
router.get("/PenjualanBulananPerProduk", getPenjualanBulananPerProduk);
router.get("/PesananBulananPerPelanggan", getPesananBulananPerPelanggan);
router.get("/PesananNominalPelangganTahunLalu", getPesananNominalPelangganTahunLalu);
router.get("/LayananBulananTahunLalu", getLayananBulananTahunLalu);

export default router;
