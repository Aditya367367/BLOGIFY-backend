const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const path = require("path");

const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.use("/api/v1/auth", require("./routes/v1/authRoutes"));
app.use("/api/v1/users", require("./routes/v1/userRoutes"));
app.use("/api/v1/blogs", require("./routes/v1/blogRoutes"));

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
