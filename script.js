'use strict';
/* ====== DATOS DEL CURSO ====== */
const MODULES = [
{ id:1, title:'Introducción a los CMS', sub:'Qué es un CMS, los grandes del mercado, sus ventajas y el entorno necesario',
  intro:'Este módulo construye la base conceptual. Antes de instalar nada, necesitas entender qué problema resuelve un CMS, cómo se compara cada plataforma y qué infraestructura mínima requiere para funcionar.',
  goals:['Definir un CMS','Comparar WordPress, Joomla y Drupal','Justificar el uso de un CMS','Identificar el entorno técnico'],
  topics:[
  { t:'¿Qué es un Sistema de Gestión de Contenido (CMS)?',
    q:'Un CMS es una aplicación web que separa el contenido (textos, imágenes, videos) del diseño y del código. Permite crear, editar, organizar y publicar información desde un panel de administración, sin escribir HTML para cada página. Por debajo funciona con un lenguaje de servidor (como PHP) y una base de datos donde se guarda todo.',
    w:'Hoy más del 40 % de los sitios web del mundo funcionan sobre un CMS. Entender esta arquitectura te permite construir sitios más rápido, delegar la edición a personas sin conocimientos técnicos y mantener un proyecto vivo durante años.',
    f:'A partir de 2027 los CMS integran asistentes de inteligencia artificial para redactar, traducir, generar texto alternativo de imágenes y sugerir mejoras de SEO. También avanza el modelo headless, donde el CMS entrega contenido por API a sitios, aplicaciones móviles y pantallas inteligentes al mismo tiempo.',
    e:'Ejemplo: cuando publicas una entrada en WordPress, el sistema guarda el título y el texto en la tabla wp_posts de MySQL y luego los inserta automáticamente en una plantilla para mostrarlos al visitante.' },
  { t:'Principales CMS del mercado: WordPress, Joomla y Drupal',
    q:'WordPress es el más usado del mundo, ideal para blogs, sitios corporativos y tiendas. Joomla ofrece un equilibrio entre facilidad y estructura, con buen soporte multilenguaje y gestión de niveles de acceso. Drupal es el más robusto y flexible, pensado para portales grandes, gobierno, universidades y proyectos con requisitos de seguridad altos.',
    w:'Elegir la plataforma correcta ahorra meses de trabajo. Un error común es usar una herramienta demasiado compleja para un proyecto sencillo, o una demasiado limitada para uno que crecerá.',
    f:'Las tres plataformas evolucionan hacia editores por bloques, rendimiento nativo, accesibilidad por defecto y arquitecturas híbridas que combinan páginas tradicionales con interfaces desacopladas. Aprender WordPress hoy abre la puerta a entender fácilmente los otros dos.',
    e:'Usa el comparador interactivo al final de este módulo para ver las fortalezas de cada uno.' },
  { t:'Ventajas del uso de CMS en el desarrollo web',
    q:'Un CMS reduce el tiempo de desarrollo gracias a temas y plugins listos, permite que varias personas trabajen con distintos permisos, ofrece actualizaciones de seguridad constantes y cuenta con comunidades enormes que resuelven dudas. Además, el contenido queda reutilizable y ordenado.',
    w:'Para un cliente o una organización, significa menor costo de mantenimiento y autonomía: puede actualizar su sitio sin depender siempre de un programador. Para ti como profesional, significa entregar proyectos funcionales en días y no en semanas.',
    f:'La automatización será clave: flujos de publicación programados, optimización de imágenes automática, pruebas de rendimiento continuas y contenido adaptado al usuario. Los profesionales que dominen el CMS y sepan integrar estas automatizaciones tendrán una ventaja clara.',
    e:'Ejemplo: un colegio puede dar a cada docente un usuario con rol Autor para publicar sus propias noticias, mientras solo el administrador cambia el diseño.' },
  { t:'Entorno mínimo necesario: servidor, base de datos y navegador',
    q:'Para ejecutar WordPress se necesita un servidor web (Apache o Nginx), PHP en una versión vigente, una base de datos (MySQL o MariaDB) y un navegador moderno para administrar el sitio. En local, paquetes como XAMPP reúnen todo en una sola instalación.',
    w:'Si comprendes cada pieza sabrás diagnosticar errores: un sitio en blanco suele ser un problema de PHP, un error de conexión apunta a la base de datos y una página que no actualiza puede ser caché del navegador.',
    f:'El futuro apunta a alojamientos en la nube con contenedores, HTTPS obligatorio, PHP actualizado, copias de seguridad automáticas y despliegues desde repositorios Git. Aun así, el trío servidor, PHP y base de datos seguirá siendo la base.',
    e:'Versión recomendada: usa siempre la última versión estable de PHP compatible con tu CMS y verifica los requisitos en el sitio oficial antes de instalar.' }
  ]},
{ id:2, title:'Instalación y configuración básica', sub:'WordPress en local, ajustes iniciales y estructura del CMS',
  intro:'Aquí pasas de la teoría a la práctica. Instalarás un entorno local seguro para experimentar sin riesgo, configurarás los ajustes esenciales y reconocerás cada zona del panel.',
  goals:['Instalar XAMPP y WordPress','Configurar idioma y zona horaria','Gestionar usuarios y roles','Reconocer la estructura del CMS'],
  topics:[
  { t:'Instalación de WordPress en local con XAMPP o similar',
    q:'Un entorno local es un servidor que corre en tu propio computador. Con XAMPP se instalan Apache, MariaDB y PHP; luego se crea una base de datos desde phpMyAdmin, se copia WordPress a la carpeta htdocs y se completa el asistente en el navegador. Alternativas modernas: Local, Laragon, MAMP o contenedores Docker.',
    w:'Trabajar en local te permite aprender, probar plugins y romper cosas sin afectar un sitio real ni pagar hosting. Es el laboratorio de todo profesional.',
    f:'Los flujos actuales usan entornos reproducibles con Docker y WordPress Playground, que ejecuta WordPress directamente en el navegador. Dominar la instalación manual te da la comprensión para aprovechar estas herramientas.',
    e:'Pasos: 1) iniciar Apache y MySQL en XAMPP, 2) crear la base de datos, 3) abrir http://localhost/tu-carpeta, 4) completar el asistente. Practica con la lista de verificación del laboratorio.' },
  { t:'Configuración inicial: idioma, zona horaria y usuarios',
    q:'En Ajustes generales defines el idioma del sitio, la zona horaria, el formato de fecha y el título. En Usuarios creas cuentas con roles: Administrador, Editor, Autor, Colaborador y Suscriptor, cada uno con permisos distintos.',
    w:'Una zona horaria correcta evita que las publicaciones programadas salgan a deshoras. Los roles aplican el principio de mínimo privilegio, una de las bases de la seguridad.',
    f:'Los sitios futuros serán multilingües y multirregión por defecto, con autenticación de dos factores y claves de acceso sin contraseña (passkeys) como estándar para usuarios.',
    e:'Prueba el reloj interactivo del laboratorio para ver cómo cambia la hora según la zona horaria elegida.' },
  { t:'Estructura básica del CMS: entradas, páginas, menús y medios',
    q:'Las entradas son contenido cronológico (noticias, artículos) y usan categorías y etiquetas. Las páginas son contenido estático (Inicio, Contacto). Los menús organizan la navegación y la biblioteca de medios almacena imágenes, audio, video y documentos.',
    w:'Saber qué tipo de contenido usar en cada caso mantiene el sitio ordenado y mejora el posicionamiento en buscadores y la experiencia de quien navega.',
    f:'Los tipos de contenido personalizados, los campos estructurados y los patrones de bloques permiten modelar cualquier información: cursos, eventos, productos, recetas. Es la base de sitios que escalan.',
    e:'Regla práctica: si el contenido tiene fecha y se archiva, es una entrada; si es permanente, es una página.' }
  ]},
{ id:3, title:'Gestión de contenidos', sub:'Entradas, páginas, taxonomías, multimedia y enlaces',
  intro:'El corazón del trabajo diario con un CMS. Aprenderás a escribir contenido bien estructurado, organizarlo con lógica y enlazarlo correctamente para personas y buscadores.',
  goals:['Crear y editar contenido','Usar categorías y etiquetas','Cargar multimedia optimizada','Enlazar correctamente'],
  topics:[
  { t:'Creación y edición de entradas y páginas',
    q:'El editor de bloques (Gutenberg) arma el contenido con bloques: párrafo, encabezado, imagen, lista, tabla, botón, columnas. Cada bloque genera etiquetas HTML como h2, p, ul o img. Puedes guardar borradores, programar, usar revisiones y publicar.',
    w:'Detrás de cada bloque hay HTML semántico. Usar bien los encabezados (un solo h1, luego h2 y h3) ayuda a la accesibilidad, a los lectores de pantalla y al SEO.',
    f:'Los editores incorporan IA para sugerir estructura, resumir y corregir, y colaboración en tiempo real similar a un documento compartido. El criterio humano seguirá siendo lo que da calidad y confianza al contenido.',
    e:'Usa el editor en vivo del laboratorio para ver cómo un título y un texto se transforman en una vista previa.' },
  { t:'Gestión de categorías y etiquetas',
    q:'Las categorías son los grandes temas del sitio y tienen jerarquía (categoría y subcategoría). Las etiquetas son palabras clave específicas, sin jerarquía, que conectan contenidos relacionados. Una entrada suele tener una o dos categorías y varias etiquetas.',
    w:'Una taxonomía clara hace que el sitio se entienda y se pueda explorar. Demasiadas categorías o etiquetas repetidas generan desorden y contenido duplicado ante los buscadores.',
    f:'Los buscadores semánticos y los asistentes de IA entienden relaciones entre temas. Una buena organización de contenido te permite aparecer como fuente confiable y alimenta recomendaciones automáticas.',
    e:'Ejemplo: categoría Tutoriales; etiquetas wordpress, instalación, xampp.' },
  { t:'Carga de imágenes, videos y documentos',
    q:'La biblioteca de medios acepta archivos de imagen, video, audio y documentos como PDF. Para cada imagen debes completar el texto alternativo, el título y la leyenda. Se recomiendan formatos modernos como WebP o AVIF y reducir el peso antes de subir.',
    w:'Las imágenes pesadas hacen lento el sitio y el texto alternativo hace el contenido accesible para personas con discapacidad visual, además de ayudar al SEO.',
    f:'La compresión automática, la carga diferida, los videos incrustados desde plataformas y la generación asistida de texto alternativo se volverán estándar. La velocidad de carga seguirá siendo factor de posicionamiento.',
    e:'Ejemplo de etiqueta correcta: ',
    code:'<img src="curso.webp" alt="Panel de WordPress con el menú de entradas" width="800" height="450" loading="lazy">' },
  { t:'Uso correcto de enlaces internos y externos',
    q:'Un enlace interno conecta páginas de tu propio sitio; uno externo apunta a otro dominio. En HTML se usa la etiqueta a con el atributo href. Los externos suelen abrirse en pestaña nueva con target y rel noopener por seguridad.',
    w:'Los enlaces internos distribuyen la autoridad entre tus páginas y guían al lector. Los externos aportan fuentes confiables. Un texto de enlace descriptivo es mejor que decir solo haz clic aquí.',
    f:'Con buscadores impulsados por IA, la coherencia de enlaces y la claridad de fuentes serán señales de calidad. Revisar enlaces rotos de forma automática será parte del mantenimiento.',
    e:'Prueba el verificador de enlaces del laboratorio.',
    code:'<a href="https://www.youtube.com/@TecnicosUdeCaldas" target="_blank" rel="noopener noreferrer">Canal de cursos</a>' }
  ]},
{ id:4, title:'Personalización inicial', sub:'Temas, colores, logos, menús, widgets y navegación',
  intro:'Es el momento de darle identidad al sitio. Aprenderás a elegir un tema, ajustar su apariencia y diseñar una navegación clara que cualquier visitante entienda en segundos.',
  goals:['Instalar y activar temas','Cambiar colores y logo','Configurar widgets y portada','Diseñar la navegación'],
  topics:[
  { t:'Instalación y activación de temas',
    q:'Un tema define el aspecto visual del sitio: tipografías, colores, diseño y plantillas. Desde Apariencia, Temas, puedes buscar en el repositorio oficial, instalar, previsualizar y activar. Los temas de bloques (block themes) permiten editar todo el sitio con el Editor del sitio.',
    w:'Un buen tema es ligero, responsive, accesible y se mantiene actualizado. Elegir uno pesado o abandonado compromete el rendimiento y la seguridad.',
    f:'Los temas se orientan a bloques, estilos globales editables y variantes de diseño. Se priorizan el rendimiento medido en Core Web Vitals, el modo oscuro y la accesibilidad por defecto.',
    e:'Consejo: crea un tema hijo si vas a modificar código, para no perder cambios al actualizar.' },
  { t:'Cambios de apariencia: colores, logos y menús',
    q:'En el personalizador o el Editor del sitio puedes cambiar la paleta de colores, la tipografía, el logotipo, el icono del sitio (favicon) y la cabecera. Mantener pocos colores y buena relación de contraste da un aspecto profesional.',
    w:'La identidad visual genera confianza. Un contraste insuficiente excluye a usuarios y reduce la lectura, por eso se recomiendan las pautas WCAG como mínimo.',
    f:'Las variables de diseño (design tokens) y los estilos globales permitirán cambiar toda la marca desde un solo lugar, e incluso adaptar la apariencia al modo claro u oscuro del dispositivo.',
    e:'Cambia los colores en el simulador del laboratorio y observa el resultado en tiempo real.' },
  { t:'Widgets y estructura de la página de inicio',
    q:'Los widgets son bloques que se colocan en zonas como la barra lateral o el pie de página: búsqueda, entradas recientes, categorías, redes sociales. La portada puede ser una página estática elegida en Ajustes de lectura, con secciones como héroe, beneficios, contenidos destacados y llamada a la acción.',
    w:'La página de inicio es la primera impresión. Una estructura clara responde en segundos tres preguntas: qué es el sitio, qué puedo hacer aquí y cuál es el siguiente paso.',
    f:'Las portadas se vuelven modulares y personalizadas según el visitante, con patrones de bloques reutilizables y pruebas A/B para medir qué diseño convierte mejor.',
    e:'Estructura clásica: cabecera, héroe, tres beneficios, contenido destacado, testimonios, contacto y pie de página.' },
  { t:'Creación de una estructura básica de navegación',
    q:'Desde Apariencia, Menús, o el bloque de navegación, organizas páginas, categorías y enlaces en un menú principal con submenús. Conviene limitar el menú a 5 a 7 elementos y ordenarlos por importancia.',
    w:'Una navegación lógica reduce el abandono y ayuda a los buscadores a entender la jerarquía del sitio. Si el usuario no encuentra algo en tres clics, el diseño falla.',
    f:'La navegación evolucionará con búsqueda inteligente, menús adaptativos para móviles, accesibilidad por teclado y migas de pan que refuerzan la arquitectura de la información.',
    e:'Agrega o quita elementos del menú en el simulador de personalización.' }
  ]},
{ id:5, title:'Plugins esenciales y buenas prácticas', sub:'Formularios, SEO, seguridad, mantenimiento y siguientes pasos',
  intro:'Los plugins amplían las capacidades del CMS. Este módulo enseña a elegirlos con criterio, mantener el sitio sano y prepararte para proyectos más avanzados.',
  goals:['Instalar plugins básicos','Mantener y actualizar','Aplicar buenas prácticas','Planear siguientes funciones'],
  topics:[
  { t:'Instalación de plugins básicos: formulario, SEO y seguridad',
    q:'Un plugin es un paquete de código que agrega funciones. Los básicos son: formularios de contacto (Contact Form 7, WPForms, Fluent Forms), SEO (Yoast SEO, Rank Math, SEOPress) y seguridad (Wordfence, Solid Security). También son útiles los de copias de seguridad y caché.',
    w:'Cada plugin añade código, por lo que instalar muchos o de baja calidad vuelve el sitio lento e inseguro. La regla es instalar solo lo necesario, de desarrolladores confiables y con actualizaciones recientes.',
    f:'Veremos más funciones integradas al núcleo, plugins con integración de IA y una mayor exigencia de cumplimiento de privacidad. Revisar la compatibilidad y las reseñas será parte del trabajo profesional.',
    e:'Criterios al elegir: última actualización, instalaciones activas, valoración, compatibilidad con tu versión y soporte.' },
  { t:'Actualización y mantenimiento del sitio',
    q:'Mantener un sitio implica actualizar el núcleo, los temas y los plugins, hacer copias de seguridad, revisar enlaces rotos, borrar lo que no se usa y monitorear el rendimiento. Antes de actualizar, siempre haz una copia.',
    w:'La mayoría de los sitios vulnerados lo fueron por software desactualizado. Un mantenimiento regular es más barato que recuperar un sitio atacado.',
    f:'Las actualizaciones automáticas, los entornos de pruebas (staging), la monitorización continua y las restauraciones con un clic serán lo habitual en cualquier alojamiento profesional.',
    e:'Calendario sugerido: semanal revisar actualizaciones, mensual probar copias, trimestral auditar plugins.' },
  { t:'Buenas prácticas en la edición de contenido',
    q:'Escribe títulos claros, usa encabezados en orden, párrafos cortos, imágenes optimizadas con texto alternativo, enlaces descriptivos y una URL limpia. Revisa la ortografía y previsualiza en móvil antes de publicar.',
    w:'El contenido bien editado se lee mejor, carga más rápido y posiciona mejor. Además, transmite profesionalismo y confianza a quien visita tu sitio.',
    f:'Con tanto contenido generado por IA, la experiencia real, las fuentes verificables y la voz propia serán lo que diferencie un sitio. Se premiará el contenido útil, original y escrito para personas.',
    e:'Lista rápida: un solo h1, meta descripción, alt en imágenes, enlaces internos, llamada a la acción.' },
  { t:'Preparación para funcionalidades más complejas',
    q:'Cuando domines lo básico, el siguiente nivel incluye gestión avanzada de usuarios y membresías, comercio electrónico con WooCommerce, cursos en línea (LMS), sitios multilingües, integraciones por API y WordPress headless.',
    w:'Estas funciones exigen una base sólida: buena estructura, seguridad, copias y rendimiento. Quien entiende los fundamentos puede escalar un proyecto sin reconstruirlo.',
    f:'El comercio conversacional, los pagos instantáneos, la personalización con IA y las experiencias omnicanal marcarán el desarrollo web desde 2027. Este curso es tu punto de partida.',
    e:'Ruta sugerida: WordPress básico, WooCommerce, membresías, rendimiento y seguridad avanzada, headless.' }
  ]}
];

