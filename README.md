# Sistema de Biblioteca - CRUD con Node.js, Express, Firebase, Swagger y Docker

## 🚀 Instrucciones de Despliegue

### 1. Configuración de Firebase
```bash
# 1. Se crear proyecto Firebase
# 2. Se habilitar Firestore
# 3. Se crear Service Account Key
```

### 2. Ejecución Local
```bash
npm install        # Instala el node_modules
npm run init-data  # Datos de prueba
npm run dev        # Desarrollo
npm start          # Producción
```

### 3. Ejecución con Docker
```bash
docker build -t nombre-de-app . #Esto creará una imagen llamada nombre-de-app.
docker run -p 3000:3000 nombre-de-app #Esto iniciará la aplicación en un contenedor. Se accede a ella en http://localhost:3000.
```

### 4. Testing
```bash
npm test           # Tests unitarios
```

## 📱 Endpoints de la API

**Base URL:** `http://localhost:3000`

### Libros 📚
- `GET /api/` - Lista todos los libros
- `POST /api/` - Crea un libro nuevo
- `PUT /api/:id` - Actualiza libro
- `DELETE /api/:id` - Elimina libro

### Documentación 📖
- `GET /api-docs` - Swagger UI interactivo

### Credenciales/Configuración de Firebase
```bash
# 1. Nombre del proyecto: HerramientaSoftware
# 2. ID del Proyecto:     herramientasoftware-66519 
# 3. Numero del Proyecto: 897816016843