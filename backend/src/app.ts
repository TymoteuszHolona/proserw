import express from "express";
import cors from "cors";
import helmet from "helmet";
import { PrismaClient } from "@prisma/client";
import authRoutes from "./routes/auth.routes";
import songsRoutes from "./routes/songs.routes";
import rentalsRoutes from "./routes/rentals.routes";
import { errorHandler } from "./middlewares/error.middleware";
import expressLayouts from "express-ejs-layouts";
import path from "path";
import ssrRoutes from "./routes/ssr.routes";
import whitelistRoutes from "./routes/whitelist.routes";

export const prisma = new PrismaClient();
const app = express();

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(expressLayouts);

app.use(express.static("public"));

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use("/", ssrRoutes);

app.use("/api/auth", authRoutes);
app.use("/api/songs", songsRoutes);
app.use("/api/rentals", rentalsRoutes);
app.use("/api/whitelist", whitelistRoutes);

app.use(errorHandler);

export default app;