/* ====== UTILIDADES ====== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

/* ====== LABORATORIOS ====== */
const LABS = {
1: () => `<div class="lab" data-lab="cms"><h4>Laboratorio: comparador de CMS</h4><p>Selecciona una plataforma para ver sus puntos fuertes.</p>
  <div class="tabs"><button class="tab active" data-cms="wp">WordPress</button><button class="tab" data-cms="jm">Joomla</button><button class="tab" data-cms="dr">Drupal</button></div>
  <div class="cms-out"></div></div>`,
2: () => `<div class="lab" data-lab="install"><h4>Laboratorio: instalación y zona horaria</h4><p>Marca cada paso a medida que lo completes y prueba la zona horaria.</p>
  <div class="grid2"><div><div class="steps"></div>
  <div class="meter"><span><b>Avance de instalación</b><b class="pct">0%</b></span><div class="bar"><div class="bar-fill"></div></div></div></div>
  <div><label for="tz">Zona horaria del sitio</label><select id="tz"><option value="America/Bogota">Bogotá (UTC-5)</option><option value="America/Mexico_City">Ciudad de México</option><option value="Europe/Madrid">Madrid</option><option value="America/Argentina/Buenos_Aires">Buenos Aires</option><option value="Asia/Tokyo">Tokio</option><option value="UTC">UTC</option></select>
  <p class="clock" aria-live="polite">--:--:--</p><p class="tz-date"></p></div></div></div>`,
3: () => `<div class="lab" data-lab="editor"><h4>Laboratorio: editor en vivo y verificador de enlaces</h4><p>Escribe y mira la vista previa al instante.</p>
  <div class="grid2"><div><label for="ed-t">Título</label><input type="text" id="ed-t" value="Mi primera entrada en WordPress">
  <label for="ed-c">Categoría</label><select id="ed-c"><option>Tutoriales</option><option>Noticias</option><option>Recursos</option></select>
  <label for="ed-g">Etiquetas (separadas por coma)</label><input type="text" id="ed-g" value="wordpress, cms, curso">
  <label for="ed-b">Contenido</label><textarea id="ed-b" rows="4">Hoy aprendí que un CMS separa el contenido del diseño.</textarea></div>
  <div><label>Vista previa</label><div class="preview ed-prev"></div></div></div>
  <hr style="margin:1.2rem 0;border:0;border-top:1px solid var(--line)">
  <label for="lk">Verificador de enlaces: escribe una URL o ruta</label><input type="text" id="lk" value="https://www.youtube.com/@TecnicosUdeCaldas"><p class="feedback lk-out"></p></div>`,
4: () => `<div class="lab" data-lab="theme"><h4>Laboratorio: simulador de personalización</h4><p>Cambia colores, nombre y menú de un sitio de ejemplo.</p>
  <div class="grid2"><div><label for="th-n">Nombre del sitio</label><input type="text" id="th-n" value="Mi Sitio Web">
  <label for="th-c1">Color principal</label><input type="color" id="th-c1" value="#12a56b">
  <label for="th-c2">Color secundario</label><input type="color" id="th-c2" value="#1565c0">
  <label for="th-m">Agregar elemento al menú</label><input type="text" id="th-m" placeholder="Ejemplo: Blog"><button class="btn btn-small" id="th-add" style="margin-top:.5rem">Agregar</button> <button class="btn btn-small" id="th-del" style="margin-top:.5rem">Quitar último</button>
  <p class="feedback th-fb"></p></div>
  <div class="site-mock"><div class="mock-bar th-bar"><strong class="th-name"></strong><nav class="th-nav"></nav></div><div class="mock-hero th-hero"><h3>Bienvenido</h3><p>Así se ve tu portada</p></div>
  <div class="mock-body"><div>Contenido principal del sitio con entradas recientes.</div><div class="mock-widget">Widget: buscar</div></div></div></div></div>`,
5: () => `<div class="lab" data-lab="maint"><h4>Laboratorio: mantenimiento y autoevaluación</h4><p>Completa la lista de mantenimiento y responde las preguntas.</p>
  <div class="grid2"><div><div class="mt-list"></div><div class="meter"><span><b>Sitio saludable</b><b class="pct">0%</b></span><div class="bar"><div class="bar-fill"></div></div></div></div>
  <div class="quiz"></div></div></div>`
};

