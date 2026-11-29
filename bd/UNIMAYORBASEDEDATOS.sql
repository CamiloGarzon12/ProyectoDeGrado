/* =========================================================
ELIMINAR Y CREAR BASE DE DATOS
========================================================= */

DROP DATABASE IF EXISTS unimayor;
CREATE DATABASE unimayor;
USE unimayor;



/* =========================================================
   TABLA USUARIO
========================================================= */

CREATE TABLE usuario (
    id_usuario INT AUTO_INCREMENT PRIMARY KEY,
    nombre_usuario VARCHAR(50) NOT NULL,
    correo_usuario VARCHAR(50) NOT NULL UNIQUE,
    contrasena_usuario VARCHAR(255) NULL,
    rol_usuario VARCHAR(15) NOT NULL

) ENGINE=InnoDB;


/* =========================================================
   TABLA AREA
========================================================= */

CREATE TABLE area (
    id_area INT AUTO_INCREMENT PRIMARY KEY,
    nombre_area VARCHAR(50) NOT NULL UNIQUE,
    descripcion_area VARCHAR(200) NOT NULL,
    linea_estrategica VARCHAR(200) NOT NULL,

    id_usuario_responsable INT NOT NULL,

    CONSTRAINT fk_area_usuario
    FOREIGN KEY (id_usuario_responsable)
    REFERENCES usuario(id_usuario)
    ON UPDATE CASCADE
    ON DELETE RESTRICT

) ENGINE=InnoDB;


/* =========================================================
   TABLA ACTIVIDAD
========================================================= */

CREATE TABLE actividad (
    id_actividad INT AUTO_INCREMENT PRIMARY KEY,

    nombre_actividad VARCHAR(50) NOT NULL,
    descripcion_actividad TEXT NOT NULL,
    cupos_actividad INT NOT NULL,

    fecha_actividad DATE NOT NULL,
    localizacion_actividad VARCHAR(50) NOT NULL,

    puntos_actividad INT NOT NULL,

    id_area INT NOT NULL,

    CONSTRAINT chk_puntos_actividad
    CHECK (puntos_actividad > 0 AND puntos_actividad <= 100),

    CONSTRAINT chk_cupos_actividad
    CHECK (cupos_actividad > 0),

    CONSTRAINT fk_actividad_area
    FOREIGN KEY (id_area)
    REFERENCES area(id_area)
    ON UPDATE CASCADE
    ON DELETE RESTRICT

) ENGINE=InnoDB;


/* =========================================================
   TABLA ESTUDIANTE
========================================================= */

CREATE TABLE estudiante (
    id_estudiante INT AUTO_INCREMENT PRIMARY KEY,
    nombre_estudiante VARCHAR(50) NOT NULL,
    codigo_estudiante INT NOT NULL UNIQUE,
    programa_estudiante VARCHAR(50) NOT NULL,
    facultad_estudiante VARCHAR(50) NOT NULL,
    correo_estudiante VARCHAR(50) NOT NULL UNIQUE,
    semestre_estudiante VARCHAR(20) NOT NULL,
    puntos_acumulados INT NOT NULL DEFAULT 0,

    CONSTRAINT chk_puntos_estudiante
    CHECK (puntos_acumulados >= 0)

) ENGINE=InnoDB;


/* =========================================================
   TABLA CRITERIO PUNTUACION
========================================================= */

CREATE TABLE criterioPuntuacion (
    id_criterio INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT,
    puntos INT NOT NULL,

    CONSTRAINT chk_criterio_puntos
    CHECK (puntos > 0)

) ENGINE=InnoDB;


/* =========================================================
   TABLA PARTICIPACION
========================================================= */

CREATE TABLE participacion (
    id_participacion INT AUTO_INCREMENT PRIMARY KEY,
    fecha_participacion DATE NOT NULL,
    tipo_participacion VARCHAR(50) NOT NULL,
    
    id_actividad INT NOT NULL,
    id_estudiante INT NOT NULL,

    CONSTRAINT uq_participacion
    UNIQUE(id_actividad, id_estudiante),

    CONSTRAINT fk_participacion_actividad
    FOREIGN KEY (id_actividad)
    REFERENCES actividad(id_actividad)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    CONSTRAINT fk_participacion_estudiante
    FOREIGN KEY (id_estudiante)
    REFERENCES estudiante(id_estudiante)
    ON UPDATE CASCADE
    ON DELETE RESTRICT

) ENGINE=InnoDB;


/* =========================================================
   TABLA PARTICIPACION_CRITERIO
========================================================= */

CREATE TABLE participacion_criterio (
    id_participacion_Criterio INT AUTO_INCREMENT PRIMARY KEY,
    id_participacion INT NOT NULL,
    id_criterio INT NULL,

    nombre_criterio_aplicado VARCHAR(100) NOT NULL,
    puntos_criterio_aplicado INT NOT NULL,

    CONSTRAINT fk_part_crit_participacion
    FOREIGN KEY (id_participacion)
    REFERENCES participacion(id_participacion)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    CONSTRAINT fk_part_crit_criterio
    FOREIGN KEY (id_criterio)
    REFERENCES criterioPuntuacion(id_criterio)
    ON UPDATE CASCADE
    ON DELETE SET NULL,

    CONSTRAINT chk_puntos_criterio_aplicado
    CHECK (puntos_criterio_aplicado > 0)

) ENGINE=InnoDB;


/* =========================================================
   TABLA CATALOGO
========================================================= */

