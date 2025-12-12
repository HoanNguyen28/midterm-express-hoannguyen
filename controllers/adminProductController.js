const Product = require("../models/Product");

// 📌 HIỂN THỊ DANH SÁCH SẢN PHẨM (trang chủ admin)
exports.getProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.render("admin/index", { products }); // đổi tên view
    } catch (error) {
        console.log(error);
        res.send("Lỗi khi lấy danh sách sản phẩm");
    }
};

// 📌 HIỂN THỊ FORM THÊM
exports.getAddProduct = (req, res) => {
    res.render("admin/add"); // đổi tên view
};

// 📌 XỬ LÝ THÊM SẢN PHẨM
exports.postAddProduct = async (req, res) => {
    try {
        const { name, price, description } = req.body;
        // Lấy đường dẫn ảnh từ Multer
        const image = req.file ? "/image/product/" + req.file.filename : "";

        await Product.create({
            name,
            price,
            description,
            image
        });

        res.redirect("/admin"); // redirect về trang chủ admin
    } catch (error) {
        console.log(error);
        res.send("Lỗi khi thêm sản phẩm");
    }
};

// 📌 HIỂN THỊ FORM SỬA
exports.getEditProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.render("admin/edit", { product }); // đổi tên view
    } catch (error) {
        console.log(error);
        res.send("Lỗi khi lấy sản phẩm");
    }
};

// 📌 XỬ LÝ SỬA
exports.postEditProduct = async (req, res) => {
    try {
        const { name, price, description } = req.body;
        const updateData = { name, price, description };

        // Nếu upload ảnh mới thì cập nhật đường dẫn
        if (req.file) {
            updateData.image = "/image/product/" + req.file.filename;
        }

        await Product.findByIdAndUpdate(req.params.id, updateData);

        res.redirect("/admin"); // redirect về trang chủ admin
    } catch (error) {
        console.log(error);
        res.send("Lỗi khi cập nhật sản phẩm");
    }
};

// 📌 XÓA SẢN PHẨM
exports.deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.redirect("/admin"); // redirect về trang chủ admin
    } catch (error) {
        console.log(error);
        res.send("Lỗi khi xóa sản phẩm");
    }
};
