const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const dotenv = require("dotenv");
const studentRoutes = require("./routes/studentRoutes");
dotenv.config();
connectDB();


const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/students", studentRoutes);

app.listen(5001, () => {
  console.log("Server is running on port 5001");
});
