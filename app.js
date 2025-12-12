const express = require('express');
const path = require('path');
const dotenv = require('dotenv');
const usersRoutes = require('./routes/usersRoutes');
const connectDB = require('./config/db');
const adminRoutes = require('./routes/adminRoutes');


dotenv.config(); // 🔥 BẮT BUỘC để load .env

const app = express();

// 1) Connect MongoDB
connectDB();

// 2) Static
app.use(express.static(path.join(__dirname, "public")));

// 3) View Engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// 4) Routes
app.use("/", usersRoutes);
app.use("/admin", adminRoutes);
// app.use("/admin", adminRoutes);

// 5) Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server chạy tại http://localhost:${PORT}`));
