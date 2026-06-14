import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";

import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

import userRoutes from "./routes/userRoutes.js";
import obatRoutes from "./routes/obatRoutes.js";
import jadwalMinumRoutes from "./routes/jadwalMinumRoutes.js";

const app = express();

/* Swagger Config */
const swaggerOptions = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Sistem Monitoring dan Pengingat Jadwal Minum Obat API",
      version: "1.0.0",
      description:
        "Dokumentasi API Sistem Monitoring dan Pengingat Jadwal Minum Obat",
    },
    servers: [
      {
        url: `http://localhost:${process.env.PORT || 3000}`,
      },
    ],
  },

  apis: ["./src/routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

/* Middleware */
app.use(cors());
app.use(express.json());

/* Swagger */
app.use(
  "/api-docs",
  swaggerUi.serve,
  swaggerUi.setup(swaggerSpec)
);

/* Routes */
app.use("/users", userRoutes);
app.use("/obat", obatRoutes);
app.use("/jadwal-minum", jadwalMinumRoutes);

/* Root Endpoint */
app.get("/", (req, res) => {
  res.json({
    status: true,
    message:
      "API Sistem Pengelolaan Informasi Jadwal Minum Obat Berjalan",
  });
});

/* Server */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    `Server running on http://localhost:${PORT}`
  );
});