import cors from "cors";
import express from "express";
import { fileURLToPath } from "node:url";
import { router } from "./routes/bookRoutes.js";

export function createApp() {
  const app = express();

  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  app.use("/", router);

  app.use((req, res) => {
    return res.status(404).json({
      message: `Route not found: ${req.method} ${req.originalUrl}`
    });
  });

  return app;
}

const app = createApp();
const port = Number(process.env.PORT) || 5000;
const currentFilePath = fileURLToPath(import.meta.url);

if (process.argv[1] === currentFilePath) {
  app.listen(port, () => {
    console.log(`BookVista API is running at http://localhost:${port}`);
  });
}
