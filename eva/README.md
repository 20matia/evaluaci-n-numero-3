
# Aplicación de Gestión de Proyectos Personales

Esta aplicación permite gestionar proyectos personales asociados a usuarios, implementando una relación 1:N utilizando Node.js, Express y MongoDB (Mongoose).

## Características

- **Esquema Usuario**: Incluye validaciones y seguridad con `bcrypt` para el manejo de contraseñas.
- **Esquema Proyecto**: Relacionado con el Usuario mediante `ObjectId` y `ref`.
- **Métodos API**:
  - `POST /api/usuarios`: Crear un nuevo usuario.
  - `GET /api/usuarios`: Obtener lista de usuarios.
  - `POST /api/proyectos`: Registrar un proyecto asociado a un usuario.
  - `GET /api/proyectos`: Consultar proyectos utilizando **agregaciones ($lookup)** para incluir la información completa del usuario.
- **Vista Frontend**: Interfaz web intuitiva con Bootstrap para el registro y visualización de datos en tiempo real.

## Requisitos

- Node.js instalado.
- MongoDB corriendo localmente o una URI de MongoDB Atlas.

## Instalación

1. Descomprimir el archivo ZIP.
2. Navegar a la carpeta del proyecto:
   ```bash
   cd personal-projects-app
   ```
3. Instalar dependencias:
   ```bash
   npm install
   ```
4. Configurar el archivo `.env` con tu URI de MongoDB (por defecto usa `mongodb://localhost:27017/personal-projects-db`).
5. Iniciar la aplicación:
   ```bash
   node app.js
   ```
6. Abrir en el navegador: `http://localhost:3000`

## Estructura del Proyecto

- `models/`: Esquemas de Mongoose (Usuario y Proyecto).
- `controllers/`: Lógica de negocio y manejo de peticiones.
- `routes/`: Definición de los endpoints de la API.
- `public/`: Archivos estáticos (Vista HTML).
- `app.js`: Punto de entrada de la aplicación.
