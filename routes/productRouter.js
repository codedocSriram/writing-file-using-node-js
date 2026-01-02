const express = require("express");
const productController = require("../controller/productController");
const productRouter = express.Router();

productRouter.post("/add", productController.addProduct);

module.exports = productRouter;