const CMS = {
 wp:{n:'WordPress',d:'El más popular. Ideal para blogs, sitios corporativos, portafolios y tiendas con WooCommerce. Enorme cantidad de temas, plugins y tutoriales.',m:{'Facilidad de uso':95,'Flexibilidad':85,'Seguridad base':75,'Comunidad':100}},
 jm:{n:'Joomla',d:'Equilibrio entre facilidad y estructura. Destaca por su soporte multilingüe nativo, gestión de niveles de acceso y tipos de contenido organizados.',m:{'Facilidad de uso':70,'Flexibilidad':80,'Seguridad base':80,'Comunidad':65}},
 drp:{}
};
CMS.dr={n:'Drupal',d:'El más potente y configurable. Pensado para portales complejos, universidades, gobierno y sitios con mucho contenido y permisos finos.',m:{'Facilidad de uso':45,'Flexibilidad':100,'Seguridad base':95,'Comunidad':60}};

const INSTALL = ['Descargar e instalar XAMPP','Iniciar Apache y MySQL desde el panel','Crear la base de datos en phpMyAdmin','Descargar WordPress y copiarlo en htdocs','Ejecutar el asistente en localhost','Configurar idioma, zona horaria y usuario administrador'];
const MAINT = ['Hacer copia de seguridad completa','Actualizar el núcleo de WordPress','Actualizar temas y plugins','Eliminar plugins y temas sin uso','Revisar enlaces rotos','Verificar velocidad y seguridad'];
const QUIZ = [
 {q:'¿Qué guarda la base de datos de un CMS?',o:['Solo las imágenes','El contenido, usuarios y ajustes','Únicamente el tema'],a:1},
 {q:'¿Qué conviene hacer antes de actualizar un plugin?',o:['Una copia de seguridad','Borrar el tema','Desactivar el HTTPS'],a:0},
 {q:'¿Qué atributo mejora la accesibilidad de una imagen?',o:['id','alt','class'],a:1}
];

