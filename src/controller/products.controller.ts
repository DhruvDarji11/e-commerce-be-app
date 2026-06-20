import { Request, Response } from "express";
import { ProductsService } from "../services/products.service";

const service = new ProductsService();

export class ProductController {
  static async getAll(req: Request, res: Response) {
    const products = await service.getProducts();

    res.json({
      success: true,
      data: products,
    });
  }
}
