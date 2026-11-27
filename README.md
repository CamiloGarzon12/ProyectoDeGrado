# Unimayor Conecta y Crece

**Sistema de Gestión Académica Institucional**

Proyecto desarrollado para la gestión de información académica e institucional de la **Institución Universitaria Colegio Mayor del Cauca (UNIMAYOR)**.

---

## 1. Descripción del Proyecto

**Unimayor Conecta y Crece** es una plataforma web orientada a la gestión y seguimiento de estudiantes, actividades, participaciones y puntos dentro del entorno institucional.

El sistema está compuesto por un **frontend** desarrollado con React, Vite y TypeScript, y un **backend** desarrollado con Node.js y Express, conectado a una base de datos MySQL mediante una API REST.

La plataforma permite centralizar la información y facilitar su consulta mediante módulos administrativos, dashboards, gráficos y exportación de información a archivos Excel.

---

## 2. Alcance del Sistema

El sistema permite:

* Registro y administración de estudiantes.
* Gestión de actividades.
* Registro y consulta de participaciones.
* Gestión de puntos y criterios de puntuación.
* Gestión de áreas institucionales.
* Visualización de información mediante dashboard.
* Generación de gráficos estadísticos.
* Selección y filtrado de información por fechas.
* Exportación de información a archivos Excel.
* Consumo de servicios mediante una API REST.

---

## 3. Tecnologías Utilizadas

### 3.1 Frontend

* React
* React DOM
* Vite
* TypeScript
* Axios

### 3.2 Librerías principales

* **SweetAlert2:** alertas y notificaciones.
* **Lucide React:** iconos de la interfaz.
* **React Calendar:** calendario y selección de fechas.
* **XLSX:** exportación e importación de archivos Excel.
* **xlsx-js-style:** aplicación de estilos a archivos Excel.
* **Chart.js:** creación de gráficos estadísticos.
* **React-Chartjs-2:** integración de Chart.js con React.
* **Chartjs-plugin-datalabels:** visualización de etiquetas y valores en los gráficos.

### 3.3 Backend

* Node.js
* Express
* MySQL2
* Multer
* CORS
* Body-parser
* Dotenv

### 3.4 Herramientas de desarrollo

* NPM
* Vite
* TypeScript
* ESLint
* Git
* GitHub

---

## 4. Requisitos del Sistema

Para ejecutar el proyecto se requiere:

* **Node.js** versión 18 o superior.
* **NPM**.
* **MySQL** instalado y ejecutándose.
* Navegador web moderno como:

  * Google Chrome
  * Microsoft Edge
  * Mozilla Firefox
* Git para clonar el repositorio.

---

## 5. Estructura del Proyecto

La estructura general del proyecto se encuentra organizada de la siguiente manera:

```text
UnimayorConectayCrece/
│
├── app-unimayor/
│
├── bd/
│   ├── INSERT DE LA BASE DE DATOS UNIMAYOR CONECTA Y CRECE.sql
│   └── UNIMAYORBASEDEDATOS.sql
│
├── back/
│   ├── uploads/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env
│
├── frontend-nuevo/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── assets/
│   │   ├── App.tsx
│   │   └── main.tsx
│   │
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.ts
│   └── tsconfig.json
│
├── node_modules/
├── tests/
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

### Descripción de las carpetas principales

* **bd/**: contiene los scripts SQL utilizados para crear y poblar la base de datos.
* **back/**: contiene el código del servidor y la API REST.
* **frontend-nuevo/**: contiene la aplicación web desarrollada en React.
* **app-unimayor/**: contiene el módulo adicional de la aplicación.
* **tests/**: contiene las pruebas automatizadas del proyecto.
* **README.md**: contiene la documentación principal del proyecto.

---

## 6. Instalación del Proyecto

### 6.1 Clonar el repositorio

Clonar el repositorio utilizando Git:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar a la carpeta del proyecto:

```bash
cd UnimayorConectayCrece
```

### 6.2 Configurar la base de datos

Iniciar el servicio de **MySQL** y ejecutar los archivos SQL ubicados en la carpeta:

```text
bd/
```

Primero se debe crear la estructura de la base de datos y posteriormente ejecutar los scripts de inserción de información.

### 6.3 Instalar dependencias del backend

Ingresar a la carpeta del backend:

```bash
cd back
```

Instalar las dependencias:

```bash
npm install
```

### 6.4 Configurar variables de entorno

Crear o configurar el archivo:

```text
.env
```

Con los datos correspondientes a la conexión de MySQL:

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=unimayor
```

Los valores deben ajustarse de acuerdo con la configuración de MySQL utilizada.

### 6.5 Instalar dependencias del frontend

Desde la carpeta principal ingresar a:

```bash
cd frontend-nuevo
```

Instalar las dependencias:

```bash
npm install
```

Las principales librerías adicionales utilizadas son:

```bash
npm install xlsx
npm install xlsx-js-style
npm install chart.js
npm install react-chartjs-2
npm install chartjs-plugin-datalabels
npm install react-calendar
```

---

## 7. Configuración y ejecución

### 7.1 Ejecutar el Backend

Ingresar a la carpeta del backend:

```bash
cd back
```

Ejecutar el servidor:

```bash
node server.js
```

También puede utilizarse:

```bash
npm run dev
```

Si la configuración es correcta, el servidor estará disponible en:

```text
http://localhost:3000
```

### 7.2 Ejecutar el Frontend

Abrir una nueva terminal y dirigirse a:

```bash
cd frontend-nuevo
```

Ejecutar:

```bash
npm run dev
```

La aplicación estará disponible normalmente en:

```text
http://localhost:5173
```

El frontend requiere que el backend se encuentre ejecutándose para realizar correctamente las solicitudes a la API.

---

## 8. Módulos del Sistema

El sistema cuenta con los siguientes módulos principales:

* **Dashboard:** visualización general de indicadores e información estadística.
* **Estudiantes:** administración y consulta de estudiantes.
* **Actividades:** creación, consulta y administración de actividades.
* **Participaciones:** registro y consulta de participación de los estudiantes.
* **Puntos:** gestión y asignación de puntos.
* **Criterios:** administración de criterios utilizados para la asignación de puntos.
* **Áreas:** gestión de las áreas institucionales.
* **Reportes:** consulta, filtrado y exportación de información.
* **Catálogo:** administración de productos o elementos disponibles.
* **Redenciones:** gestión de las redenciones realizadas por los estudiantes.

---

## 9. Contexto Académico

**Unimayor Conecta y Crece** es un proyecto académico desarrollado en el marco del programa de **Desarrollo de Software** de la **Institución Universitaria Colegio Mayor del Cauca**.

El proyecto busca aplicar conocimientos relacionados con:

* Desarrollo web.
* Bases de datos.
* Arquitectura de software.
* Desarrollo frontend y backend.
* APIs REST.
* Gestión de información.
* Pruebas de software.
* Control de versiones.
* Visualización y análisis de datos.

### Autores

**Karol Tatiana Ibarra Narváez**
**Andres Camilo Garzón Sánchez**

**Institución Universitaria Colegio Mayor del Cauca**
**Facultad de Ingeniería**
**Popayán – Cauca, Colombia**
**2026**

---

## 10. Licencia del Proyecto

Este proyecto ha sido desarrollado con fines **académicos e institucionales**.

El código y los recursos incluidos en este repositorio pertenecen al proyecto **Unimayor Conecta y Crece** y a sus autores.

No se permite la comercialización, distribución o utilización del proyecto con fines comerciales sin la autorización correspondiente de los autores o de la institución.

---
