// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();


// const app = express();
// app.use(express.json());
// app.use(cors());


// mongoose.connect(process.env.MONGO_URI)
// .then(() => console.log("MongoDB connected"));


// app.use("/api/auth", require("./routes/auth"));
// app.use("/api/users", require("./routes/users"));
// app.use("/api/posts", require("./routes/posts"));


// app.listen(8000, () => console.log("Server running on port 8000"));




import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

mongoose.set("strictQuery", false);

// Routes
import authRoutes from "./src/routes/auth.js";
import userRoutes from "./src/routes/users.js";
import postRoutes from "./src/routes/posts.js";

dotenv.config();

const app = express();


app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ extended: true, limit: "40kb" }));


app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);


const PORT = process.env.PORT || 8000;

const startServer = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);

    console.log(
      `MongoDB connected : ${connection.connection.host}`
    );

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("MongoDB connection failed", error);
    process.exit(1);
  }
};

startServer();


