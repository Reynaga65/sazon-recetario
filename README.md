# Sazón — Recetario digital

Aplicación web de recetario digital desarrollada como **Proyecto Final** de la materia *Desarrollo de Aplicaciones Web en la Nube y Móviles*.

**Sazón** permite explorar recetas mexicanas, filtrarlas, ver ingredientes y pasos, agregar recetas propias y guardar favoritas. Todo se almacena localmente en el navegador.

Link de app: [sazon-recetario-rho.vercel.app](https://sazon-recetario-rho.vercel.app/)

Link de video: 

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
<img width="1003" height="128" alt="image" src="https://github.com/user-attachments/assets/31dca330-94ca-44f2-a850-fe9b10258ee3" />
<img width="1047" height="249" alt="image" src="https://github.com/user-attachments/assets/3682c34e-cbd8-4869-982d-85b718b25f32" />
<img width="742" height="159" alt="image" src="https://github.com/user-attachments/assets/b5494b61-1fe9-4bc0-9b39-cebe58cd6d48" />
<img width="742" height="159" alt="image" src="https://github.com/user-attachments/assets/30cce04c-c8ff-4d84-a743-31aa1a53b978" />
<img width="742" height="159" alt="image" src="https://github.com/user-attachments/assets/07beb59e-a381-4ba5-bccc-8d4542ba648e" />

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

El proyecto nos permitió aplicar la metodología de la Práctica 9 a un tema libre, organizarnos con GitHub, documentar el trabajo y usar IA de forma responsable para acelerar el desarrollo sin perder el control del código.

---

## Licencia / Uso académico

Proyecto académico para la materia *Desarrollo de Aplicaciones Web en la Nube y Móviles*.
No se permite copiar literalmente sin adaptación ni comprensión del código.
