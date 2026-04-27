import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import { readFileSync } from "fs";
import { join } from "path";
import sequelize from "./src/config/db.js";
import apiRouter from "./src/routes/index.js";
import userRoutes from "./src/routes/users.js";
import productRoutes from "./src/routes/products.js";
import orderRoutes from "./src/routes/orders.js";
import shopRoutes from "./src/routes/shop.js";
import authRoutes from "./src/routes/auth.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

let swaggerSpec;
try {
  swaggerSpec = JSON.parse(readFileSync(join(process.cwd(), "src/config/swagger-output.json"), "utf8"));
} catch (err) {
  console.warn("Swagger config not found, continuing without API docs");
  swaggerSpec = null;
}

app.use(cors({ origin: 'http://localhost:5173', credentials: true }));
app.use(express.json());

if (swaggerSpec) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
}

app.use("/api/auth", authRoutes);
app.use('/api', apiRouter);
app.use('/api/products', productRoutes);
app.use('/api/shops', shopRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

process.on('uncaughtException', (err) => {
  console.error('Uncaught Exception:', err.message);
});

process.on('unhandledRejection', (reason) => {
  console.error('Unhandled Rejection:', reason);
});

sequelize.authenticate()
  .then(() => sequelize.sync())
  .then(() => {
    const server = app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
      console.log("Database connected successfully");
      if (swaggerSpec) {
        console.log(`Swagger UI available at http://localhost:${PORT}/api-docs`);
      }
      console.log(`Health check: http://localhost:${PORT}/health`);
    });

    server.on('error', (err) => {
      if (err.code === 'EADDRINUSE') {
        console.error(`\n❌ ERROR: Port ${PORT} is already in use.`);
        console.error(`Another instance of this server may already be running.`);
        console.error(`Try visiting: http://localhost:${PORT}/health\n`);
      } else {
        console.error('Server error:', err.message);
      }
      process.exit(1);
    });
  })
  .catch((err) => {
    console.error("Server failed to start", err);
    process.exit(1);
  });

