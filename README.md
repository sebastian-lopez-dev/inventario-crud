# Inventario CRUD

Aplicación web para gestionar los productos de un almacén: permite crear, listar, editar y eliminar productos.

![Pantalla del inventario](docs/pantalla.png)

## Tecnologías

- **Backend:** Java 25, Spring Boot, Spring Data JPA
- **Frontend:** Angular, TypeScript
- **Base de datos:** MySQL

## Funcionalidades

- CRUD completo de productos
- Validación de datos en el frontend y en el backend
- Control de códigos repetidos
- Contraseña fuera del código, con una variable de entorno

## API

| Método | Ruta | Descripción |
|---|---|---|
| GET | /api/productos | Lista los productos |
| POST | /api/productos | Crea un producto |
| PUT | /api/productos/{id} | Actualiza un producto |
| DELETE | /api/productos/{id} | Elimina un producto |

## Cómo ejecutarlo

Necesitas Java 25, Node.js y MySQL.

1. Crea la base de datos:

```sql
CREATE DATABASE inventario;
```

2. Inicia el backend (PowerShell):

```powershell
cd backend
$env:DB_PASSWORD='tu_clave'
.\mvnw spring-boot:run
```

3. En otra terminal, inicia el frontend:

```powershell
cd frontend
npm install
npm start
```

4. Abre http://localhost:4200