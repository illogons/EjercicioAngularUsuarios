# Ejercicio Angular Usuarios
 
 
## 1. Arrancar el back
 
1. Enciende MySQL.
2. Abre `usuarios/src/main/resources/application.properties` y revisa el usuario y la contraseña de MySQL. Por defecto usa `root` sin contraseña. Si la tuya es distinta, escríbela así:
 
   ```properties
   spring.datasource.password=${DB_PASSWORD:tu_contraseña}
   ```
 
3. Abre la carpeta `usuarios` en el IDE como proyecto Maven y ejecuta `UsuariosApplication`.
 
La base de datos `usuariosdb` y sus tablas se crean solas. Si está vacía, se cargan 20 usuarios de ejemplo.
 
Para comprobar que funciona, abre http://localhost:8080/api/users
 
## 2. Arrancar el front
 
Con el back encendido, abre otra terminal:
 
```bash
cd EjercicioRutasGonzalo
npm install
luego ng s -o 
```
 

## Rutas de la aplicación
 
| Ruta | Pantalla |
|---|---|
| `/home` | Listado de usuarios |
| `/usuario/:_id` | Detalle de un usuario |
| `/user-form` | Nuevo usuario |
| `/updateuser/:_id` | Actualizar usuario |
 
## API
 
| Método | URL | Acción |
|---|---|---|
| GET | `/api/users?page=1` | Listar usuarios |
| GET | `/api/users/{id}` | Ver un usuario |
| POST | `/api/users` | Crear usuario |
| PUT | `/api/users/{id}` | Actualizar usuario |
| DELETE | `/api/users/{id}` | Borrar usuario |
 
