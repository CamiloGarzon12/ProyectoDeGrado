require("dotenv").config({ quiet: true });

const express = require("express");
const cors = require("cors");
const path = require("path");

// IMPORTAR RUTAS
const actividad = require("./actividad");
const area = require("./area");
const criterioPuntuacion = require("./criterioPuntuacion");
const estudiante = require("./estudiante");
const historial = require("./historial");
const participacion = require("./participacion");
const producto = require("./producto");
const redencion = require("./redencion");
const dashboard = require("./dashboard");
const reporte = require("./reporte");
const usuario = require("./usuario");

const app = express();

const corsOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin: corsOrigins,
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());


// HACER PÚBLICA LA CARPETA UPLOADS
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use((req, res, next) => {
    console.log(`Llegó petición: ${req.method} ${req.url}`);
    next();
})

// RUTAS
app.use("/actividades", actividad);
app.use("/areas", area);
app.use("/criterios", criterioPuntuacion);
app.use("/estudiantes", estudiante);
app.use("/historial", historial);
app.use("/participaciones", participacion);
app.use("/productos", producto);
app.use("/redenciones", redencion);
app.use("/dashboard",dashboard);
app.use("/reportes", reporte);
app.use("/usuarios", usuario);


// INICIAR SERVIDOR
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
});