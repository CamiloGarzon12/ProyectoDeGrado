const express = require("express");
const router = express.Router();
const db = require("./BASEDEDATOS/conexionBaseDeDatos");

const multer = require("multer");
const path = require("path");


// CONFIGURACIÓN MULTER
const storage = multer.diskStorage({

    destination: (req, file, cb) => {

        cb(
            null,
            path.join(__dirname, "uploads")
        );
    },

    filename: (req, file, cb) => {

        const uniqueName =
            Date.now() +
            path.extname(file.originalname);

        cb(null, uniqueName);
    }
});

const upload = multer({
    storage,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});



// VALIDACIONES DE CAMPOS (mismas reglas que el frontend)
const validarCamposProducto = (
    nombre_producto,
    descripcion_producto,
    puntos_requeridos,
    stock_producto
) => {

    if (!nombre_producto || !nombre_producto.trim()) {
        return "El nombre es obligatorio";
    }

    if (nombre_producto.length > 50) {
        return "Máximo 50 caracteres";
    }

    if (!descripcion_producto || !descripcion_producto.trim()) {
        return "La descripción es obligatoria";
    }

    if (descripcion_producto.length > 200) {
        return "Máximo 200 caracteres";
    }

    if (isNaN(Number(puntos_requeridos)) || Number(puntos_requeridos) <= 0) {
        return "Debe ser mayor a 0";
    }

    if (Number(puntos_requeridos) > 1000) {
        return "No puede ser mayor a 1000";
    }

    if (isNaN(Number(stock_producto)) || Number(stock_producto) <= 0) {
        return "Debe ser mayor a 0";
    }

    return null;
};


// OBTENER PRODUCTOS
router.get("/", (req, res) => {

    const sql = `
        SELECT
            id_producto,
            nombre_producto,
            descripcion_producto,
            puntos_requeridos,
            stock_producto,
            imagen_producto
        FROM producto
    `;

    db.query(
        sql,
        (err, results) => {

            if (err) {

                console.log(err);

                return res
                    .status(500)
                    .json(err);
            }

            res.json(results);
        }
    );
});



