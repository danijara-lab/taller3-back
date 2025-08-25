import sqlite3 from "sqlite3";
import { open } from "sqlite";

export const initDB = async () => {
    const db = await open({
        filename: "./db.sqlite",
        driver: sqlite3.Database
    });

    await db.exec(`
        CREATE TABLE IF NOT EXISTS estudiantes (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            nombre TEXT NOT NULL,
            apellido TEXT NOT NULL,
            correo TEXT NOT NULL,
            programa_academico TEXT NOT NULL,
            semestre INTEGER NOT NULL
        );
    `);

    return db;
}