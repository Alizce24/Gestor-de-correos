📧 Frontend para Envío de Correos con Plantillas HTML
Este proyecto es una interfaz web sencilla desarrollada con React + Tailwind CSS que permite redactar y enviar correos electrónicos a través de un backend. Su objetivo es facilitar la comunicación profesional con un diseño atractivo y la posibilidad de incluir contenido HTML personalizado en los mensajes.

✨ Características
Formulario simple con campos: destinatario, asunto y mensaje.

Integración con backend vía API REST (endpoint /send-email).

Feedback visual durante el envío (spinner de carga) y mensajes de éxito/error.

Diseño moderno y responsive gracias a Tailwind CSS.

Sin dependencias de base de datos ni gestión de estados (solo envío de correos).

🛠️ Tecnologías utilizadas
React (con Vite)

Tailwind CSS para estilos

React Icons para íconos

Fetch API para comunicación con el backend

📋 Requisitos previos
Node.js (versión 18 o superior) y npm instalados.

Backend de Andrea corriendo localmente (o en una URL accesible) con el endpoint /send-email configurado para aceptar POST en formato JSON.

🚀 Instalación y uso
Sigue estos pasos para poner en marcha el proyecto:

1. Clonar o descargar el repositorio
bash
git clone <URL_DEL_REPOSITORIO>
cd nombre-del-proyecto
2. Instalar dependencias
bash
npm install
3. Configurar la URL del backend
Por defecto, la aplicación intentará conectarse a http://127.0.0.1:5000/send-email. Si tu backend corre en otra dirección o puerto, edita el archivo src/App.jsx y modifica la URL en la función handleSubmit:

javascript
const response = await fetch('http://tu-ip:puerto/send-email', {
  // ...
});
4. Ejecutar en modo desarrollo
bash
npm run dev
Esto iniciará el servidor de desarrollo en http://localhost:5173 (por defecto). Abre esa URL en tu navegador.

5. Compilar para producción
Cuando estés listo para desplegar, genera los archivos estáticos:

bash
npm run build
Los archivos resultantes estarán en la carpeta dist, listos para ser servidos por cualquier servidor web (Nginx, Apache, etc.).

📡 Uso de la API
El frontend espera que el backend de Andrea tenga un endpoint POST en /send-email que reciba un JSON con la siguiente estructura:

json
{
  "to_email": "correo@ejemplo.com",
  "subject": "Asunto del mensaje",
  "message": "Contenido del correo (puede ser texto plano o HTML)"
}
Respuesta esperada:

200 OK si el correo se envió correctamente.

Cualquier otro código de estado se considerará error y se mostrará un mensaje en la interfaz.

Si el backend requiere un formato diferente (por ejemplo, campos con otros nombres o que el mensaje sea HTML envuelto en una etiqueta), ajusta el objeto en src/App.jsx según sea necesario.

🎨 Personalización de estilos
Los estilos están escritos con clases de Tailwind directamente en los componentes. Si deseas cambiar colores, fuentes o distribución, edita las clases en src/App.jsx. Para modificaciones más profundas (tema, colores globales), puedes editar el archivo tailwind.config.js.

📁 Estructura del proyecto
text
├── public/             # Archivos estáticos (favicon, etc.)
├── src/
│   ├── App.jsx         # Componente principal con el formulario
│   ├── main.jsx        # Punto de entrada de React
│   ├── index.css       # Importación de Tailwind
│   └── ...
├── index.html
├── package.json
├── tailwind.config.js  # Configuración de Tailwind
├── vite.config.js      # Configuración de Vite
└── README.md
📝 Notas importantes
El frontend no guarda ningún dato (ni en localStorage ni en base de datos). Todo se envía directamente al backend.

Asegúrate de que el backend tenga configurado CORS para aceptar peticiones desde el origen donde se ejecute el frontend (por ejemplo, http://localhost:5173 en desarrollo).

Si el backend no responde, verifica que esté corriendo y que la URL sea correcta.
