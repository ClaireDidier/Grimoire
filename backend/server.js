import express from "express";
import cors from "cors";
import { catalogRouter } from "./routes/catalog.js";
import { progressRouter } from "./routes/progress.js";
import { playerRouter } from "./routes/player.js";
import { db } from "./database.js";

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api", catalogRouter);
app.use("/api", progressRouter);
app.use("/api", playerRouter);

app.get("/api/health", (_request, response) => {
  try {
    db.prepare("SELECT 1").get();
    response.sendStatus(200);
  } catch {
    response.sendStatus(500);
  }
});

const port = Number(process.env.PORT || 3001);
app.listen(port, () => {
  console.log(`API Le Grimoire disponible sur http://localhost:${port}`);
});