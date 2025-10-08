# Validación de Datos & Manejo de Errores HTTP
Proyecto académico - entrega para evaluación.

## Estructura
- index.html
- style.css
- script.js
- server.js
- package.json
- users.json (creado al registrar usuarios en el servidor)

## Instrucciones para ejecutar (local)
1. Instala dependencias:
   ```
   npm install
   ```
2. Inicia el servidor:
   ```
   npm start
   ```
3. Abre en el navegador:
   ```
   http://localhost:3000
   ```

El frontend intentará enviar al endpoint `/api/register`. Si el servidor no está activo, el formulario seguirá funcionando con la simulación local (mockRegister), por lo que no se pierden validaciones ni comportamiento.

> Nota: Este proyecto es para uso educativo; en una aplicación real **no** se deben guardar contraseñas en texto plano en un JSON.