function initLab(mod, root){
  const id = mod;
  if(id===1){
    const out=$('.cms-out',root);
    const show=k=>{const c=CMS[k];out.innerHTML=`<h5 style="color:var(--blue-d)">${c.n}</h5><p>${c.d}</p>`+Object.entries(c.m).map(([n,v])=>`<div class="meter"><span>${n}<b>${v}%</b></span><div class="bar"><div class="bar-fill" style="width:${v}%"></div></div></div>`).join('');};
    $$('.tab',root).forEach(b=>b.onclick=()=>{$$('.tab',root).forEach(x=>x.classList.remove('active'));b.classList.add('active');show(b.dataset.cms);});
    show('wp');
  }
  if(id===2){
    const box=$('.steps',root);
    box.innerHTML=INSTALL.map((s,i)=>`<label class="check"><input type="checkbox" data-i="${i}"><span>${esc(s)}</span></label>`).join('');
    const upd=()=>{const c=$$('input:checked',box);$$('input',box).forEach(i=>i.parentElement.classList.toggle('done',i.checked));const p=Math.round(c.length/INSTALL.length*100);$('.pct',root).textContent=p+'%';$('.bar-fill',root).style.width=p+'%';};
    box.addEventListener('change',upd);
    const sel=$('#tz',root),clk=$('.clock',root),dt=$('.tz-date',root);
    const tick=()=>{const now=new Date(),z=sel.value;clk.textContent=new Intl.DateTimeFormat('es',{timeZone:z,hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false}).format(now);dt.textContent=new Intl.DateTimeFormat('es',{timeZone:z,dateStyle:'full'}).format(now);};
    tick();setInterval(tick,1000);
  }
  if(id===3){
    const t=$('#ed-t',root),c=$('#ed-c',root),g=$('#ed-g',root),b=$('#ed-b',root),p=$('.ed-prev',root);
    const r=()=>{p.innerHTML=`<span class="cat">${esc(c.value)}</span><h3>${esc(t.value)||'Sin título'}</h3><p>${esc(b.value).replace(/\n/g,'<br>')}</p>`+g.value.split(',').map(x=>x.trim()).filter(Boolean).map(x=>`<span class="tag">#${esc(x)}</span>`).join('');};
    [t,c,g,b].forEach(e=>e.addEventListener('input',r));r();
    const l=$('#lk',root),o=$('.lk-out',root);
    const chk=()=>{const v=l.value.trim();if(!v){o.textContent='';return;}
      if(/^(https?:)?\/\//i.test(v)){let h='';try{h=new URL(v.startsWith('//')?'https:'+v:v).hostname}catch(e){}
        const same=h===location.hostname&&h!=='';
        o.className='feedback lk-out '+(same?'ok':'bad');
        o.textContent=same?'Enlace interno (mismo dominio). Se abre en la misma pestaña.':'Enlace externo. Usa target="_blank" y rel="noopener noreferrer".';
        if(!v.startsWith('https')&&!v.startsWith('//')){o.className='feedback lk-out bad';o.textContent+=' Advertencia: usa HTTPS.';}
      }else if(v.startsWith('/')||v.startsWith('#')||v.startsWith('./')||/^[\w-]+(\/|\.html)?/.test(v)){o.className='feedback lk-out ok';o.textContent='Enlace interno (ruta relativa). Correcto para navegar dentro del sitio.';}
    };
    l.addEventListener('input',chk);chk();
  }
  if(id===4){
    const n=$('#th-n',root),c1=$('#th-c1',root),c2=$('#th-c2',root),inp=$('#th-m',root);
    const items=['Inicio','Servicios','Contacto'];
    const r=()=>{$('.th-name',root).textContent=n.value||'Sitio';$('.th-bar',root).style.background=c1.value;$('.th-hero',root).style.background=`linear-gradient(135deg,${c1.value},${c2.value})`;
      $('.th-nav',root).innerHTML=items.map(i=>`<span>${esc(i)}</span>`).join('');
      $('.th-fb',root).textContent=items.length>7?'Demasiados elementos: se recomiendan 7 o menos.':'Elementos en el menú: '+items.length;};
    [n,c1,c2].forEach(e=>e.addEventListener('input',r));
    $('#th-add',root).onclick=()=>{if(inp.value.trim()){items.push(inp.value.trim());inp.value='';r();}};
    $('#th-del',root).onclick=()=>{items.pop();r();};
    r();
  }
  if(id===5){
    const l=$('.mt-list',root);
    l.innerHTML=MAINT.map(s=>`<label class="check"><input type="checkbox"><span>${esc(s)}</span></label>`).join('');
    l.addEventListener('change',()=>{const c=$$('input:checked',l).length;$$('input',l).forEach(i=>i.parentElement.classList.toggle('done',i.checked));const p=Math.round(c/MAINT.length*100);$('.pct',root).textContent=p+'%';$('.bar-fill',root).style.width=p+'%';});
    const qz=$('.quiz',root);let score=0,answered=0;
    qz.innerHTML=QUIZ.map((q,i)=>`<div data-q="${i}"><b>${i+1}. ${esc(q.q)}</b>${q.o.map((o,j)=>`<button class="quiz-opt" data-j="${j}">${esc(o)}</button>`).join('')}</div>`).join('')+'<p class="feedback qz-res"></p>';
    qz.addEventListener('click',e=>{const b=e.target.closest('.quiz-opt');if(!b)return;const d=b.parentElement;if(d.dataset.done)return;d.dataset.done=1;
      const q=QUIZ[+d.dataset.q],j=+b.dataset.j;answered++;
      $$('.quiz-opt',d).forEach((x,k)=>{x.disabled=true;if(k===q.a)x.classList.add('right');});
      if(j===q.a)score++;else b.classList.add('wrong');
      if(answered===QUIZ.length)$('.qz-res',qz).textContent=`Resultado: ${score} de ${QUIZ.length} respuestas correctas.`;});
  }
}

