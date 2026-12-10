
import "dotenv/config";

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import path from "path";

import { connectDB } from "./config/db.js";

import productRoute from "./routes/product.routes.js";
import categoryRoute from "./routes/category.routes.js";
import userRoute from "./routes/user.routes.js";
import offerCardRoute from "./routes/offer.route.js";
import paymentRoute from "./routes/payment.routes.js";

const app = express();

app.use(cookieParser());

// Allowed Frontend and Admin URLs
const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://ecommerce-frontend-monu.netlify.app",
  "https://ecommerce-admin-monu.netlify.app",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
  })
);

app.use(express.json());

app.use("/uploads", express.static(path.resolve("uploads")));

// API Routes
app.use("/products", productRoute);
app.use("/categories", categoryRoute);
app.use("/users", userRoute);
app.use("/offerCards", offerCardRoute);
app.use("/payments", paymentRoute);

const PORT = process.env.PORT || 7000;

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, "0.0.0.0", () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.message);
    process.exit(1);
  }
};

startServer();
