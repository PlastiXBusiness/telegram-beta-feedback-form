# Telegram Beta Feedback Form

Formulario estatico listo para desplegar en GitHub Pages y recoger feedback anonimo sobre un chatbot beta de Telegram.

## Que incluye

- Landing/formulario responsive para mostrar como QR en un evento.
- Envio de respuestas a Google Sheets mediante Google Apps Script.
- Redireccion automatica a la hoja de calculo despues del envio.

## Estructura

- `index.html`: pagina del formulario.
- `styles.css`: estilos.
- `app.js`: logica de validacion, envio y redireccion.
- `config.js`: configuracion del endpoint y la URL de redireccion.
- `google-apps-script.gs`: script para pegar en Google Apps Script y guardar respuestas en la hoja.

## Conexion con Google Sheets

1. Abre la hoja: `https://docs.google.com/spreadsheets/d/1OkDvYiZROUQtn_i57Pv585lww4Y9A5kUK-KsUuv3o74/edit?usp=sharing`
2. Ve a `Extensiones -> Apps Script`.
3. Crea un proyecto nuevo y pega el contenido de `google-apps-script.gs`.
4. Guarda el proyecto.
5. Pulsa `Implementar -> Nueva implementacion`.
6. Elige `Aplicacion web`.
7. En `Ejecutar como`, selecciona tu cuenta.
8. En `Quien tiene acceso`, selecciona `Cualquiera`.
9. Implementa y copia la URL de la aplicacion web.
10. Abre `config.js` y pega esa URL en `appsScriptUrl`.

## Despliegue en GitHub Pages

1. Si esta carpeta aun no es un repo Git independiente, inicializala aqui mismo y conectala al repo remoto `telegram-beta-feedback-form`.
2. Sube estos archivos.
3. En GitHub, entra en `Settings -> Pages`.
4. En `Build and deployment`, selecciona `Deploy from a branch`.
5. Elige la rama principal y la carpeta `/root`.
6. Guarda y espera a que GitHub te entregue la URL publica.
7. Usa esa URL para generar el QR.

## Recomendacion

Antes del evento, haz una prueba completa:

1. Abre la web publicada.
2. Envia una respuesta de prueba.
3. Confirma que aparece en la pestaña `Feedback` de la hoja.
4. Comprueba que, al enviar, redirige a la hoja compartida.
