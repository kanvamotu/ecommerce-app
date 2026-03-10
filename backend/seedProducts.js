const axios = require("axios");
const db = require("./config/db");

async function seedProducts() {
  try {
    console.log("Fetching products from DummyJSON...");

    const response = await axios.get("https://dummyjson.com/products");
    const products = response.data.products;

    for (const product of products) {
      await db.query(
        `INSERT INTO products (name, price, description, image, category, stock)
         VALUES ($1,$2,$3,$4,$5,$6)`,
        [
          product.title,
          product.price,
          product.description,
          product.thumbnail,
          product.category,
          product.stock
        ]
      );
    }

    console.log("Products inserted successfully!");
    process.exit();
  } catch (error) {
    console.error("Error inserting products:", error);
    process.exit(1);
  }
}

seedProducts();