/* ====== CURSO II: CONTENIDO ====== */
const MODULES2 = [
{ id:1, title:'Introducción y personalización de plantillas', sub:'HTML y CSS dentro del CMS, archivos de plantilla y layouts propios',
  intro:'Aquí dejas de usar el CMS solo desde el panel y empiezas a controlarlo desde el código. Verás cómo HTML y CSS se integran con las plantillas, cómo se organizan los archivos de un tema y cómo construir diseños propios.',
  goals:['HTML y CSS en el CMS','Jerarquía de plantillas','Layouts con Grid y Flexbox','Plantillas reutilizables'],
  topics:[
  { t:'Aplicación de lenguajes de marcado (HTML y CSS) en un CMS',
    q:'Un CMS genera las páginas combinando datos de la base de datos con plantillas escritas en HTML, CSS y un lenguaje de servidor como PHP. El HTML aporta la estructura semántica; el CSS, la presentación. El CMS inserta el contenido dinámico en los lugares que la plantilla indica.',
    w:'Quien domina HTML y CSS puede corregir cualquier detalle visual, optimizar el rendimiento y evitar depender de plugins para cambios sencillos. Es la diferencia entre usar un CMS y dominarlo.',
    f:'El desarrollo se orienta a HTML semántico, CSS moderno (variables, contenedores, capas con @layer, selector :has) y archivos theme.json que describen el diseño de forma declarativa. Escribir menos código y más estándares será la norma.',
    e:'Ejemplo de variable CSS que cambia la marca completa del sitio:',
    code:':root{ --color-primario:#12a56b; --color-secundario:#1565c0; }\n.boton{ background:var(--color-primario); }' },
  { t:'Estructura y organización de archivos de plantillas',
    q:'Un tema clásico de WordPress contiene style.css, index.php, header.php, footer.php, functions.php y plantillas específicas como single.php, page.php y archive.php. WordPress aplica una jerarquía: busca primero la plantilla más específica y, si no existe, usa la siguiente hasta llegar a index.php.',
    w:'Conocer la jerarquía permite saber qué archivo modificar para cambiar una parte concreta del sitio y mantener el proyecto ordenado y mantenible por un equipo.',
    f:'Los temas de bloques reemplazan muchos archivos PHP por plantillas HTML con bloques y un theme.json. Entender ambos mundos, el clásico y el de bloques, te hará versátil durante los próximos años.',
    e:'Explora cada archivo en el laboratorio de este módulo.' },
  { t:'Diseño y construcción de layouts personalizados',
    q:'Un layout define cómo se distribuyen cabecera, contenido, barra lateral y pie. Se construye con CSS Grid para estructuras bidimensionales y Flexbox para alineaciones en una dimensión. Las plantillas de página personalizadas permiten tener diseños distintos para portada, blog o páginas de aterrizaje.',
    w:'Un layout bien pensado guía la mirada, mejora la lectura y se adapta a cualquier pantalla. Es la base de la experiencia del usuario y de la identidad del sitio.',
    f:'Veremos layouts intrínsecos que se adaptan solos (auto-fit, minmax, clamp), consultas de contenedor y patrones de bloques reutilizables que permiten a editores sin código armar páginas completas.',
    e:'Genera el código de un layout en el laboratorio.',
    code:'.layout{ display:grid; grid-template-columns:1fr 300px; gap:16px; }\n.layout > header, .layout > footer{ grid-column:1 / -1; }' }
  ]},
{ id:2, title:'Temas y apariencia del sitio', sub:'Temas hijo, usabilidad y diseño responsivo',
  intro:'Un tema es mucho más que colores: define la experiencia de uso. Este módulo se centra en crear y adaptar temas de forma segura, aplicar criterios de usabilidad y garantizar que el sitio funcione bien en cualquier dispositivo.',
  goals:['Tema hijo','Personalización segura','Usabilidad y contraste','Diseño mobile first'],
  topics:[
  { t:'Creación, adaptación y personalización de temas',
    q:'Para personalizar sin perder cambios al actualizar se crea un tema hijo, que hereda todo del tema padre y solo contiene tus modificaciones. Se compone como mínimo de un style.css con la declaración Template y un functions.php que carga los estilos.',
    w:'Modificar directamente un tema comercial es un error frecuente: la siguiente actualización borra el trabajo. El tema hijo protege tu inversión y facilita el mantenimiento.',
    f:'Los temas de bloques permiten personalizar mediante el Editor del sitio y variaciones de estilo guardadas, reduciendo la necesidad de temas hijo. Aun así, entender la herencia sigue siendo esencial.',
    e:'Cabecera mínima de un tema hijo:',
    code:'/*\nTheme Name: Mi Tema Hijo\nTemplate: twentytwentyfive\n*/' },
  { t:'Ajustes de estilo orientados a la usabilidad',
    q:'La usabilidad mide qué tan fácil, eficiente y agradable es usar un sitio. Incluye tipografías legibles (mínimo 16 px en cuerpo de texto), contraste suficiente entre texto y fondo, botones con tamaño táctil adecuado, estados de foco visibles y jerarquía visual clara.',
    w:'Un sitio usable retiene visitantes, convierte más y cumple normas de accesibilidad como WCAG, exigidas cada vez más en entidades públicas y empresas.',
    f:'La accesibilidad pasa de ser opcional a obligatoria en muchos países. Las preferencias del usuario (modo oscuro, movimiento reducido, tamaño de texto) se respetarán mediante consultas de medios como prefers-color-scheme.',
    e:'Comprueba el contraste de tus colores en el laboratorio.' },
  { t:'Buenas prácticas en diseño responsivo',
    q:'El diseño responsivo adapta el sitio a cualquier pantalla. Se basa en la etiqueta meta viewport, unidades relativas (%, rem, vw), imágenes fluidas, rejillas flexibles y media queries. La estrategia mobile first parte del diseño más pequeño y lo amplía.',
    w:'La mayoría del tráfico web viene de dispositivos móviles, y los buscadores indexan primero la versión móvil. Un sitio que no se adapta pierde visitas y posicionamiento.',
    f:'Los puntos de quiebre fijos darán paso a componentes que se adaptan a su contenedor, tipografía fluida con clamp() y pantallas plegables y de formatos nuevos. Se diseñará para un espectro continuo de tamaños.',
    e:'Mueve el control deslizante del laboratorio para ver cómo cambia la rejilla.',
    code:'@media (min-width:600px){ .rejilla{ grid-template-columns:repeat(2,1fr); } }' }
  ]},
{ id:3, title:'Integración de plugins y extensiones', sub:'Tipos, instalación, configuración y ampliación de funciones',
  intro:'Los plugins convierten un sitio sencillo en una plataforma. Aprenderás a clasificarlos, elegirlos con criterio, configurarlos y mantenerlos sin comprometer rendimiento ni seguridad.',
  goals:['Clasificar plugins','Instalar y configurar','Actualizar con seguridad','Medir impacto'],
  topics:[
  { t:'Identificación y clasificación de tipos de plugins y extensiones',
    q:'Los plugins se agrupan por función: SEO, seguridad, formularios, rendimiento y caché, comercio electrónico, copias de seguridad, membresías, multilingüe, integración con terceros y herramientas de diseño. En Joomla se llaman extensiones (componentes, módulos y plugins) y en Drupal, módulos.',
    w:'Clasificar permite decidir qué necesita realmente el proyecto y detectar duplicidades, como dos plugins de caché que se pelean entre sí.',
    f:'Muchos plugins incorporarán IA y conexiones a servicios en la nube, y varias funciones migrarán al núcleo. Elegir bien implica revisar privacidad, uso de datos y dependencia de servicios externos.',
    e:'Recorre las categorías en el laboratorio.' },
  { t:'Instalación, configuración y actualización de componentes',
    q:'Un plugin se instala desde el repositorio oficial, subiendo un archivo ZIP o por línea de comandos con WP-CLI. Tras activarlo se configura en sus ajustes. Antes de actualizar conviene hacer copia de seguridad, probar en un entorno de pruebas y leer el registro de cambios.',
    w:'Una actualización mal planeada puede romper el sitio, y un plugin sin actualizar es la puerta de entrada más común para ataques.',
    f:'Las actualizaciones automáticas con pruebas visuales y reversión inmediata se volverán habituales, junto con repositorios verificados y firmas para garantizar la autenticidad del código.',
    e:'Instalación por consola:',
    code:'wp plugin install contact-form-7 --activate\nwp plugin update --all' },
  { t:'Ampliación de funcionalidades del sitio web',
    q:'Con plugins puedes agregar tienda en línea, reservas, cursos, membresías, foros, boletines y paneles de análisis. También puedes crear tus propias funciones con un plugin sencillo o con fragmentos de código en functions.php.',
    w:'Cada función nueva debe responder a una necesidad real. Más plugins significa más código, más consultas a la base de datos y más superficie de ataque.',
    f:'La tendencia es usar menos plugins, mejor integrados y con código modular. Los profesionales que sepan evaluar el costo de cada extensión en velocidad y seguridad serán muy valorados.',
    e:'Calcula el impacto en velocidad en el laboratorio.' }
  ]},
{ id:4, title:'Gestión avanzada de usuarios y seguridad', sub:'Roles, permisos, privilegios y seguridad en sitios colaborativos',
  intro:'Cuando varias personas trabajan en un sitio, controlar quién puede hacer qué es tan importante como el diseño. Este módulo cubre roles, capacidades y esquemas de seguridad para proyectos colaborativos.',
  goals:['Roles y niveles de acceso','Permisos y privilegios','Autenticación segura','Políticas de seguridad'],
  topics:[
  { t:'Definición de roles y niveles de acceso',
    q:'Un rol es un conjunto de capacidades asignado a un usuario. WordPress incluye Administrador, Editor, Autor, Colaborador y Suscriptor; en instalaciones multisitio existe además el Super Administrador. Cada nivel limita lo que se puede ver y modificar.',
    w:'Asignar el rol correcto aplica el principio de mínimo privilegio: cada persona recibe solo el acceso que necesita. Así un error o una cuenta comprometida causan menos daño.',
    f:'Los modelos evolucionan hacia control de acceso basado en atributos, permisos temporales y registros de auditoría que indican quién cambió qué y cuándo.',
    e:'Consulta la matriz de permisos en el laboratorio.' },
  { t:'Administración de permisos y privilegios',
    q:'Las capacidades (capabilities) son permisos individuales, como edit_posts, publish_posts o install_plugins. Con plugins de gestión de roles o con código se pueden crear roles personalizados, añadir o retirar capacidades y restringir contenido por usuario.',
    w:'Los proyectos reales rara vez encajan en los cinco roles por defecto. Un medio de comunicación, por ejemplo, necesita redactores, revisores y fotógrafos con permisos distintos.',
    f:'Veremos flujos editoriales con aprobaciones por etapas, permisos por sección del sitio y revisión de accesos automatizada para detectar cuentas inactivas o con privilegios excesivos.',
    e:'Crear un rol personalizado con código:',
    code:"add_role('revisor','Revisor',['read'=>true,'edit_posts'=>true]);" },
  { t:'Implementación de esquemas de seguridad en sitios colaborativos',
    q:'Un esquema de seguridad combina varias capas: contraseñas fuertes, autenticación de dos factores, límite de intentos de acceso, HTTPS, copias de seguridad, actualizaciones, firewall de aplicación web, cambio del prefijo de tablas y desactivación de la edición de archivos desde el panel.',
    w:'La seguridad no es un producto, es un proceso. En sitios colaborativos, el eslabón más débil suele ser una contraseña reutilizada o un permiso excesivo.',
    f:'Las claves de acceso (passkeys), el inicio de sesión único (SSO), la monitorización con IA y los modelos de confianza cero serán parte del estándar. Los ataques automatizados también crecerán, por lo que la prevención será clave.',
    e:'Mide la fortaleza de una contraseña en el laboratorio.',
    code:"define('DISALLOW_FILE_EDIT', true);" }
  ]},
{ id:5, title:'Integración con servicios externos', sub:'APIs, mapas, redes sociales, automatizaciones y casos reales',
  intro:'Un sitio moderno rara vez vive aislado. Aprenderás cómo el CMS se comunica con otros servicios mediante APIs, cómo automatizar tareas repetitivas y cómo se aplican estas ideas en proyectos reales.',
  goals:['API REST','Mapas y redes sociales','Automatización','Casos prácticos'],
  topics:[
  { t:'Conexión del CMS con APIs y servicios de terceros',
    q:'Una API es una interfaz que permite que dos programas intercambien datos, normalmente en formato JSON. WordPress incluye una API REST propia y puede consumir otras: mapas (OpenStreetMap, Google Maps), redes sociales, pasarelas de pago, correo y analítica. Los servicios se conectan con claves de API, incrustaciones o plugins.',
    w:'Integrar servicios evita reinventar funciones y conecta tu sitio con el ecosistema digital. Eso sí, las claves de API son secretos que no deben exponerse en el código público.',
    f:'WordPress funcionará cada vez más como un sistema headless que entrega contenido a aplicaciones, quioscos y asistentes de voz. GraphQL y los webhooks serán habituales junto a REST.',
    e:'Ejemplo de consulta a la API REST de un sitio:',
    code:'GET https://tusitio.com/wp-json/wp/v2/posts?per_page=3' },
  { t:'Automatización de procesos mediante integraciones',
    q:'Una automatización sigue el patrón disparador, condición y acción: cuando alguien envía un formulario, se guarda en una hoja de cálculo, se envía un correo y se notifica al equipo. Se construye con webhooks y plataformas como Zapier, Make o n8n, o con código propio.',
    w:'Automatizar ahorra horas de trabajo manual, reduce errores y permite que un equipo pequeño atienda más usuarios. Es una competencia cada vez más buscada.',
    f:'Las automatizaciones incorporarán agentes de IA que clasifican mensajes, redactan respuestas y toman decisiones sencillas. El reto será supervisarlas para mantener control, privacidad y trazabilidad.',
    e:'Arma tu propia automatización en el laboratorio.' },
  { t:'Análisis de casos prácticos en proyectos web reales',
    q:'Casos habituales: un restaurante con reservas en línea y mapa; una universidad con calendario de eventos y noticias sincronizadas con redes sociales; una tienda con pasarela de pagos y facturación; un medio digital con boletín automático. Cada uno combina varias integraciones.',
    w:'Analizar proyectos reales enseña a priorizar: qué integrar primero, cómo medir resultados y qué riesgos considerar, como la dependencia de proveedores o el cumplimiento de la protección de datos.',
    f:'Los proyectos del futuro serán ecosistemas conectados con personalización, pagos instantáneos y análisis predictivo. Tu valor estará en diseñar soluciones completas, no solo páginas.',
    e:'Método de análisis: objetivo, usuarios, integraciones necesarias, riesgos y métricas de éxito.' }
  ]}
];

