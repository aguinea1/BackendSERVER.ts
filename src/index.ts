import express, { Request, Response } from "express";
import dotenv from "dotenv";
import router from "./routes";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Rutas principales
app.use("/", router);

// Endpoint básico de salud
app.get("/health", (req: Request, res: Response) => {
  res.json({ success: true, message: "Servidor corriendo 🚀" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

