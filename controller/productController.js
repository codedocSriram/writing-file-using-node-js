const fs = require("fs");
const productData = require("../data/products.json");
const addProduct = (req, res) => {
  try {
    const productname = req.body.productname;
    const productprice = req.body.productprice;
    const newProduct = { productname, productprice };
    productData.push(newProduct);
    fs.writeFile("./data/products.json", JSON.stringify(productData), err => {
      if (err) {
        console.log(err);
      } else {
        console.log("File written successfully!");
      }
    });
    res.json(productData);
  } catch (error) {
    console.log(error);
  }
};

module.exports = {
  addProduct
};
