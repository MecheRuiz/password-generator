# Generador de Contraseñas Seguras

Una herramienta sencilla y potente que crea **contraseñas aleatorias seguras** con distintos criterios, ideal para proteger tus cuentas y proyectos personales.  
Disponible en **versión Web (HTML, CSS, JS)** o **versión Python (línea de comandos)**.

---

## Descripción

Este proyecto te permite generar contraseñas personalizadas según tus preferencias:

- Longitud configurable (8–64 caracteres)
- Inclusión de **mayúsculas, minúsculas, números y símbolos**
- Opción para **evitar caracteres ambiguos** (`O/0`, `l/1`, etc.)
- Posibilidad de **incluir al menos un carácter de cada tipo**
- Generación **criptográficamente segura**

Además, la versión web incluye:
- Medidor visual de fuerza de la contraseña  
- Botón para copiar fácilmente al portapapeles  
- Interfaz limpia y responsive  

---

## Tecnologías utilizadas

| Versión | Tecnologías |
|----------|--------------|
|  Web | HTML5, CSS3, JavaScript (ES6), `crypto.getRandomValues()` |
| Python | Python 3.x, módulo `secrets` |

---

##  Cómo usar

###  Versión Web
1. Descarga o clona el repositorio:
   ```bash
   git clone https://github.com/tu-usuario/password-generator.git
