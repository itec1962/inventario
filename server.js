import express from "express";

const app = express();

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  next();
});

// ✅ CORS simple (curva baja)
// Cambia "http://localhost:5500" por el origen desde donde abres tu HTML en desarrollo.
// Si abres el HTML con Live Server suele ser 5500.
const ALLOWED_ORIGINS = new Set([
  "http://localhost:5500",
  "http://127.0.0.1:5500"
]);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
  }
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

// ✅ Puerto (hosting suele inyectar PORT)
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("API lista en puerto", PORT));

