const express = require('express');
const authRouter = require('./routes/authRoutes');
const app = express();
const path = require("path");
const cookieParser = require('cookie-parser');


app.use(express.json());

app.use(cookieParser());

app.use('/api/v1/auth', authRouter);

// server upload files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));



module.exports = app;

// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

