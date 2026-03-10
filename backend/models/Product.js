const db = require("../config/db");

// Get all products
const getAllProducts = async () => {
  const result = await db.query("SELECT * FROM products ORDER BY id DESC");
  return result.rows;
};

// Get single product
const getProductById = async (id) => {
  const result = await db.query(
    "SELECT * FROM products WHERE id = $1",
    [id]
  );
  return result.rows[0];
};

// Create product
const createProduct = async (product) => {
  const { name, price, description, image, category, stock } = product;

  const result = await db.query(
    `INSERT INTO products 
     (name, price, description, image, category, stock)
     VALUES ($1,$2,$3,$4,$5,$6)
     RETURNING *`,
    [name, price, description, image, category, stock]
  );

  return result.rows[0];
};

// Update product
const updateProduct = async (id, product) => {
  const { name, price, description, image, category, stock } = product;

  const result = await db.query(
    `UPDATE products
     SET name=$1, price=$2, description=$3, image=$4, category=$5, stock=$6
     WHERE id=$7
     RETURNING *`,
    [name, price, description, image, category, stock, id]
  );

  return result.rows[0];
};

// Delete product
const deleteProduct = async (id) => {
  await db.query("DELETE FROM products WHERE id = $1", [id]);
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};