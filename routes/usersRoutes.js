const express = require("express");
const router = express.Router();
const usersProductController = require("../controllers/usersProductController");

// Trang user hiển thị sản phẩm
router.get("/", usersProductController.getProducts);

// Hiển thị chi tiết sản phẩm
router.get("/product/:id", usersProductController.getProductDetail);

module.exports = router;
