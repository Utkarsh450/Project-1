const express = require("express");
require("dotenv").config();
const app = express();
const cookieParser = require("cookie-parser");
const cors = require("cors")

const authRoutes = require("./routes/auth.routes");
const promptRoutes = require("./routes/prompt.routes");

// middlewares
app.use(cookieParser());
app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());

// apis
app.use("/api/auth", authRoutes);
app.use("/api", promptRoutes);

module.exports = app;
