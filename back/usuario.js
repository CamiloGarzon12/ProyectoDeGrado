const express = require("express");
const router = express.Router();
const db = require("./BASEDEDATOS/conexionBaseDeDatos");

router.post("/login", (request, response) => {
    const { correo_usuario, contrasena_usuario } = request.body;

    if(!correo_usuario || !contrasena_usuario){
        return response.status(400).json({
            mensaje: "Correo y contrasena son obligatorios"
        });
        
    }
    
    const sql = `
        SELECT 
            id_usuario,
            nombre_usuario,
            correo_usuario,
            contrasena_usuario,
            rol_usuario
        FROM usuario
        WHERE correo_usuario = ?
    `;

    db.query(sql, [correo_usuario],
        (error, resultado) => {

            if (error) {
                console.error("Error al iniciar sesión:", error);

                return response.status(500).json({
                    mensaje: "Error en el servidor."
                });
            }

            if (resultado.length === 0) {
                return response.status(401).json({
                    mensaje: "Correo o contraseña incorrectos."
                });
            }

            const usuario = resultado[0];

            if (usuario.contrasena_usuario !==contrasena_usuario) {
                return response.status(401).json({
                    mensaje: "Correo o contraseña incorrectos."
                });
            }

            response.json({
                mensaje: "Inicio de sesión exitoso",
                usuario: {
                    id_usuario: usuario.id_usuario,
                    nombre_usuario: usuario.nombre_usuario,
                    correo_usuario: usuario.correo_usuario,
                    rol_usuario: usuario.rol_usuario
                }
            });
        }
    );
});

module.exports = router;