// CREAR PRODUCTO CON IMAGEN
router.post("/",upload.single("imagen_producto"),
    (req, res) => {

        const {nombre_producto, descripcion_producto, puntos_requeridos, stock_producto} = req.body;

        // VALIDAR CAMPOS (mismas reglas que el frontend)
        const errorCampos = validarCamposProducto(
            nombre_producto,
            descripcion_producto,
            puntos_requeridos,
            stock_producto
        );

        if (errorCampos) {
            return res.status(400).json({ mensaje: errorCampos });
        }

        // LA IMAGEN ES OBLIGATORIA AL CREAR
        if (!req.file) {
            return res.status(400).json({ mensaje: "Debe seleccionar una imagen" });
        }

        const imagen_producto =
            req.file
                ? req.file.filename
                : null;

        const id_catalogo = req.body.id_catalogo || 1;
        const sql = `

            INSERT INTO producto
            (
                nombre_producto,
                descripcion_producto,
                puntos_requeridos,
                stock_producto,
                imagen_producto,
                id_catalogo
            )
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [
                nombre_producto,
                descripcion_producto,
                puntos_requeridos,
                stock_producto,
                imagen_producto,
                id_catalogo
            ],

            (err) => {

                if (err) {

                    console.log("ERROR MYSQL:");
                    console.log(err);

                    return res
                        .status(500)
                        .json(err);
                }

                res.json({
                    mensaje: "Producto creado"
                });
            }
        );
    }
);



// MODIFICAR PRODUCTO
router.put("/:id",upload.single("imagen_producto"), (request, response) => {

        const id = request.params.id;
        const {
            nombre_producto,
            descripcion_producto,
            puntos_requeridos,
            stock_producto,
            motivo_cambio
        } = request.body;

        // VALIDAR CAMPOS (mismas reglas que el frontend)
        const errorCampos = validarCamposProducto(
            nombre_producto,
            descripcion_producto,
            puntos_requeridos,
            stock_producto
        );

        if (errorCampos) {
            return response.status(400).json({ mensaje: errorCampos });
        }

        const sqlRedencion = `
            SELECT COUNT(*) AS total
            FROM redencion
            WHERE id_producto = ? 
        `;
        
        db.query(sqlRedencion, [id], (error, resultadoRedencion) => {
            if(error){
                return response.status(500).json(error);
            }

            const tieneRedencion = Number(resultadoRedencion[0].total) > 0
            
            if (tieneRedencion && (!motivo_cambio || !motivo_cambio.trim())) {
                return response.status(400).json({
                    mensaje: "Debe indicar el motivo por que el producto ya tiene redenciones.",
                    requiereMotivo: true
                });
            }

            // SI VIENE IMAGEN NUEVA
            if (request.file) {
    
                const sql = `
                    UPDATE producto
                    SET
                        nombre_producto = ?,
                        descripcion_producto = ?,
                        puntos_requeridos = ?,
                        stock_producto = ?,
                        imagen_producto = ?
    
                    WHERE id_producto = ?
                `;
    
                db.query(
                    sql,
                    [
                        nombre_producto,
                        descripcion_producto,
                        puntos_requeridos,
                        stock_producto,
                        request.file.filename,
                        id
                    ],
                    (error) => {
    
                        if (error)
                            return response.status(500).json(error);
                        
                        if(tieneRedencion){
                            const sqlHistorial = `
                                INSERT INTO historial_cambios
                                ( 
                                    tipo_cambio,
                                    descripcion_cambio,
                                    motivo_cambio,
                                    id_producto
                                )
                                VALUES (?, ?, ?, ?)
                            `;
                             const descripcionCambio =
                                `Se modificó el producto ${id}. ` +
                                `Nombre: ${nombre_producto}. ` +
                                `Descripción: ${descripcion_producto}. ` +
                                `Puntos requeridos: ${puntos_requeridos}. ` +
                                `Stock: ${stock_producto}. ` +
                                `Imagen: actualizada.`;

                            db.query(sqlHistorial, ["EDICION PRODUCTO", 
                                descripcionCambio,
                                motivo_cambio.trim(),
                                id
                                ], (error) => {
                                    if(error){
                                        return response.status(500).json(error);
                                    }
        
                                    response.json({
                                        mensaje: "Producto actualizado",
                                        requiereMotivo: true
                                    });
                                }
                            );

                        } else {
                            response.json({
                                mensaje: "Producto actualizado",
                                requiereMotivo: false
                            });
                        }
    
                    }
                );
    
            } else {
    
                const sql = `
                    UPDATE producto
                    SET
                        nombre_producto = ?,
                        descripcion_producto = ?,
                        puntos_requeridos = ?,
                        stock_producto = ?
                    WHERE id_producto = ?
                `;
    
                db.query(
                    sql,
                    [
                        nombre_producto,
                        descripcion_producto,
                        puntos_requeridos,
                        stock_producto,
                        id
                    ],
                    (error) => {
    
                        if (error)
                            return response.status(500).json(error);
                        
                        if(tieneRedencion){

                            const sqlHistorial = `
                                INSERT INTO historial_cambios
                                ( 
                                    tipo_cambio,
                                    descripcion_cambio,
                                    motivo_cambio,
                                    id_producto
                                )
                                VALUES (?, ?, ?, ?)
                            `;
        
                            const descripcionCambio =
                                `Se modificó el producto ${id}. ` +
                                `Nombre: ${nombre_producto}. ` +
                                `Descripción: ${descripcion_producto}. ` +
                                `Puntos requeridos: ${puntos_requeridos}. ` +
                                `Stock: ${stock_producto}. ` +
                                `Imagen: sin cambios.`;

                            db.query(sqlHistorial, ["EDICION PRODUCTO", 
                                descripcionCambio,
                                motivo_cambio.trim(),
                                id] , (error) => {
                                    
                                    if(error){
                                        return response.status(500).json(error);
                                    }
        
                                    response.json({
                                        mensaje: "Producto actualizado",
                                        requiereMotivo: true
                                    });
                                }
                            );

                        }else{
                            response.json({
                                mensaje: "Producto actualizado",
                                requiereMotivo: false
                            });
                        }
                    }
                );
            }
        });
    }
);


// ELIMINAR PRODUCTO
router.delete("/:id", (request, response) => {

    const id = request.params.id;
    const { motivo_cambio } = request.body;

    const sqlProducto = `
        SELECT nombre_producto
        FROM producto
        WHERE id_producto = ?
    `;

    db.query(sqlProducto, [id], (error, producto) => {

        if (error) {
            return response.status(500).json(error);
        }

        if (producto.length === 0) {
            return response.status(404).json({
                mensaje: "Producto no encontrado"
            });
        }

        const nombreProducto = producto[0].nombre_producto;

        const sqlRedencion = `
            SELECT COUNT(*) AS total
            FROM redencion
            WHERE id_producto = ?
        `;

        db.query(sqlRedencion, [id], (error, resultadoRedencion) => {

            if (error) {
                return response.status(500).json(error);
            }

            const tieneRedencion = Number(resultadoRedencion[0].total) > 0;

            if (tieneRedencion && (!motivo_cambio || !motivo_cambio.trim())) {
                return response.status(400).json({
                    mensaje: "Debe indicar el motivo por que este producto ya tiene redenciones.",
                    requiereMotivo: true
                });
            }
            
            if(tieneRedencion){

                const sqlHistorial = `
                    INSERT INTO historial_cambios
                    (
                        tipo_cambio,
                        descripcion_cambio,
                        motivo_cambio,
                        id_producto
                    )
                    VALUES (?, ?, ?, ?)
                `;
                
                const descripcionCambio =
                    `Se eliminó el producto ${id}. ` +
                    `Nombre: ${nombreProducto}.`;
                
                db.query(
                    sqlHistorial,
                    [
                        "ELIMINACION PRODUCTO",
                        descripcionCambio,
                        motivo_cambio.trim(),
                        id
                    ],
                    (error) => {
    
                        if (error) {
                            console.error("Error al guardar historial:", error);
                            return response.status(500).json({
                                mensaje: "No fue posible registrar el historial"
                            });
                        }
    
                        const sqlEliminar = `
                            DELETE FROM producto
                            WHERE id_producto = ?
                        `;
    
                        db.query(
                            sqlEliminar,
                            [id],
                            (error, result) => {
    
                                if (error) {
                                    console.error("ERROR DELETE PRODUCTO:", error);
    
                                    return response.status(500).json({
                                        mensaje: "Error al eliminar producto"
                                    });
                                }
    
                                if (result.affectedRows === 0) {
                                    return response.status(404).json({
                                        mensaje: "Producto no encontrado"
                                    });
                                }
    
                                response.json({
                                    mensaje: "Producto eliminado correctamente"
                                });
                            }
                        );
                    }
                );
            } else {
                const sqlEliminar = `
                    DELETE FROM producto
                    WHERE id_producto = ?
                `;

                db.query(
                    sqlEliminar,
                    [id],
                    (error, result) => {

                        if (error) {
                            console.error("ERROR DELETE PRODUCTO:", error);

                            return response.status(500).json({
                                mensaje: "Error al eliminar producto"
                            });
                        }

                        if (result.affectedRows === 0) {
                            return response.status(404).json({
                                mensaje: "Producto no encontrado"
                            });
                        }

                        response.json({
                            mensaje: "Producto eliminado correctamente"
                        });
                    }
                );
            }
        });
    });
});


module.exports = router;