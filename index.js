import dotenv from "dotenv";
dotenv.config(); // load env variables

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import hotelRoutes from "./routes/HotelRoutes.js";

connectDB(); // now MONGODB_URI will be defined

const app = express();

app.use(cors());
app.use(express.json());

// Browser test route
app.get("/", (req, res) => {
  res.send("<h1>✅ Backend is connected and working perfectly!</h1>");
});

// Hotel API routes
app.use("/api/hotels", hotelRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
