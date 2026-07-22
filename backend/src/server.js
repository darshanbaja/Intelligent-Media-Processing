const uploadRoutes = require("./routes/uploadRoutes");
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");

const imageRoutes = require("./routes/imageRoutes");

const startWorker = require("./workers/imageWorker");

dotenv.config();

// Connect to MongoDB
connectDB();

const app = express();

app.use(cors());

const PORT = process.env.PORT || 5000;

// Middleware
app.use(express.json());

app.use("/api/images", uploadRoutes);

app.use("/api/images", imageRoutes);


// Test Route
app.get("/", (req, res) => {
    res.send("Intelligent Media Processing API is running...");
});

app.listen(PORT, () => {
    console.log(`🚀 Server is running on port ${PORT}`);

    startWorker();
});