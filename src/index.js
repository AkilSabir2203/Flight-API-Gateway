import express from "express";
import rateLimit from "express-rate-limit";
import { createProxyMiddleware } from "http-proxy-middleware";

import { ServerConfig } from "./config/index.js";
import apiRoutes from "./routes/index.js";

const app = express();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, //2 minutes
  max: 100,
});

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(limiter);

// Proxy: Flight Service
app.use(
  "/flightsService",
  createProxyMiddleware({
    target: ServerConfig.FLIGHT_SERVICE,
    changeOrigin: true,
    pathRewrite: { "^/flightsService": "/" },
  })
);

// Proxy: Booking Service
app.use(
  "/bookingService",
  createProxyMiddleware({
    target: ServerConfig.BOOKING_SERVICE,
    changeOrigin: true,
  })
);

// Routes
app.use("/api", apiRoutes);

// Server start
app.listen(ServerConfig.PORT, () => {
  console.log(`Server is listening on port ${ServerConfig.PORT}`);
});