import express, { Request, Response } from "express";
import { initDB } from "./db";

const app = express();
const PORT = 3000;

app.use(express.json());

let db: any;

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World!");
});

app.get("/estudiantes", async (req: Request, res: Response) => {
  const estudiantes = await db.all("SELECT * FROM estudiantes");
  res.json(estudiantes);
});

app.post("/estudiantes", async (req: Request, res: Response) => {
  const { nombre, apellido, correo, programa_academico, semestre } = req.body;
  await db.run(
    "INSERT INTO estudiantes (nombre, apellido, correo, programa_academico, semestre) VALUES (?, ?, ?, ?, ?)",
    [nombre, apellido, correo, programa_academico, semestre]
  );
  res.sendStatus(200);
});

initDB().then((_db) => {
  db = _db;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});
