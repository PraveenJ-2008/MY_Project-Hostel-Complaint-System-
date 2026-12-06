const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const dotenv = require("dotenv");
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const errorhandlingmiddleware = require("./middleware/errorhandlingmiddleware");
dotenv.config();
connectDB();


const app = express();
const allowedOrigins = [
  "http://localhost:5173"
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

app.use(cors(corsOptions));
app.use(express.json());
app.use("/api/students", authRoutes);
app.use("/api/students", studentRoutes);
app.use(errorhandlingmiddleware);

app.listen(5001, () => {
  console.log("Server is running on port 5001");
});
