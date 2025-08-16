const express = require("express");
require("dotenv").config();
const app = express();
const cookieParser = require("cookie-parser");

// middlewares
app.use(cookieParser());
app.use(express.json());

// apis
app.use("/api/auth", indexRoutes);

module.exports = app;
