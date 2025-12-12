const express = require("express");
const router = express.Router();
const path = require("path");
const multer = require("multer");
const adminProduct = require("../controllers/adminProductController");

// Cấu hình Multer
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "public/image/product"); // thư mục lưu ảnh
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname)); // tạo tên ảnh unique
    }
});

const upload = multer({ storage });

// Trang chủ admin → hiển thị danh sách sản phẩm
router.get("/", adminProduct.getProducts);

// Hiển thị danh sách sản phẩm (có thể trùng với /)
router.get("/products", adminProduct.getProducts);

// Thêm sản phẩm
router.get("/products/add", adminProduct.getAddProduct);
router.post("/products/add", upload.single("image"), adminProduct.postAddProduct);

// Sửa sản phẩm
router.get("/products/edit/:id", adminProduct.getEditProduct);
router.post("/products/edit/:id", upload.single("image"), adminProduct.postEditProduct);

// Xóa sản phẩm
router.get("/products/delete/:id", adminProduct.deleteProduct);

module.exports = router;
