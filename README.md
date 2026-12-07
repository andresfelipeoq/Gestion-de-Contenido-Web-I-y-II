# Gestión de Contenido Web I y II

https://andresfelipeoq.github.io/Gestion-de-Contenido-Web-I-y-II/

Sitio web dinámico y responsive con dos sesiones de formación sobre sistemas de gestión de contenido (CMS) y WordPress.

- **Sesión 1: Gestión de Contenido Web I.** Introducción a los CMS, instalación y configuración básica, gestión de contenidos, personalización inicial, plugins esenciales y buenas prácticas.
- **Sesión 2: Gestión de Contenido Web II.** Personalización de plantillas, temas y apariencia, integración de plugins y extensiones, gestión avanzada de usuarios y seguridad, e integración con servicios externos.

**Docente:** Ingeniero de Software Andres Felipe Osorio Quintero
**Canal:** https://www.youtube.com/@TecnicosUdeCaldas

## Tecnologías

La página fue creada con **HTML5, CSS3 y JavaScript** puros, sin frameworks ni librerías externas.

## Estructura del proyecto

```
gestion-contenido-web-I-y-II/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## HTML: etiquetas principales

- `<!DOCTYPE html>`, `<html lang="es">`, `<head>`, `<body>`
- `<meta charset>`, `<meta name="viewport">`, `<meta name="description">`, `<title>`, `<link>`, `<script>`
- Etiquetas semánticas: `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
- Títulos `<h1>` a `<h5>`, párrafos `<p>`, listas `<ul>` y `<li>`, `<span>`, `<strong>`, `<small>`
- `<a>` con `target="_blank"` y `rel="noopener noreferrer"`
- Formularios: `<button>`, `<label>`, `<input>` (text, color, range, checkbox), `<select>`, `<option>`, `<textarea>`
- Atributos de accesibilidad: `aria-label`, `aria-expanded`, `aria-controls`, `aria-selected`, `aria-live`, `role`
- Atributo `hidden` y atributos `data-*` para comunicar HTML con JavaScript

## CSS: recursos utilizados

- **Variables personalizadas** en `:root` con `var()` para la paleta verde, azul y blanco
- **Selectores:** de etiqueta, clase, id, atributo (`input[type=range]`, `[hidden]`), descendiente, hijo directo (`>`), grupo, pseudoclases (`:hover`, `:focus-visible`) y pseudoelementos (`::after`, `::before`)
- **Flexbox** y **CSS Grid** (`grid-template-columns`, `repeat()`, `grid-column`)
- `linear-gradient`, `radial-gradient` y texto con degradado (`background-clip: text`)
- **Animaciones** con `@keyframes` y **transiciones**
- Despliegue animado con `grid-template-rows` (`0fr` a `1fr`)
- `position: sticky`, `position: fixed`, `backdrop-filter`, `box-shadow`, `border-radius`
- Funciones `min()` y `clamp()`
- **Media queries** (`max-width`, `prefers-reduced-motion`) para diseño responsive y accesibilidad

## JavaScript: conceptos utilizados

- Variables con `const` y `let`, y `"use strict"`
- Arreglos de objetos (`MODULES`, `MODULES2`, `LABS`, `LABS2`, `CMS`, `API`, `ROLES`) y objetos literales
- Funciones tradicionales y funciones flecha
- Template literals para generar HTML dinámico
- Métodos de arreglos y objetos: `map`, `forEach`, `filter`, `join`, `from`, `Object.keys`, `Object.entries`
- Selección y manipulación del DOM: `querySelector`, `querySelectorAll`, `createElement`, `appendChild`, `innerHTML`, `classList`, `setAttribute`, `textContent`, `hidden`
- Eventos: `click`, `input`, `change`, `scroll`, y delegación de eventos con `closest()`
- `Set` para registrar módulos abiertos por sesión
- `setInterval` y `setTimeout` para el reloj y los contadores animados
- `Intl.DateTimeFormat`, objeto `Date` y `toLocaleTimeString` para fechas y zonas horarias
- Objeto `URL`, expresiones regulares y `JSON.stringify` para el verificador de enlaces y la API simulada
- Cálculos con `Math`, `parseInt` y `parseFloat` (contraste WCAG, fortaleza de contraseña, coordenadas)
- Función de escape de HTML para evitar inyección de código
- `location.hash` y `scrollIntoView` para la navegación entre sesiones

## Funcionalidades

- Dos sesiones intercambiables mediante pestañas y tarjetas de portada
- Diez módulos desplegables con botón (acordeón accesible), barra de progreso y opción de expandir o contraer todos
- Para cada tema: qué es, por qué es importante y perspectiva a futuro, con ejemplos y código
- Diez laboratorios interactivos: comparador de CMS, lista de instalación con reloj por zona horaria, editor en vivo con verificador de enlaces, simulador de personalización, mantenimiento con cuestionario, explorador de archivos de plantilla con generador de layout, simulador responsivo con verificador de contraste, categorías de plugins con presupuesto de velocidad, matriz de roles con medidor de contraseñas y API simulada con automatización y generador de enlaces de mapa
- Menú móvil, botón para volver arriba y contadores animados
- Botón "Visita mis cursos completos" que enlaza al canal de YouTube
- Diseño responsive para móvil, tableta y escritorio

## Autor

Andres Felipe Osorio Quintero, Ingeniero de Software.
