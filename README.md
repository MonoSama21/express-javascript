# 📚 API REST - Sistema de Gestión Educativa

API RESTful creada con **Express.js** y **MySQL** para gestionar estudiantes, profesores y cursos.

---

## 🚀 Tecnologías Utilizadas

- **Node.js** - Entorno de ejecución
- **Express.js v5.2.1** - Framework web
- **MySQL2 v3.16.3** - Cliente de base de datos
- **CORS v2.8.6** - Manejo de peticiones cross-origin
- **Nodemon v3.1.11** - Auto-reinicio del servidor en desarrollo

---

## 📁 Estructura del Proyecto

```
CURSO EXPRESS/
│
├── index.js                          # Punto de entrada del servidor
├── package.json                      # Dependencias del proyecto
│
├── controllers/                      # Lógica de negocio
│   ├── estudiantesController.js
│   ├── profesoresController.js
│   └── cursosController.js
│
├── routes/                           # Definición de rutas
│   ├── estudiantesRoutes.js
│   ├── profesoresRoutes.js
│   └── cursosRoutes.js
│
├── models/                           # Modelos de datos
│   ├── estudiantesModels.js
│   └── profesoresModels.js
│
└── database/                         # Configuración de BD
    └── conexion.js
```

---

## ⚙️ Configuración Inicial

### 1. Instalar Dependencias
```bash
npm install
```

### 2. Configurar Base de Datos
Editar `database/conexion.js` con tus credenciales:

```javascript
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '123456',      // ⚠️ Cambiar por tu contraseña
    database: 'sys'          // ⚠️ Cambiar por tu base de datos
})
```

### 3. Iniciar Servidor
```bash
node index.js
```
El servidor se ejecutará en: `http://localhost:6500`

---

## 📌 Endpoints de la API

### 👨‍🎓 **ESTUDIANTES** `/estudiantes`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/estudiantes` | Obtener todos los estudiantes |
| `GET` | `/estudiantes/:id` | Obtener un estudiante por ID |
| `POST` | `/estudiantes` | Crear nuevo estudiante |
| `PUT` | `/estudiantes/:id` | Actualizar estudiante |
| `DELETE` | `/estudiantes/:id` | Eliminar estudiante |

**Body para POST/PUT:**
```json
{
    "dni": "72490012",
    "nombre": "Yrvin",
    "apellido": "Pachas",
    "email": "yrvin@gmail.com"
}
```

---

### 👨‍🏫 **PROFESORES** `/profesores`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/profesores` | Obtener todos los profesores |
| `GET` | `/profesores/:id` | Obtener un profesor por ID |
| `POST` | `/profesores` | Crear nuevo profesor |
| `PUT` | `/profesores/:id` | Actualizar profesor |
| `DELETE` | `/profesores/:id` | Eliminar profesor |

**Body para POST/PUT:**
```json
{
    "dni": "12345678",
    "nombre": "Juan",
    "apellido": "García",
    "email": "juan@gmail.com",
    "profesion": "Ingeniero",
    "telefono": "987654321"
}
```

---

### 📖 **CURSOS** `/cursos`

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| `GET` | `/cursos` | Obtener todos los cursos |
| `GET` | `/cursos/:id` | Obtener un curso por ID |
| `POST` | `/cursos` | Crear nuevo curso |
| `PUT` | `/cursos/:id` | Actualizar curso |
| `DELETE` | `/cursos/:id` | Eliminar curso |
| `POST` | `/cursos/registraEstudiante` | Asociar estudiante a curso |

**Body para POST/PUT curso:**
```json
{
    "nombre": "Matemáticas",
    "descripcion": "Curso de matemáticas básicas",
    "profesor_id": 1
}
```

**Body para asociar estudiante:**
```json
{
    "curso_id": 1,
    "estudiante_id": 3
}
```

---

## ⚠️ NOTAS IMPORTANTES

### 🔴 Problema Común: `req.body` undefined
**Error:** `Cannot destructure property 'dni' of 'req.body' as it is undefined`

**Causa:** Enviar header incorrecto en Postman

❌ **Incorrecto:**
```
Content-Type: text/plain
```

✅ **Correcto:**
```
Content-Type: application/json
```

En Postman:
1. Ir a pestaña **Body**
2. Seleccionar **raw**
3. Elegir **JSON** en el dropdown (NO Text)

---

### 🔴 Problema: Foreign Key Constraint
**Error:** `Cannot add or update a child row: a foreign key constraint fails`

**Causa:** Intentar asociar un estudiante a un curso que no existe

**Solución:**
1. Primero verificar que el curso existe: `GET /cursos`
2. Si no existe, crear el curso: `POST /cursos`
3. Luego asociar el estudiante con el ID correcto del curso

