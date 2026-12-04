# Game Hub: backend

API REST de **Game Hub**, una aplicación para explorar un catálogo de videojuegos y armar una biblioteca personal. Cada cuenta tiene hasta 5 perfiles, y cada perfil ve solo los juegos aptos para su edad.

Trabajo práctico final fullstack MERN.

Frontend: https://github.com/J0C4P/TpFinal

Aplicación publicada: https://harmonious-bavarois-3f0a56.netlify.app/

API publicada: https://gamehub-backend-nmn1.onrender.com/api/health (en el plan gratuito, la primera petición puede tardar cerca de un minuto).

## Tecnologías

- Node.js y Express 5
- MongoDB con Mongoose
- JWT para la autenticación y bcryptjs para las contraseñas
- API externa: [RAWG](https://rawg.io/apidocs), para importar juegos

## Requisitos

- Node.js 22 o superior
- pnpm
- Una base de datos MongoDB (por ejemplo, un cluster gratuito de MongoDB Atlas)
- Una API key de RAWG (solo para importar juegos)

## Instalación

1. Clonar el repositorio e instalar las dependencias:

```bash
git clone https://github.com/J0C4P/gamehub-backend.git
cd gamehub-backend
pnpm install
```

2. Crear el archivo `.env` a partir del ejemplo y completarlo:

```bash
cp .env.example .env
```

3. Si se usa MongoDB Atlas, autorizar la IP desde **Network Access**.

4. Levantar el servidor:

```bash
pnpm dev
```

La API queda en `http://localhost:3000/api`. Para comprobar que responde: `http://localhost:3000/api/health`.

## Variables de entorno

- `MONGO_URI` (obligatoria): cadena de conexión a MongoDB, incluyendo el nombre de la base.
- `JWT_SECRET` (obligatoria): texto largo y aleatorio con el que se firman los tokens.
- `PORT`: puerto del servidor. Por defecto `3000`.
- `JWT_EXPIRES_IN`: duración del token. Por defecto `1d`.
- `CORS_ORIGIN`: dirección del frontend autorizado, sin barra final. Por defecto `http://localhost:5173`.
- `RAWG_API_KEY`: clave de RAWG. Sin ella la API funciona, pero la importación responde 503.

Para generar un valor para `JWT_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Comandos

- `pnpm dev`: servidor con reinicio automático.
- `pnpm start`: servidor para producción.
- `pnpm cargar-juegos`: carga 8 juegos de ejemplo sin duplicarlos.
- `pnpm hacer-admin correo@ejemplo.com`: convierte en administrador una cuenta ya registrada.

### Crear el primer administrador

El registro siempre crea usuarios comunes. Para tener un administrador:

1. Registrar una cuenta desde el frontend o con `POST /api/auth/register`.
2. Ejecutar `pnpm hacer-admin` con ese email.
3. Recargar la página del frontend.

## Roles y permisos

- **user:** administra sus propios perfiles, ve el catálogo de cada perfil, gestiona su biblioteca y escribe reseñas.
- **admin:** además crea, edita, borra e importa juegos, y puede borrar cualquier reseña.

Nadie accede a perfiles ajenos, ni siquiera un administrador.

## Restricción por edad

Se usa la clasificación ESRB. El límite depende del tipo de perfil y se aplica en el backend:

- `infantil`: hasta `everyone-10-plus`.
- `adolescente`: hasta `teen`.
- `adulto`: todas las clasificaciones, incluidos los juegos sin clasificar.

## Modelo de datos

- **User:** `email` (único), `password` (hash) y `role`.
- **Profile:** `user` (dueño), `nombre`, `avatar` y `tipo`.
- **Game:** `titulo`, `genero`, `plataforma`, `desarrollador`, `anioSalida`, `puntuacion`, `imagen`, `descripcion`, `multiplayer`, `servidoresActivos`, `esrb` y `externalId` (id en RAWG).
- **Library:** `profile`, `game` y `estado` (`quiero`, `jugando` o `completado`). Un juego no se repite dentro de un perfil.

- **Review:** `profile`, `game`, `puntuacion` (1 a 5), `comentario` (hasta 500 caracteres) y `horasJugadas` (`menos-1`, `1-5`, `5-15`, `15-30`, `30-50`, `50-100`, `mas-100` o `null`). Una por perfil y juego.

Al borrar un perfil o un juego también se borran sus reseñas y sus entradas de biblioteca. Si cambia el tipo de un perfil, los juegos que dejan de estar permitidos se ocultan sin borrarse.

## Endpoints

Todos empiezan con `/api`. Los protegidos requieren el encabezado `Authorization: Bearer <token>`.

### Públicos

- `GET /health`: estado de la API.
- `POST /auth/register`: crea una cuenta. Body: `email`, `password` (8 a 72 caracteres). Devuelve `user` y `token`.
- `POST /auth/login`: inicia sesión. Body: `email`, `password`. Devuelve `user` y `token`.

### Con sesión

- `GET /auth/me`: usuario del token.
- `GET /profiles`: perfiles propios.
- `POST /profiles`: crea un perfil (máximo 5). Body: `nombre`, `tipo`, `avatar` (opcional: imagen JPG, PNG o WEBP como data URL en base64, de hasta 90.000 caracteres; también se admite una dirección http o https).
- `GET /profiles/:profileId`: un perfil.
- `PUT /profiles/:profileId`: reemplaza un perfil. Mismo body que al crear.
- `DELETE /profiles/:profileId`: borra un perfil.

### Catálogo por perfil

- `GET /profiles/:profileId/games`: juegos aptos para el perfil. Admite filtros.
- `GET /profiles/:profileId/games/:gameId`: detalle de un juego apto.

### Biblioteca por perfil

- `GET /profiles/:profileId/library`: biblioteca del perfil.
- `POST /profiles/:profileId/library`: agrega un juego. Body: `gameId`, `estado` (opcional).
- `PATCH /profiles/:profileId/library/:gameId`: cambia el estado. Body: `estado`.
- `DELETE /profiles/:profileId/library/:gameId`: quita un juego.

### Reseñas

- `GET /profiles/:profileId/developers`: desarrolladores de los juegos aptos, para el filtro `desarrollador` del catálogo.
- `GET /profiles/:profileId/games/:gameId/reviews`: cantidad, promedio, reseña propia y las demás.
- `POST /profiles/:profileId/games/:gameId/review`: crea la reseña. Body: `puntuacion` y, opcionales, `comentario` y `horasJugadas`.
- `PUT /profiles/:profileId/games/:gameId/review`: reemplaza la reseña propia.
- `DELETE /profiles/:profileId/games/:gameId/review`: borra la reseña propia.

Los perfiles infantiles puntúan, pero no escriben ni reciben comentarios.

### Solo administradores

- `DELETE /reviews/:reviewId`: borra cualquier reseña.
- `GET /games`: todo el catálogo. Admite filtros.
- `POST /games`: crea un juego. Obligatorios: `titulo`, `genero` y `plataforma`.
- `GET /games/:gameId`: un juego.
- `PUT /games/:gameId`: reemplaza un juego.
- `DELETE /games/:gameId`: borra un juego.
- `GET /external/games?q=texto`: busca en RAWG (hasta 10 resultados) e indica cuáles ya están importados.
- `POST /external/games/import`: importa un juego. Body: `externalId` (número).

## Filtros y orden

Disponibles en `GET /games` y `GET /profiles/:profileId/games`, y combinables entre sí:

- `q`: parte del título.
- `genero` y `plataforma`: un valor o varios separados por coma.
- `anioMin` y `anioMax`: rango de años.
- `puntuacionMin`: de 0 a 10.
- `multiplayer`: `true` o `false`.
- `sort`: `titulo` (por defecto), `anioSalida`, `puntuacion` o `createdAt`.
- `order`: `asc` (por defecto) o `desc`.

Ejemplo:

```
GET /api/profiles/:profileId/games?genero=RPG,Aventura&puntuacionMin=8&sort=puntuacion&order=desc
```

## Errores

Las respuestas de error tienen un `message`. Las de validación suman `errors`, con un mensaje por campo.

- `400`: datos o id inválidos.
- `401`: sin sesión, token inválido o vencido, o credenciales incorrectas.
- `403`: sin permiso, perfil ajeno o juego no apto para el perfil.
- `404`: no encontrado.
- `409`: registro repetido o límite de perfiles alcanzado.
- `502` y `503`: RAWG falló o no está configurado.
- `500`: error interno.

## Estructura

El código está organizado por capas. Una petición recorre: ruta, middlewares, validador, controlador, servicio y modelo.

- `src/config`: variables de entorno y conexión a la base.
- `src/routes`: define los endpoints y qué protege a cada uno.
- `src/middlewares`: autenticación, roles, dueño del perfil, carga de juegos y errores.
- `src/validators`: validan los datos de entrada.
- `src/controllers`: reciben la petición y arman la respuesta.
- `src/services`: lógica de la aplicación.
- `src/models`: esquemas de Mongoose.
- `src/utils`: funciones y constantes compartidas.
- `src/scripts`: tareas de consola.

## Créditos

Datos e imágenes de los juegos importados: [RAWG](https://rawg.io/).
