import { Router } from "express";
import { ProductController } from "../controller/products.controller";

const router = Router();

router.get("/", ProductController.getAll);
export default router;
