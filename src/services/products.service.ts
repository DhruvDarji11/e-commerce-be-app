import { Request, Response } from "express";
import { pool } from "../config/db";
import { ProductRepository } from "../repository/product.repository";

export class ProductsService {
  // Mock data store matching our entity type
  private repository = new ProductRepository();

  getProducts() {
    return this.repository.findAll();
  }
  async createProduct(req: Request, res: Response) {
    const { name, price, stock } = req.body;

    const result = await pool.query(
      `
    INSERT INTO products
    (name,price,stock)
    
    VALUES($1,$2,$3)
    
    RETURNING *
    `,
      [name, price, stock]
    );

    res.json(result.rows[0]);
  }
}
