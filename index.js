import express from "express";
import { ANIMALS } from "./animals.js";

const app = express();

app.get("/animals", (req, res) => {
  res.json(ANIMALS);
});

app.get("/count", (req, res) => {
  res.json({ count: ANIMALS.length });
});

app.get("/random", (req, res) => {
  const randomId = Math.floor(Math.random() * ANIMALS.length);
  const animal = ANIMALS.find((animal) => animal.id === randomId);
  res.json(animal);
});

app.get("/names", (req, res) => {
  const names = ANIMALS.map((animal) => {
    return animal.name;
  });
  res.json(names);
});

app.get("/young", (req, res) => {
  const young = ANIMALS.filter((animal) => {
    return animal.age <= 2;
  });
  res.json(young);
});

app.get("/stats", (req, res) => {
  const stats = {
    total: ANIMALS.length,
    dog: ANIMALS.filter((animal) => animal.type === "dog").length,
    cat: ANIMALS.filter((animal) => animal.type === "cat").length,
    bird: ANIMALS.filter((animal) => animal.type === "bird").length,
    rabbit: ANIMALS.filter((animal) => animal.type === "rabbit").length,
  };
  res.json(stats);
});

app.get("/", (req, res) => {
  res.send(`
    "🐾 Амьтдын server ажиллаж байна!"
    <a target="_blank" href="http://localhost:4000/animals">Бүх амьтан</a>
    <a target="_blank" href="http://localhost:4000/count">Нийт амьтаны тоо</a>
    <a target="_blank" href="http://localhost:4000/random">Рандом амьтан</a>
    <a target="_blank" href="http://localhost:4000/names">Амьтаны нэр</a>
    <a target="_blank" href="http://localhost:4000/young">Амьтаны нас</a>
    <a target="_blank" href="http://localhost:4000/stats">Амьтадын төрөл</a>
    `);
});

app.listen(4000, () => {
  console.log(`🐾 Server: http://localhost:4000`);
});
