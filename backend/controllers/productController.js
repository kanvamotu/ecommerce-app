const db = require("../config/db");

/* ==============================
   CREATE PRODUCT (Admin)
============================== */
exports.createProduct = async (req, res) => {
  try {
    const { name, description, price, category, stock, image } = req.body;

    const newProduct = await db.query(
      `INSERT INTO products (name, description, price, category, stock, image)
       VALUES ($1,$2,$3,$4,$5,$6)
       RETURNING *`,
      [name, description, price, category, stock, image]
    );

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      product: newProduct.rows[0],
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error creating product",
    });
  }
};


/* ==============================
   GET ALL PRODUCTS
============================== */
exports.getProducts = async (req, res) => {
  try {
    const products = await db.query("SELECT * FROM products");

    res.status(200).json({
      success: true,
      products: products.rows,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching products",
    });
  }
};


/* ==============================
   GET SINGLE PRODUCT
============================== */
exports.getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const product = await db.query(
      "SELECT * FROM products WHERE id = $1",
      [id]
    );

    if (product.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      product: product.rows[0],
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching product",
    });
  }
};


/* ==============================
   UPDATE PRODUCT (Admin)
============================== */
exports.updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, description, price, category, stock, image } = req.body;

    const updatedProduct = await db.query(
      `UPDATE products
       SET name=$1, description=$2, price=$3, category=$4, stock=$5, image=$6
       WHERE id=$7
       RETURNING *`,
      [name, description, price, category, stock, image, id]
    );

    if (updatedProduct.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product: updatedProduct.rows[0],
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error updating product",
    });
  }
};


/* ==============================
   DELETE PRODUCT (Admin)
============================== */
exports.deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedProduct = await db.query(
      "DELETE FROM products WHERE id = $1 RETURNING *",
      [id]
    );

    if (deletedProduct.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error deleting product",
    });
  }
};


/* ==============================
   GET RELATED PRODUCTS
============================== */
exports.getRelatedProducts = async (req, res) => {
  try {
    const { id } = req.params;

    // Step 1: Get current product
    const product = await db.query(
      "SELECT * FROM products WHERE id = $1",
      [id]
    );

    if (product.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found",
      });
    }

    const category = product.rows[0].category;

    // Step 2: Get similar products
    const relatedProducts = await db.query(
      `SELECT * FROM products
       WHERE category = $1 AND id != $2`,
      [category, id]
    );

    res.status(200).json({
      success: true,
      products: relatedProducts.rows,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Error fetching related products",
    });
  }
};