/* ====== CURSO II: LABORATORIOS ====== */
const LABS2 = {
1: () => `<div class="lab"><h4>Laboratorio: archivos del tema y generador de layout</h4><p>Pulsa un archivo para ver su función y ajusta el layout.</p>
 <div class="grid2"><div><div class="tree"></div><p class="feedback tree-info">Selecciona un archivo.</p></div>
 <div><label for="b-col">Distribución</label><select id="b-col"><option value="1fr 300px">Contenido y barra lateral derecha</option><option value="300px 1fr">Barra lateral izquierda y contenido</option><option value="1fr">Una sola columna</option></select>
 <label for="b-gap">Espacio entre bloques: <b class="gap-v">16</b> px</label><input type="range" id="b-gap" min="0" max="40" value="16">
 <div class="lay-prev"><div class="l-h">header</div><div class="l-m">main</div><div class="l-a">aside</div><div class="l-f">footer</div></div>
 <span class="code lay-code"></span></div></div></div>`,
2: () => `<div class="lab"><h4>Laboratorio: simulador responsivo y contraste</h4><p>Cambia el ancho de pantalla y verifica la legibilidad de tus colores.</p>
 <label for="vw">Ancho de pantalla: <b class="vw-v">800</b> px - <b class="vw-d"></b></label><input type="range" id="vw" min="320" max="1400" value="800">
 <div class="vw-frame"><div class="vw-grid"></div></div>
 <div class="grid2" style="margin-top:1rem"><div><label for="ct-f">Color del texto</label><input type="color" id="ct-f" value="#12263a"><label for="ct-b">Color del fondo</label><input type="color" id="ct-b" value="#ffffff"></div>
 <div class="ct-sample">Texto de ejemplo para leer<p class="feedback ct-out"></p></div></div></div>`,
3: () => `<div class="lab"><h4>Laboratorio: categorías de plugins y presupuesto de velocidad</h4><p>Explora los tipos y observa cómo cada plugin afecta la carga.</p>
 <div class="tabs pl-tabs"></div><p class="pl-out"></p>
 <hr style="margin:1.2rem 0;border:0;border-top:1px solid var(--line)">
 <div class="pl-list"></div><div class="meter"><span><b>Tiempo de carga estimado</b><b class="pl-ms"></b></span><div class="bar"><div class="bar-fill"></div></div></div><p class="feedback pl-v"></p></div>`,
4: () => `<div class="lab"><h4>Laboratorio: matriz de roles y fortaleza de contraseña</h4><p>Elige un rol y consulta sus permisos.</p>
 <div class="tabs ro-tabs"></div><div class="ro-out"></div>
 <hr style="margin:1.2rem 0;border:0;border-top:1px solid var(--line)">
 <label for="pw">Escribe una contraseña de prueba (no uses una real)</label><input type="text" id="pw" autocomplete="off" value="Curso2027"><div class="meter"><span><b class="pw-t"></b><b class="pw-p"></b></span><div class="bar"><div class="bar-fill pw-b"></div></div></div><p class="pw-tip"></p></div>`,
5: () => `<div class="lab"><h4>Laboratorio: API simulada, automatización y mapa</h4><p>Practica con datos de ejemplo, todo ocurre en tu navegador.</p>
 <label for="ap">Endpoint de la API REST</label><select id="ap"><option value="posts">/wp-json/wp/v2/posts</option><option value="pages">/wp-json/wp/v2/pages</option><option value="users">/wp-json/wp/v2/users</option></select>
 <span class="code ap-json"></span><div class="ap-cards"></div>
 <hr style="margin:1.2rem 0;border:0;border-top:1px solid var(--line)">
 <div class="grid2"><div><label for="au-t">Cuando ocurra</label><select id="au-t"><option>Se envíe un formulario</option><option>Se publique una entrada</option><option>Se registre un usuario</option><option>Se complete una compra</option></select>
 <label for="au-a">Entonces</label><select id="au-a"><option>Enviar un correo</option><option>Guardar en una hoja de cálculo</option><option>Publicar en redes sociales</option><option>Avisar al equipo por mensajería</option></select>
 <button class="btn btn-small" id="au-run" style="margin-top:.6rem">Simular automatización</button></div><div class="au-log preview"></div></div>
 <hr style="margin:1.2rem 0;border:0;border-top:1px solid var(--line)">
 <div class="grid2"><div><label for="mp-a">Latitud</label><input type="text" id="mp-a" value="5.0703"><label for="mp-o">Longitud</label><input type="text" id="mp-o" value="-75.5138"></div>
 <div><span class="code mp-code"></span><p class="feedback"><a class="mp-link" target="_blank" rel="noopener noreferrer" style="text-decoration:underline">Abrir ubicación en el mapa</a></p></div></div></div>`
};
const TREE=[['style.css','Hoja de estilos principal. Su comentario inicial declara el nombre del tema.'],['index.php','Plantilla de respaldo: se usa si no existe una más específica.'],['header.php','Cabecera común: etiqueta head, logotipo y menú.'],['footer.php','Pie de página común y cierre del documento.'],['functions.php','Registra menús, estilos, scripts y características del tema.'],['single.php','Muestra una entrada individual.'],['page.php','Muestra páginas estáticas.'],['archive.php','Lista entradas por categoría, etiqueta o fecha.'],['404.php','Página para contenido no encontrado.'],['theme.json','En temas de bloques: colores, tipografía y espaciados globales.']];
const PTYPES={'SEO':['Optimizan títulos, descripciones, mapas del sitio y datos estructurados.','Yoast SEO, Rank Math, SEOPress'],'Seguridad':['Protegen contra ataques, limitan intentos de acceso y analizan malware.','Wordfence, Solid Security'],'Formularios':['Recogen datos de contacto, encuestas y pagos.','Contact Form 7, WPForms, Fluent Forms'],'Rendimiento':['Reducen el peso y el tiempo de carga con caché y compresión.','LiteSpeed Cache, WP Super Cache, Imagify'],'Comercio':['Convierten el sitio en tienda con carrito, pagos y envíos.','WooCommerce, Easy Digital Downloads'],'Copias':['Guardan y restauran el sitio completo.','UpdraftPlus, Duplicator']};
const PLOAD=[['Formularios',40],['SEO',60],['Seguridad',90],['Caché',-120],['Constructor visual pesado',220],['Deslizador de imágenes',180],['Botones de redes sociales',110],['Copias de seguridad',70]];
const CAPS=['Leer contenido','Escribir entradas propias','Publicar entradas','Editar entradas de otros','Subir archivos','Gestionar categorías','Instalar plugins','Gestionar usuarios'];
const ROLES={'Administrador':[1,1,1,1,1,1,1,1],'Editor':[1,1,1,1,1,1,0,0],'Autor':[1,1,1,0,1,0,0,0],'Colaborador':[1,1,0,0,0,0,0,0],'Suscriptor':[1,0,0,0,0,0,0,0]};
const API={posts:[{id:12,slug:'introduccion-cms',title:{rendered:'Introducción a los CMS'},status:'publish'},{id:15,slug:'instalar-wordpress',title:{rendered:'Instalar WordPress'},status:'publish'}],
 pages:[{id:2,slug:'inicio',title:{rendered:'Inicio'},status:'publish'},{id:5,slug:'contacto',title:{rendered:'Contacto'},status:'publish'}],
 users:[{id:1,name:'Administrador',slug:'admin'},{id:2,name:'Editora',slug:'editora'}]};