CREATE TABLE catalogo (
    id_catalogo INT AUTO_INCREMENT PRIMARY KEY,

    nombre_catalogo VARCHAR(100) NOT NULL,

    descripcion_catalogo VARCHAR(200) NOT NULL

) ENGINE=InnoDB;


/* =========================================================
   TABLA PRODUCTO
========================================================= */

CREATE TABLE producto (
    id_producto INT AUTO_INCREMENT PRIMARY KEY,
    id_catalogo INT NOT NULL,
    nombre_producto VARCHAR(50) NOT NULL,
    descripcion_producto VARCHAR(200) NOT NULL,
    puntos_requeridos INT NOT NULL,
    stock_producto INT NOT NULL,
    imagen_producto VARCHAR(255),

    CONSTRAINT chk_puntos_producto
    CHECK (puntos_requeridos > 0 AND puntos_requeridos <= 1000),

    CONSTRAINT chk_stock_producto
    CHECK (stock_producto > 0),

    CONSTRAINT fk_producto_catalogo
    FOREIGN KEY (id_catalogo)
    REFERENCES catalogo(id_catalogo)
    ON UPDATE CASCADE
    ON DELETE RESTRICT

) ENGINE=InnoDB;


/* =========================================================
   TABLA REDENCION
========================================================= */

CREATE TABLE redencion (
    id_redencion INT AUTO_INCREMENT PRIMARY KEY,
    fecha_redencion DATE NOT NULL,
    puntos_usados INT NOT NULL,
    puntos_antes INT NULL,
    puntos_despues INT NULL,
    estado_redencion VARCHAR(15) NOT NULL,

    nombre_producto_redimido VARCHAR(50) NOT NULL,
    imagen_producto_redimido VARCHAR(255) NULL,

    id_estudiante INT NOT NULL,
    id_producto INT NULL,

    CONSTRAINT chk_puntos_redencion
    CHECK (puntos_usados > 0),

    CONSTRAINT fk_redencion_estudiante
    FOREIGN KEY (id_estudiante)
    REFERENCES estudiante(id_estudiante)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    CONSTRAINT fk_redencion_producto
    FOREIGN KEY (id_producto)
    REFERENCES producto(id_producto)
    ON UPDATE CASCADE
    ON DELETE SET NULL

) ENGINE=InnoDB;


/* =========================================================
   TABLA HISTORIAL
========================================================= */

CREATE TABLE historial (
    id_historial INT AUTO_INCREMENT PRIMARY KEY,
    fecha_historial DATE NOT NULL,
    puntos_obtenidos INT NOT NULL,
    descripcion_accion VARCHAR(200) NOT NULL,
    tipo_accion VARCHAR(20) NOT NULL,
    id_estudiante INT NOT NULL,
    
    id_criterio INT NULL,
    id_participacion INT NULL,

    CONSTRAINT fk_historial_estudiante
    FOREIGN KEY (id_estudiante)
    REFERENCES estudiante(id_estudiante)
    ON UPDATE CASCADE
    ON DELETE RESTRICT,

    CONSTRAINT fk_historial_criterio
    FOREIGN KEY (id_criterio)
    REFERENCES criterioPuntuacion(id_criterio)
    ON UPDATE CASCADE
    ON DELETE SET NULL,

    CONSTRAINT fk_historial_participacion
    FOREIGN KEY (id_participacion)
    REFERENCES participacion(id_participacion)
    ON UPDATE CASCADE
    ON DELETE SET NULL

) ENGINE=InnoDB;


/* =========================================================
   TABLA HISTORIAL_CAMBIOS
========================================================= */

CREATE TABLE historial_cambios (
    id_cambio INT AUTO_INCREMENT PRIMARY KEY,
    tipo_cambio VARCHAR(30) NOT NULL,
    descripcion_cambio VARCHAR(300) NOT NULL,
    motivo_cambio VARCHAR(500) NOT NULL,
    fecha_cambio DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,

    id_usuario INT NULL,
    id_estudiante INT NULL,
    id_actividad INT NULL,
    id_participacion INT NULL,
    id_producto INT NULL,
    id_criterio INT NULL,

    /* =====================================================
       RELACIONES
    ===================================================== */

    CONSTRAINT fk_cambio_usuario
    FOREIGN KEY (id_usuario)
    REFERENCES usuario(id_usuario)
    ON UPDATE CASCADE
    ON DELETE SET NULL,

    CONSTRAINT fk_cambio_estudiante
    FOREIGN KEY (id_estudiante)
    REFERENCES estudiante(id_estudiante)
    ON UPDATE CASCADE
    ON DELETE SET NULL,

    CONSTRAINT fk_cambio_actividad
    FOREIGN KEY (id_actividad)
    REFERENCES actividad(id_actividad)
    ON UPDATE CASCADE
    ON DELETE SET NULL,

    CONSTRAINT fk_cambio_participacion
    FOREIGN KEY (id_participacion)
    REFERENCES participacion(id_participacion)
    ON UPDATE CASCADE
    ON DELETE SET NULL,

    CONSTRAINT fk_cambio_producto
    FOREIGN KEY (id_producto)
    REFERENCES producto(id_producto)
    ON UPDATE CASCADE
    ON DELETE SET NULL,

    CONSTRAINT fk_cambio_criterio
    FOREIGN KEY (id_criterio)
    REFERENCES criterioPuntuacion(id_criterio)
    ON UPDATE CASCADE
    ON DELETE SET NULL

) ENGINE=InnoDB;