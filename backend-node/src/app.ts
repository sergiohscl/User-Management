import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import swaggerUi from "swagger-ui-express";
import { env } from "./config/env.js";
import Routes from "./routes.js";
import path from "path";
import fs from "fs";
import { errorHandler } from "./middlewares/errorHandler.js";

export const app = express();

const swaggerPath = path.resolve(process.cwd(), "src", "config", "swagger.json");
const swaggerDocument = JSON.parse(fs.readFileSync(swaggerPath, "utf-8"));

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  })
);
app.use(cors({ origin: env.CORS_ORIGIN, credentials: true }));
app.use(express.json());
app.use(morgan("dev"));

app.use("/uploads", express.static(path.resolve(process.cwd(), env.UPLOAD_DIR)));

app.use("/swagger", swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use("/api/v1", Routes);

app.use(errorHandler);