function initLab2(id,root){
  if(id===1){
    const t=$('.tree',root),info=$('.tree-info',root);
    t.innerHTML=TREE.map((f,i)=>`<button class="tab" data-i="${i}" style="margin:.15rem">${f[0]}</button>`).join('');
    t.addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;$$('.tab',t).forEach(x=>x.classList.remove('active'));b.classList.add('active');info.textContent=TREE[+b.dataset.i][1];});
    const col=$('#b-col',root),gap=$('#b-gap',root),pv=$('.lay-prev',root);
    const r=()=>{pv.style.gridTemplateColumns=col.value;pv.style.gap=gap.value+'px';$('.gap-v',root).textContent=gap.value;
      const one=col.value==='1fr',left=col.value.startsWith('300');
      $('.l-m',pv).style.order=left?2:1;$('.l-a',pv).style.order=left?1:2;
      $('.lay-code',root).textContent=`.layout{ display:grid;\n  grid-template-columns:${col.value};\n  gap:${gap.value}px; }`;};
    col.onchange=r;gap.oninput=r;r();
  }
  if(id===2){
    const vw=$('#vw',root),g=$('.vw-grid',root),fr=$('.vw-frame',root);
    const r=()=>{const w=+vw.value;const cols=w<600?1:w<960?2:3;$('.vw-v',root).textContent=w;
      $('.vw-d',root).textContent=w<600?'Móvil':w<960?'Tableta':'Escritorio';
      fr.style.width=Math.min(100,w/1400*100+8)+'%';g.style.gridTemplateColumns=`repeat(${cols},1fr)`;
      g.innerHTML=Array.from({length:6},(_,i)=>`<div class="vw-card">Tarjeta ${i+1}</div>`).join('');};
    vw.oninput=r;r();
    const f=$('#ct-f',root),b=$('#ct-b',root),s=$('.ct-sample',root),o=$('.ct-out',root);
    const lum=h=>{const c=[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255).map(v=>v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4));return .2126*c[0]+.7152*c[1]+.0722*c[2];};
    const cr=()=>{s.style.color=f.value;s.style.background=b.value;const a=lum(f.value),c=lum(b.value);const ratio=(Math.max(a,c)+.05)/(Math.min(a,c)+.05);
      o.textContent=`Contraste ${ratio.toFixed(2)}:1 - `+(ratio>=7?'Cumple AAA':ratio>=4.5?'Cumple AA':ratio>=3?'Solo válido para texto grande':'No cumple');o.style.color=ratio>=4.5?'#0b7a4f':'#c62828';};
    f.oninput=cr;b.oninput=cr;cr();
  }
  if(id===3){
    const tb=$('.pl-tabs',root),out=$('.pl-out',root);
    tb.innerHTML=Object.keys(PTYPES).map((k,i)=>`<button class="tab${i?'':' active'}" data-k="${k}">${k}</button>`).join('');
    const sh=k=>out.innerHTML=`${esc(PTYPES[k][0])}<br><b>Ejemplos:</b> ${esc(PTYPES[k][1])}`;
    tb.addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;$$('.tab',tb).forEach(x=>x.classList.remove('active'));b.classList.add('active');sh(b.dataset.k);});sh('SEO');
    const l=$('.pl-list',root);
    l.innerHTML=PLOAD.map((p,i)=>`<label class="check"><input type="checkbox" data-i="${i}"><span>${esc(p[0])} (${p[1]>0?'+':''}${p[1]} ms)</span></label>`).join('');
    const u=()=>{let ms=300;$$('input',l).forEach(i=>{i.parentElement.classList.toggle('done',i.checked);if(i.checked)ms+=PLOAD[+i.dataset.i][1];});
      $('.pl-ms',root).textContent=ms+' ms';$('.bar-fill',root).style.width=Math.min(100,ms/1200*100)+'%';
      const v=$('.pl-v',root);v.textContent=ms<600?'Excelente: el sitio carga rápido.':ms<900?'Aceptable: revisa los plugins que no sean necesarios.':'Lento: elimina o reemplaza plugins pesados.';v.className='feedback pl-v '+(ms<900?'ok':'bad');};
    l.addEventListener('change',u);u();
  }
  if(id===4){
    const tb=$('.ro-tabs',root),out=$('.ro-out',root);
    tb.innerHTML=Object.keys(ROLES).map((k,i)=>`<button class="tab${i?'':' active'}" data-k="${k}">${k}</button>`).join('');
    const sh=k=>out.innerHTML=CAPS.map((c,i)=>`<div class="check ${ROLES[k][i]?'':'done'}" style="cursor:default"><span><b class="${ROLES[k][i]?'ok':'bad'}">${ROLES[k][i]?'Permitido':'Denegado'}</b> - ${c}</span></div>`).join('');
    tb.addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;$$('.tab',tb).forEach(x=>x.classList.remove('active'));b.classList.add('active');sh(b.dataset.k);});sh('Administrador');
    const pw=$('#pw',root);
    const m=()=>{const v=pw.value;let s=0;if(v.length>=8)s++;if(v.length>=12)s++;if(/[a-z]/.test(v)&&/[A-Z]/.test(v))s++;if(/\d/.test(v))s++;if(/[^\w\s]/.test(v))s++;
      const n=['Muy débil','Débil','Regular','Buena','Fuerte','Excelente'][s];$('.pw-t',root).textContent=n;$('.pw-p',root).textContent=Math.round(s/5*100)+'%';
      const b=$('.pw-b',root);b.style.width=(s/5*100)+'%';$('.pw-tip',root).textContent=s<4?'Usa 12 caracteres o más, mayúsculas, números y símbolos. Mejor aún: una frase larga y un gestor de contraseñas.':'Buena base. Activa además la autenticación de dos factores.';};
    pw.oninput=m;m();
  }
  if(id===5){
    const ap=$('#ap',root);
    const r=()=>{const d=API[ap.value];$('.ap-json',root).textContent=JSON.stringify(d,null,2);
      $('.ap-cards',root).innerHTML=d.map(x=>`<span class="tag">#${x.id} ${esc(x.title?x.title.rendered:x.name)}</span>`).join('');};
    ap.onchange=r;r();
    const log=$('.au-log',root);log.textContent='El registro de la automatización aparecerá aquí.';
    $('#au-run',root).onclick=()=>{const h=new Date().toLocaleTimeString('es');
      log.innerHTML=`<b>${h}</b><br>Disparador: ${esc($('#au-t',root).value)}<br>Acción: ${esc($('#au-a',root).value)}<br><span class="ok"><b>Completado correctamente</b></span>`;};
    const a=$('#mp-a',root),o=$('#mp-o',root);
    const mp=()=>{const la=parseFloat(a.value.replace(',','.')),lo=parseFloat(o.value.replace(',','.'));const ok=isFinite(la)&&isFinite(lo)&&Math.abs(la)<=90&&Math.abs(lo)<=180;
      $('.mp-code',root).textContent=ok?`https://www.openstreetmap.org/?mlat=${la}&mlon=${lo}#map=15/${la}/${lo}`:'Coordenadas no válidas';
      $('.mp-link',root).href=ok?`https://www.openstreetmap.org/?mlat=${la}&mlon=${lo}#map=15/${la}/${lo}`:'#';};
    a.oninput=mp;o.oninput=mp;mp();
  }
}

