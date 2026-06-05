import { Router } from "express";
const router = Router();
import invoiceController from "../controllers/invoiceController.js";

router.post("/invoices", invoiceController.createInvoice);

export default router;
