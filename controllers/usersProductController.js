const Product = require("../models/Product");

// Hiển thị danh sách sản phẩm cho user
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.render("users/indexUser", { products }); // truyền danh sách products sang view
    } catch (error) {
        console.log(error);
        res.send("Lỗi khi lấy danh sách sản phẩm cho user");
    }
};

// Hiển thị chi tiết sản phẩm
exports.getProductDetail = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).send("Không tìm thấy sản phẩm");
        }

        res.render("users/productDetail", { product });
    } catch (error) {
        console.log(error);
        res.send("Lỗi khi lấy chi tiết sản phẩm");
    }
};