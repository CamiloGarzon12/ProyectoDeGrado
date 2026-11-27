const express = require("express");

const router = express.Router();

const db = require("./BASEDEDATOS/conexionBaseDeDatos");



/* ============================
   OBTENER TODAS LAS REDENCIONES
============================ */

router.get("/", (req, res) => {

    const sql = `
        SELECT 
            r.id_redencion,
            r.fecha_redencion,
            r.puntos_usados,
            r.puntos_antes,
            r.puntos_despues,
            r.estado_redencion,
            r.nombre_producto_redimido,

            e.id_estudiante,
            e.nombre_estudiante,
            e.codigo_estudiante,
            e.puntos_acumulados,

            p.id_producto,
            p.nombre_producto,
            p.imagen_producto

        FROM redencion r

        INNER JOIN estudiante e ON r.id_estudiante = e.id_estudiante
        LEFT JOIN producto p ON r.id_producto = p.id_producto

        ORDER BY r.id_redencion DESC
    `;

    db.query(sql, (err, result) => {

        if (err) {

            console.log(err);

            return res.status(500).json(err);
        }

        res.json(result);
    });
});



/* ============================
   BUSCAR ESTUDIANTE POR CODIGO
============================ */

router.get("/estudiante/:codigo", (req, res) => {

    const { codigo } = req.params;

    const sql = `
        SELECT 
            id_estudiante,
            nombre_estudiante,
            codigo_estudiante,
            puntos_acumulados
        FROM estudiante
        WHERE codigo_estudiante = ?
    `;

    db.query(sql, [codigo], (err, result) => {

        if (err) {

            console.log(err);

            return res.status(500).json(err);
        }

        if (result.length === 0) {

            return res.status(404).json({
                mensaje: "Estudiante no encontrado"
            });
        }

        res.json(result[0]);
    });
});



/* ============================
   PRODUCTOS DISPONIBLES
============================ */

router.get("/productos/:puntos", (req, res) => {

    const { puntos } = req.params;

    const sql = `
        SELECT 
            id_producto,
            nombre_producto,
            descripcion_producto,
            puntos_requeridos,
            stock_producto,
            imagen_producto
        FROM producto
        WHERE puntos_requeridos <= ?
        AND stock_producto > 0
        ORDER BY puntos_requeridos ASC
    `;

    db.query(sql, [puntos], (err, result) => {

        if (err) {

            console.log(err);

            return res.status(500).json(err);
        }

        res.json(result);
    });
});



/* ============================
   CREAR REDENCION
============================ */

router.post("/", (req, res) => {

    const { id_estudiante, id_producto } = req.body;
    const fecha = new Date();

    const fechaActual =
        `${fecha.getFullYear()}-${
            String(fecha.getMonth() + 1).padStart(2, "0")
        }-${
            String(fecha.getDate()).padStart(2, "0")
        }`;

    const sqlEstudiante = `
        SELECT puntos_acumulados
        FROM estudiante
        WHERE id_estudiante = ?
    `;

    db.query(sqlEstudiante, [id_estudiante], (err, estudianteResult) => {

        if (err) return res.status(500).json(err);

        if (estudianteResult.length === 0) {
            return res.status(404).json({ mensaje: "Estudiante no encontrado" });
        }

        const puntosEstudiante = estudianteResult[0].puntos_acumulados;

        const sqlProducto = `
            SELECT puntos_requeridos, stock_producto, nombre_producto, imagen_producto
            FROM producto
            WHERE id_producto = ?
        `;

        db.query(sqlProducto, [id_producto], (err, productoResult) => {

            if (err) return res.status(500).json(err);

            if (productoResult.length === 0) {
                return res.status(404).json({ mensaje: "Producto no encontrado" });
            }

            const producto = productoResult[0];

            const puntosProducto = producto.puntos_requeridos;
            const stockProducto = producto.stock_producto;

            if (stockProducto <= 0) {
                return res.status(400).json({ mensaje: "Producto agotado" });
            }

            if (puntosEstudiante < puntosProducto) {
                return res.status(400).json({ mensaje: "Puntos insuficientes" });
            }

            const puntosAntes = puntosEstudiante;
            const puntosDespues = puntosAntes - puntosProducto;

            //REDENCIÓN
            const sqlInsert = `
                INSERT INTO redencion
                (fecha_redencion, puntos_usados, puntos_antes, puntos_despues, estado_redencion, nombre_producto_redimido, imagen_producto_redimido, id_estudiante, id_producto)
                VALUES (?, ?, ?, ?, 'ENTREGADO', ?, ?, ?, ?)
            `;

            db.query(sqlInsert,
                [fechaActual, puntosProducto, puntosAntes, puntosDespues, producto.nombre_producto, producto.imagen_producto, id_estudiante, id_producto],
                (err, insertResult) => {

                    if (err) return res.status(500).json(err);

                    //actualizar puntos
                    const sqlUpdateEst = `
                        UPDATE estudiante
                        SET puntos_acumulados = puntos_acumulados - ?
                        WHERE id_estudiante = ?
                    `;

                    db.query(sqlUpdateEst, [puntosProducto, id_estudiante], (err) => {
                        if (err) return res.status(500).json(err);

                        //actualizar stock
                        const sqlUpdateProd = `
                            UPDATE producto
                            SET stock_producto = stock_producto - 1
                            WHERE id_producto = ?
                        `;

                        db.query(sqlUpdateProd, [id_producto], (err) => {
                            if (err) return res.status(500).json(err);


                            
                            // historial
                            const sqlHistorial = `
                                INSERT INTO historial
                                (fecha_historial, puntos_obtenidos, descripcion_accion, tipo_accion, id_estudiante, id_criterio)
                                VALUES (?, ?, ?, 'REDENCION', ?, NULL)
                            `;

                            db.query(sqlHistorial, [
                                
                                fechaActual,
                                -puntosProducto,
                                `Redimió el producto ${producto.nombre_producto}`,
                                id_estudiante

                            ], (err) => {

                                if (err) return res.status(500).json(err);

                                return res.json({
                                    mensaje: "Redención realizada correctamente",
                                    id_redencion: insertResult.insertId,
                                    puntosAntes: puntosAntes,
                                    puntosUsados: puntosProducto,
                                    puntosDespues: puntosDespues
                                });
                            });
                        });
                    });
                }
            );
        });
    });
});

module.exports = router;