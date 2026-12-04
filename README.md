# Sazón — Recetario digital

Aplicación web de recetario digital desarrollada como **Proyecto Final** de la materia *Desarrollo de Aplicaciones Web en la Nube y Móviles*.

**Sazón** permite explorar recetas mexicanas, filtrarlas, ver ingredientes y pasos, agregar recetas propias y guardar favoritas. Todo se almacena localmente en el navegador.

---

## Integrantes

| Nombre | Rol sugerido |
|--------|--------------|
| Zeus Emanuel Gutiérrez Cobián | Líder técnico / repositorio |
| [Integrante 2] | Frontend / pantallas |
| [Integrante 3] | Funcionalidad / lógica |
| [Integrante 4] | UI, README y evidencias |

> Completa los nombres reales y elimina esta nota antes de entregar.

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

> En el PDF final se detalla el uso de prompts e iteraciones.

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
- Sube la carpeta a **GitHub Pages**, **Netlify** o **Vercel**.
- No requiere build ni variables de entorno.

---

## Capturas de pantalla

> Agrega aquí capturas reales de:
> - Pantalla de inicio
> - Listado con filtros
> - Detalle de una receta
> - Formulario de nueva receta
> - Favoritos

(Coloca las imágenes en una carpeta `docs/` o enlázalas desde el PDF.)

---

## Diagrama de funcionamiento de pantallas

El diagrama debe mostrar:

```
[Inicio]
   ├──→ [Recetas] ←→ [Detalle de receta]
   │         ↑              │
   │         └──── Favorito ┘
   ├──→ [Nueva receta] → (guarda) → [Detalle]
   ├──→ [Favoritos]
   └──→ [Acerca de]
```

Herramientas recomendadas: draw.io, Figma, Lucidchart o Canva.

---

## Cómo contribuir / commits

Cada integrante debe realizar **mínimo 2 commits reales** con mensajes claros, por ejemplo:

```
feat: crea pantalla de inicio y dashboard
feat: implementa formulario de nueva receta
feat: agrega favoritos con localStorage
fix: corrige navegación activa en detalle
style: mejora diseño responsive
docs: actualiza README con instrucciones
```

---

## Conclusiones del equipo

> Cada integrante escribe su conclusión personal en el PDF final.  
> Aquí puede ir un resumen breve del equipo:

El proyecto nos permitió aplicar la metodología de la Práctica 9 a un tema libre, organizarnos con GitHub, documentar el trabajo y usar IA de forma responsable para acelerar el desarrollo sin perder el control del código.

---

## Licencia / Uso académico

Proyecto académico para la materia *Desarrollo de Aplicaciones Web en la Nube y Móviles*.  
No se permite copiar literalmente sin adaptación ni comprensión del código.