/* ====== RENDER DE AMBAS SESIONES ====== */
const COURSES=[
 {k:'c1',mods:MODULES,lab:id=>LABS[id](),init:(id,el)=>initLab(id,el)},
 {k:'c2',mods:MODULES2,lab:id=>LABS2[id](),init:(id,el)=>initLab2(id,el)}];
const opened={c1:new Set(),c2:new Set()};
COURSES.forEach(c=>{
  const wrap=$('#modules-'+c.k);
  c.mods.forEach(m=>{
    const el=document.createElement('article');el.className='module';el.id=`${c.k}-modulo-${m.id}`;el.dataset.c=c.k;
    el.innerHTML=`<button class="module-btn" aria-expanded="false" aria-controls="${c.k}p${m.id}"><span class="module-num">${m.id}</span><span class="module-head"><strong>Módulo ${m.id}: ${esc(m.title)}</strong><small>${esc(m.sub)}</small></span><span class="chev"></span></button>
    <div class="panel" id="${c.k}p${m.id}"><div class="panel-inner"><div class="panel-body"><p class="intro">${esc(m.intro)}</p>
    <div class="objectives">${m.goals.map(g=>`<span class="chip">${esc(g)}</span>`).join('')}</div>
    ${m.topics.map(t=>`<div class="topic"><h4>${esc(t.t)}</h4><h5>Qué es</h5><p>${esc(t.q)}</p><h5>Por qué es importante</h5><p>${esc(t.w)}</p><h5>Mirando al futuro (2027 en adelante)</h5><p>${esc(t.f)}</p><div class="example">${esc(t.e)}${t.code?`<span class="code">${esc(t.code)}</span>`:''}</div></div>`).join('')}
    ${c.lab(m.id)}</div></div></div>`;
    wrap.appendChild(el);c.init(m.id,el);
    $('.module-btn',el).addEventListener('click',()=>toggle(c,el,m.id));
  });
  $('#all-'+c.k).onclick=()=>{const all=$$('.module.open',wrap).length===c.mods.length;$$('.module',wrap).forEach((el,i)=>toggle(c,el,c.mods[i].id,!all));};
});
function toggle(c,el,id,force){
  const open=force!==undefined?force:!el.classList.contains('open');
  el.classList.toggle('open',open);$('.module-btn',el).setAttribute('aria-expanded',open);
  if(open)opened[c.k].add(id);
  const n=opened[c.k].size;$('#pt-'+c.k).textContent=`${n} de ${c.mods.length} módulos`;$('#pb-'+c.k).style.width=(n/c.mods.length*100)+'%';
  $('#all-'+c.k).textContent=$$('.module.open',$('#modules-'+c.k)).length===c.mods.length?'Contraer todos':'Expandir todos';
}

/* ====== CAMBIO DE SESION ====== */
function showCourse(k,scroll){
  ['c1','c2'].forEach(x=>{$('#course-'+x).hidden=x!==k;$('#tab-'+x).classList.toggle('active',x===k);$('#tab-'+x).setAttribute('aria-selected',x===k);});
  if(scroll)$('#sesiones').scrollIntoView({behavior:'smooth'});
}
$$('[data-course]').forEach(b=>b.addEventListener('click',()=>showCourse(b.dataset.course,true)));
showCourse(location.hash==='#c2'?'c2':'c1',false);

/* ====== INTERFAZ GENERAL ====== */
const mt=$('#menuToggle'),nav=$('#nav');
mt.onclick=()=>{const o=nav.classList.toggle('open');mt.setAttribute('aria-expanded',o);};
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');mt.setAttribute('aria-expanded',false);}));
const toTopBtn=$('#toTop');
window.addEventListener('scroll',()=>toTopBtn.classList.toggle('show',scrollY>500),{passive:true});
toTopBtn.onclick=()=>scrollTo({top:0,behavior:'smooth'});
$$('[data-count]').forEach(el=>{const end=+el.dataset.count;let n=0;const step=()=>{n++;el.textContent=n;if(n<end)setTimeout(step,900/end);};step();});
