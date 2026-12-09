require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const studentRoutes = require("./routes/studentRoutes");
const errorhandlingmiddleware = require("./middleware/errorhandlingmiddleware");
const limiter = require("./middleware/ratelimitmiddleware");
connectDB();
const app = express();


const allowedOrigins = [
  "http://localhost:5173",
  "https://myproject-hostel-complaint-system-f.vercel.app"
];

const corsOptions = {
  origin: function (origin, callback) {
    console.log("Request Origin:", origin);

    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

console.log("Allowed Origins:", allowedOrigins);

app.use(cors(corsOptions));
app.use(express.json());
app.use("/api/students",limiter, authRoutes);
app.use("/api/students",limiter, studentRoutes);
app.use(errorhandlingmiddleware);

app.listen(5001, () => {
  console.log("Server is running on port 5001");
});
