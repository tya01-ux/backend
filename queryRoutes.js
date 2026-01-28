import express from "express";
import {getPenjualanTerbaikTahunLalu, getPembeliTerbanyakTahunLalu,getTopOrderanNilaiTerbesarTahunLalu, getTop10ProdukTerlarisTahunLalu, getTopPembeliDenganjumlahItemTerbanyakTahunLalu} from "../controllers/queryControler.js";

const router = express.Router();

router.get("/penjualan-terbaik-tahun-lalu", getPenjualanTerbaikTahunLalu);
router.get("/pembeli-terbanyak-tahun-lalu", getPembeliTerbanyakTahunLalu);
router.get("/top-orderan-nilai-terbesar-tahun-lalu", getTopOrderanNilaiTerbesarTahunLalu);
router.get("/top-10-produk-terlaris-tahun-lalu", getTop10ProdukTerlarisTahunLalu);
router.get("/top-pembeli-dengan-jumlah-item-terbanyak-tahun-lalu", getTopPembeliDenganjumlahItemTerbanyakTahunLalu);


export default router;
