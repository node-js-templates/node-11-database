const Product = require("../models/productModel");

exports.checkProductId = async () => {
  // Missing product: 404 and { status: "fail", message: "Invalid products id" }.
  // Existing product: call next() and do not send a response.
};

exports.checkProduct = async () => {
  // Missing or empty title: 400 and { status: "fail", message: "Title is required" }.
  // Valid body: call next() and do not send a response.
};

exports.getAllProducts = async () => {
  // 200 and a JSON array of products: [{ id, title, price, description }, ...]
};

exports.getProductById = async () => {
  // 200 and one product: { id, title, price, description }
};

exports.createProduct = async () => {
  // 201 and the created product, including id
};

exports.updateProduct = async () => {
  // 200 and the updated product without id. Keep id in the database row.
};

exports.deleteProduct = async () => {
  // 204 and no body
};
