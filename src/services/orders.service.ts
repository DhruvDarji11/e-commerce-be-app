import { pool } from "../config/db";

export async function createOrder(userId: number, items: any[]) {
  const client = await pool.connect();

  try {
    await client.query("BEGIN");

    let total = 0;

    for (const item of items) {
      const product = await client.query(
        `
    SELECT *
    FROM products
    WHERE id=$1
    FOR UPDATE
    `,
        [item.product_id]
      );

      if (product.rows.length === 0) throw Error("Product not found");

      const data = product.rows[0];

      if (data.stock < item.quantity) throw Error("Insufficient stock");

      total += data.price * item.quantity;

      await client.query(
        `
        UPDATE products
        SET stock = stock - $1
        WHERE id=$2
    `,
        [item.quantity, item.product_id]
      );
    }

    const order = await client.query(
      `
    INSERT INTO orders
    (user_id,total_amount,status)
    
    VALUES
    ($1,$2,'COMPLETED')
    
    RETURNING *
    `,
      [userId, total]
    );

    const orderId = order.rows[0].id;

    for (const item of items) {
      await client.query(
        `
    INSERT INTO order_items
    (order_id,product_id,quantity,price)
    
    SELECT
    $1,
    id,
    $2,
    price
    
    FROM products
    
    WHERE id=$3
    
    `,
        [orderId, item.quantity, item.product_id]
      );
    }

    await client.query("COMMIT");

    return order.rows[0];
  } catch (error) {
    await client.query("ROLLBACK");

    throw error;
  } finally {
    client.release();
  }
}
