import express from "express";

const app = express();

// ✅ CORS (producción + desarrollo)
const ALLOWED = new Set([
  "https://guevaraonline.com",
  "https://www.guevaraonline.com",
  "http://localhost:5500",
  "http://127.0.0.1:5500"
]);

app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (origin && ALLOWED.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }

  // Opcional pero recomendable (para futuros POST/PUT)
  res.setHeader("Access-Control-Allow-Methods", "GET,POST,PUT,DELETE,OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization");

  if (req.method === "OPTIONS") return res.sendStatus(204);

  next();
});

// ✅ Endpoint: /api/inventario
app.get("/api/inventario", (req, res) => {
  const inventario = [
    { nombre: "Coca-Cola", categoria: "Bebidas", precio: 1.5, imagen: "./imagenes/coca_cola.png" },
    { nombre: "Pepsi", categoria: "Bebidas", precio: 1.4, imagen: "./imagenes/pepsi.png" },
    { nombre: "Doritos", categoria: "Snacks", precio: 2.25, imagen: "./imagenes/doritos.png" },
    { nombre: "Oreo", categoria: "Snacks", precio: 1.99, imagen: "./imagenes/oreoSnacks.png" }
  ];

  res.json(inventario);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("API lista en puerto", PORT));
