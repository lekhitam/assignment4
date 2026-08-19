const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./contectDB");
const reviewRoutes = require("./src/routes/reviewRoutes");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// MongoDB connection
connectDB();

// Review routes
app.use("/api/reviews", reviewRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Server is running");
});

// Port
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server listening on ${PORT}`);
});