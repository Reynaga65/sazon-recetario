# Sazón — Recetario digital

Aplicación web de recetario digital desarrollada como **Proyecto Final** de la materia *Desarrollo de Aplicaciones Web en la Nube y Móviles*.

**Sazón** permite explorar recetas mexicanas, filtrarlas, ver ingredientes y pasos, agregar recetas propias y guardar favoritas. Todo se almacena localmente en el navegador.

Link de app: [sazon-recetario-rho.vercel.app](https://sazon-recetario-rho.vercel.app/)

Link de video: https://drive.google.com/file/d/1RwiLVXUo13pQjktwSR5yJ9X5AZU2Fx9_/view?t=4.465 

## Integrantes

| Nombre                    | Rol sugerido                         |
| ------------------------- | ------------------------------------ |
| Juan Manuel Ramos Reynaga | Líder técnico / Unico en el equipo |

---

## Problema que resuelve

Las recetas de casa suelen estar dispersas en cuadernos, chats y capturas de pantalla. **Sazón** las concentra en un solo lugar accesible desde el navegador, con búsqueda, categorías y favoritos, sin necesidad de registrarse ni de servidor.

---

## Funcionalidades principales

- **Inicio / Dashboard**: resumen de recetas, favoritas, tiempo promedio y “receta del día”.
- **Listado de recetas**: búsqueda por nombre o ingrediente + filtro por categoría.
- **Detalle de receta**: ingredientes, pasos, tiempo, porciones e ícono.
- **Nueva receta**: formulario completo con validación (nombre, categoría, tiempo, porciones, ingredientes y pasos).
- **Favoritos**: marcar/desmarcar con ♡/♥; se guardan en `localStorage`.
- **Eliminar**: las recetas agregadas por el usuario se pueden borrar.
- **Acerca de**: descripción del proyecto, tecnologías y equipo.
- **Pie de página**: nombres de integrantes, materia, profesor y calendario.

---

## Tecnologías utilizadas

- HTML5
- CSS3 (variables CSS, diseño responsive, soporte de modo oscuro)
- JavaScript vanilla (sin frameworks ni librerías)
- `localStorage` para persistencia de recetas propias y favoritos
- Enrutamiento por hash (`#/recetas`, `#/nueva`, etc.)

---

## Herramientas de IA utilizadas

- **Grok (xAI)** y/o ChatGPT / otras herramientas autorizadas por el profesor.
- Uso principal: generar estructura inicial de pantallas, componentes reutilizables, estilos, validaciones del formulario, datos de ejemplo y documentación (README).
- El equipo revisó, adaptó y comprendió todo el código generado.

---

## Estructura del proyecto

```
sazon/
├── index.html          # Punto de entrada
├── css/
│   └── styles.css      # Estilos globales y componentes
├── js/
│   ├── data.js         # CONFIG, categorías y recetas de ejemplo
│   ├── components.js   # Componentes reutilizables (tarjetas, chips, etc.)
│   └── app.js          # Estado, rutas y vistas
└── README.md
```

---

## Instrucciones de instalación y ejecución

### Opción 1 — Abrir directamente

1. Descarga o clona el repositorio.
2. Abre el archivo `index.html` en cualquier navegador moderno (Chrome, Firefox, Edge, Safari).

### Opción 2 — Servidor local (recomendado)

```bash
# Con Python 3
cd sazon
python -m http.server 5500

# O con Node (si tienes npx)
npx serve .
```

Luego abre `http://localhost:5500` (o el puerto que indique).

### Opción 3 — Despliegue

- Desplegado en **Vercel**: [https://sazon-recetario-rho.vercel.app/](https://sazon-recetario-rho.vercel.app/)
- No requiere build ni variables de entorno.

---

## Capturas de pantalla
<img width="1919" height="809" alt="image" src="https://github.com/user-attachments/assets/a1c2f7c5-dceb-46cc-8517-32db42ff432c" />
<img width="1919" height="671" alt="image" src="https://github.com/user-attachments/assets/e7b8a996-c8b5-440d-985b-a7c58e3a3bce" />
<img width="997" height="584" alt="image" src="https://github.com/user-attachments/assets/41cd3938-7e97-4256-adb4-b4313d15591a" />
<img width="959" height="652" alt="image" src="https://github.com/user-attachments/assets/ce620167-65b6-43d0-84b5-22655a284874" />
<img width="1228" height="750" alt="image" src="https://github.com/user-attachments/assets/745e58ac-0f89-4381-ba9c-d99901878ab8" />

---

## Diagrama de funcionamiento de pantallas


```text
[Inicio]
   ├──→ [Recetas] ←→ [Detalle de receta]
   │         ↑              │
   │         └──── Favorito ┘
   ├──→ [Nueva receta] → (guarda) → [Detalle]
   ├──→ [Favoritos]
```

---

## Cómo contribuir / commits

El desarrollo se registró mediante commits incrementales en este repositorio:
- `feat: estructura inicial del recetario web Sazón`
- `feat: agrega iconos y funcionalidades de recetas y favoritos`
- `docs: actualiza README con capturas de pantalla y enlace de Vercel`
---

## Conclusiones del equipo

El proyecto me permitió construir una aplicación web completa con HTML, CSS y JavaScript sin frameworks, organizar el código en archivos separados, usar GitHub para el control de versiones y su despliegue, y emplear la IA como apoyo sin perder el control del código. Aunque fue difícil hacerlo solo, me ayudó a organizarme mejor y a resolver los errores por mi cuenta, y al final logré tener una aplicación funcional.
---

## Licencia / Uso académico

Proyecto académico para la materia *Desarrollo de Aplicaciones Web en la Nube y Móviles*.
No se permite copiar literalmente sin adaptación ni comprensión del código.
