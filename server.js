import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import customersRoutes from "./routes/customersRoutes.js";
import categoriesRoutes from "./routes/categoriesRoutes.js";
import productsRoutes from "./routes/productsRoutes.js";
import detailPenjualanRoutes from "./routes/detailPenjualanRoutes.js";
import queryRoutes from "./routes/queryRoutes.js";
import tableRoutes from "./routes/tableRoutes.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ROUTES (RAPI & JELAS)
app.use("/customers", customersRoutes);
app.use("/categories", categoriesRoutes);
app.use("/products", productsRoutes);
app.use("/detail-penjualan", detailPenjualanRoutes);
app.use("/query", queryRoutes);
app.use("/table", tableRoutes);

// STATIC IMAGE
app.use(
  "/uploadProducts",
  express.static(path.join(__dirname, "uploadProducts"))
);

app.listen(process.env.PORT, () => {
  console.log(`Server berjalan di http://localhost:${process.env.PORT}`);
});
