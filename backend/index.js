import "dotenv/config";
import express from "express";
import db from "./db/db.config.js";
import mainRouter from "./src/api/main.routes.js";
import { errorHandler } from "./src/middleware/error-handler.js";
import cors from 'cors';

const app = express();


app.use(cors({ origin: process.env.CORS_ORIGIN?.split(',') || true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api", mainRouter);
app.get('/health', (_req, res) => res.json({ success: true, status: 'ok' }));
app.use(errorHandler);



async function startServer() {
  try {
    const port = Number(process.env.PORT) || 3000;
    app.listen(port, () => console.log(`Server is running on port ${port}`));
    db.getConnection().then((connection) => {
      connection.release();
      console.log('Connected to the database');
    }).catch((error) => console.error('Database is not available yet:', error.message));
  } catch (error) {
    console.error("Error connecting to the database", error);
  }
}
startServer();

export default app;
