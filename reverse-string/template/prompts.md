# Prompts usados para el ejercicio "reverse-string"

**Chatbot usado:** V0  

## Prompt inicial  
Crea una página web con HTML y JavaScript que invierta el orden de una cadena de texto.  
Debe tener:
- Un input para introducir texto.  
- Un botón para ejecutar la inversión.  
- Un área para mostrar el resultado.  
- El ejemplo: si introduzco `AI4Devs` debe devolver `sveD4IA`.  
Incluye el código `index.html` y `script.js`.

## Prompt(s) de refinamiento
- "Asegúrate de que la función respete caracteres Unicode y emojis (usa Array.from)."
- "Agrega manejo de 'Enter' en el input."
- "Agrega un botón para copiar el resultado al portapapeles."
- "Aplica estilos modernos con TailwindCSS y efecto glassmorphism."
- "Agrega animaciones suaves, colores agradables y una interfaz tipo tarjeta centrada."
- "Agrega un footer sencillo que evidencie el nombre del autor - Nicolas Erazo."

## Prompt final
Crea una versión moderna y visualmente atractiva de la página web que invierte el orden de una cadena de texto.  
Debe incluir:
- `index.html` y `script.js` funcionales.  
- Un input para introducir texto, un botón para invertirlo y un área donde mostrar el resultado.  
- Un botón adicional para copiar el texto resultante al portapapeles.  
- Soporte para caracteres Unicode y emojis usando `Array.from(str).reverse().join('')`.  
- Estilo **glassmorphism** con **TailwindCSS**, tipografía moderna y animaciones suaves (fade-in, hover, etc.).  
- Mensajes amigables si no se introduce texto, y feedback visual al copiar.  
- Diseño centrado, limpio, profesional y completamente responsivo.  
Ejemplo: si escribo `AI4Devs`, debe devolver `sveD4IA`.