**Orden correcto:**
```bash
# 1. Crear profesor
POST /profesores
{ "dni": "123", "nombre": "Juan", ... }

# 2. Crear curso con el profesor_id
POST /cursos
{ "nombre": "Matemáticas", "profesor_id": 1 }

# 3. Crear estudiante
POST /estudiantes
{ "dni": "456", "nombre": "María", ... }

# 4. Asociar estudiante al curso
POST /cursos/registraEstudiante
{ "curso_id": 1, "estudiante_id": 1 }
```

---

### 🔴 Problema: Petición se queda cargando
**Causa:** Falta `return` o respuesta duplicada en el controlador

**Solución:** Asegúrate de que cada ruta envíe UNA SOLA respuesta y retorne después:

```javascript
// ❌ INCORRECTO - puede enviar dos respuestas
if (err) {
    res.status(400).send(err);
}
res.status(200).json(rows);  // Se ejecuta siempre

// ✅ CORRECTO - solo una respuesta
if (err) {
    return res.status(400).send(err);  // return detiene la ejecución
}
res.status(200).json(rows);
```

---

## 🛠️ Middlewares Configurados

```javascript
app.use(express.json());  // Parsea JSON en el body
app.use(cors());          // Permite peticiones desde otros orígenes
```

---

## 📊 Códigos de Estado HTTP

| Código | Significado | Uso en la API |
|--------|-------------|---------------|
| `200` | OK | GET exitoso |
| `201` | Created | POST/PUT exitoso |
| `400` | Bad Request | Error en la petición |
| `500` | Server Error | Error interno del servidor |

---

## 🎯 Arquitectura del Proyecto

### Patrón MVC (Model-View-Controller)
- **Models:** Definen la estructura de datos
- **Controllers:** Contienen la lógica de negocio (clases con métodos)
- **Routes:** Definen las rutas y conectan con los controladores

### Controladores como Clases
```javascript
class EstudianteController {
    consultar(req, res) { ... }
    consultarDetalle(req, res) { ... }
    ingresar(req, res) { ... }
    actualizar(req, res) { ... }
    borrar(req, res) { ... }
}

module.exports = new EstudianteController();
```

---

## 🔐 Seguridad

⚠️ **IMPORTANTE:** Este proyecto es para aprendizaje. En producción considerar:

- [ ] Variables de entorno para credenciales (`.env`)
- [ ] Validación de datos de entrada
- [ ] Autenticación y autorización (JWT)
- [ ] Hashing de contraseñas
- [ ] Rate limiting
- [ ] Sanitización de queries SQL (preparadas)

---

## 📝 Scripts Útiles

```bash
# Iniciar servidor
node index.js

# Iniciar con nodemon (auto-reinicio)
nodemon index.js

# Ver puerto ocupado (Windows)
netstat -ano | findstr :6500

# Matar proceso (Windows)
taskkill /PID <PID> /F
```

---

## 🧪 Testing con Postman

### Colección de Pruebas
1. Crear colección "API Cursos"
2. Configurar base URL: `http://localhost:6500`
3. Agregar peticiones según endpoints
4. Guardar ejemplos de respuestas

### Variables de Entorno
```
baseUrl: http://localhost:6500
```

Uso en peticiones:
```
{{baseUrl}}/estudiantes
```

---

## 📚 Conceptos Clave

### Middleware
Funciones que se ejecutan ANTES de llegar a las rutas:
```javascript
app.use(express.json());  // Middleware global
```

### Parámetros de Ruta
```javascript
router.get('/:id', ...)
const { id } = req.params;  // URL: /estudiantes/5
```

### Body de Petición
```javascript
const { nombre, email } = req.body;  // Datos JSON enviados
```

### Queries SQL Preparadas
```javascript
db.query('SELECT * FROM estudiantes WHERE id = ?', [id], ...)
// Previene SQL injection
```

---

## 🐛 Debugging

### Ver errores detallados
```javascript
console.log('Body recibido:', req.body);
console.log('Params:', req.params);
console.log('Error BD:', err);
```

### Verificar parseo JSON
```javascript
app.use((req, res, next) => {
    console.log('Content-Type:', req.headers['content-type']);
    next();
});
```

---

## 📖 Recursos de Aprendizaje

- **Express:** https://expressjs.com/
- **MySQL2:** https://www.npmjs.com/package/mysql2
- **REST APIs:** https://restfulapi.net/
- **HTTP Status Codes:** https://httpstatuses.com/

---

## 👤 Autor

**Yrvin Pachas - QA Automation / FullStack Developer**  
Proyecto de aprendizaje - Curso Express.js

---

## 📄 Licencia

ISC
