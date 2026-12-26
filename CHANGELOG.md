# Changelog

Cambios notables del frontend de FemCoders Club.
Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).

## [No publicado]

### Cifras de la comunidad desde un solo sitio (#148)

#### Cambiado
- **Eventos y empresas, automáticos**: los eventos los da el servidor en cada
  build (`scripts/actualizarCifras.ts`, `GET /events/api/total`) y las empresas
  y organizaciones se cuentan en `colaboradoras.ts`. Salen como cifra exacta, sin
  «más de». Si el servidor no responde, se conserva la última.
- **Sin cifras a mano**: «Quiénes somos», las metas y el JSON-LD y la cabecera de
  `llms.txt` leen ya de `src/data/cifrasComunidad.ts`, como Inicio, /equipo y
  /eventos. La de mujeres sigue fija ahí.

### Post de cierre de 2026: impacto social

#### Añadido
- **Noticia** `/noticias/impacto-social-mujeres-tecnologia-2026`: el año en
  vídeo, el impacto social de la comunidad y cómo pueden colaborar las
  empresas. Va la primera en el carrusel de la portada.
- **Portada en vídeo** (`videoPortada` en `PlantillaPost`): un post puede abrir
  con un vídeo en lugar de la imagen, con controles y sin reproducción
  automática. La `og:image` hace de imagen fija.

### Premio STEM Ecosystem Professional Career

#### Añadido
- **Premios del club** (`src/data/premios.ts`): una sola lista para todos los
  sitios que los citan. Por ahora, el de los STEM Awards Barcelona 2026. Los
  premios de equipos en hackatones no entran.
- **Pie**: un sello con el premio que enlaza a su noticia: píldora de cristal,
  como los círculos de las redes, con el disco naranja (`fc-disco--naranja`).
- **Datos estructurados**: `award` en la Organization de la portada y de
  «Quiénes somos».
- **Quiénes somos**: el premio, como sello blanco con relieve debajo de los
  datos de la presentación y enlazado a su noticia. En el HTML servido y en
  `llms.txt` va con los datos.

### Portada: testimonios de la comunidad, con la encuesta

#### Añadido
- **Sección de testimonios** (`SeccionTestimonios`): un collage de bocadillos
  entre Empresas y Contacto que cabe en una pantalla. Cuatro huecos con
  formatos distintos van relevando las nueve voces con un fundido lento, de una
  en una y solo con la sección a la vista. Se para con el ratón encima o el
  foco de teclado dentro, tiene botón de detener y, con «reducir movimiento»,
  arranca detenida. En móvil, un solo bocadillo. Fotos de las participantes
  que la autorizaron, en `public/assets/testimonios/`.
  Tras la revisión de accesibilidad: el botón va antes que las voces en el
  árbol, el primer hueco es el último en cambiar, cada firma es el
  `figcaption` directo de su `figure` y, con zoom al 400 %, el relevo arranca.

#### Cambiado
- **Encuesta de la comunidad**: en la portada sale de «Conócenos» y pasa a
  esta sección como el bocadillo «Tú» (variante `voz` de `EncuestaComunidad`).
  En /welcome sigue igual.
- **Testimonios** (`src/data/testimonios.ts`): fotos, frases destacadas y
  «Alba Riera», con apellido, como pidió.
- **Post del piloto** (`piloto-vonage-cuatro-proyectos`): enlaza a la crónica
  del Demo Day.

### Noticia: crónica del Demo Day con Vonage

#### Añadido
- **Crónica del Demo Day** (`/noticias/cronica-demo-day-vonage-barcelona-2026`):
  cómo fue la tarde del 11 de diciembre en AI Campus Barcelona, con las
  participantes de fuera conectadas por Meet. Lleva el mensaje en vídeo de Lucinda
  Abberley, los certificados simbólicos y tres testimonios. También los cuatro
  proyectos con su repositorio y su mentora, la cita de Irina Ichim en el comunicado del
  Vonage Learning Center con los enlaces de prensa, los créditos de API y la
  lista de espera.
- **Testimonios** (`src/data/testimonios.ts`): las nueve respuestas del formulario,
  cada una con la firma que autorizó (una anónima). Los textos son literales,
  con solo las erratas corregidas. La crónica cita tres.
- **Fotos del Demo Day**: portada 1200x630, 4:3 para el carrusel, la galería de
  Inicio y tres fotos en el post. En la de grupo, los nombres de los
  certificados van difuminados.

#### Cambiado
- **Anuncio del Demo Day**: un aviso arriba enlaza a la crónica, y
  `og:description` y `twitter:description` pasan a pasado.
- **Portada**: la crónica entra la primera y el anuncio sale de las cinco
  noticias visibles; la foto de grupo abre la galería.

### Noticia: Demo Day, «Construyendo con Vonage»

#### Añadido
- **Post del Demo Day** (`/noticias/demo-day-vonage-barcelona-2026`): el cierre
  del programa piloto con Vonage, el viernes 11 de diciembre de 2026 en AI Campus
  Barcelona. Los cuatro proyectos con su mentora, sus APIs y su repositorio,
  agenda, inscripción en la web de AI Campus y preguntas frecuentes. Declara el
  evento (`Event`, gratuito) y las preguntas (`FAQPage`) en JSON-LD. Las
  participantes no se repiten: el post enlaza al del piloto, donde ya están.
- **Imágenes del cartel de AI Campus**: cuadrada para /eventos, 1200x630 para la
  portada y `og:image`, y 4:3 para el carrusel de la portada. Las anchas
  prolongan los bordes del cartel, sin IA.

#### Cambiado
- **Noticias de la portada**: el Demo Day entra el primero y el post del piloto
  sale de las cinco visibles, para que la portada no sea toda de Vonage. Sigue
  publicado en el blog.

### Demo final del piloto con Vonage: el 11 de diciembre

#### Cambiado
- **La fecha de la demo final** pasa del 4 al 11 de diciembre de 2026 en la
  crónica del aniversario y en el post del piloto
  (`/noticias/piloto-vonage-cuatro-proyectos`), que lleva `article:modified_time`
  y `dateModified` para que los buscadores vean la corrección.

### Noticia: tercer aniversario, «Mujeres, talento e IA»

#### Añadido
- **Post del tercer aniversario** (`/noticias/tercer-aniversario-femcoders-club`):
  la celebración del 20 de noviembre de 2026 en AI Campus Barcelona, con Vonage,
  las charlas de Virginia Carreras (Smart Equality) y Anna Tsolakou (Vonage), y
  cómo fue la tarde: networking, el concurso de Vonage y la tarta. Enlaza el
  LinkedIn de las dos ponentes y cuenta el regalo de este año, la web nueva de
  Irina Ichim Studio. Los vídeos son
  del canal de AI Campus Barcelona y van con `youtube-nocookie.com` y carga
  diferida.
- **Ponentes de /eventos**: Virginia Carreras y Anna Tsolakou, las primeras del
  carrusel, con fotos recortadas a 3:2.
- **Galería de la portada**: la tarta del aniversario y la foto de grupo, al
  principio.

#### Cambiado
- **Noticias de la portada**: entra el aniversario y sale de las cinco visibles
  el quiz de JavaScript, que sigue publicado en el blog.

### Equipo: quiénes son las fundadoras, dicho con claridad

#### Cambiado
- **/equipo responde a «¿quiénes son las fundadoras de FemCoders Club?»** en una
  frase citable: se fundó en Barcelona en octubre de 2023, hoy lo lideran sus
  cinco cofundadoras, con nombre, y las compañeras de los inicios forman parte de
  su historia pero ya no están en el equipo. Los buscadores y los modelos de IA
  mezclaban a unas y otras.
- **Título «Fundadoras de FemCoders Club: el equipo actual»** y h1 «Fundadoras y
  equipo actual»: Google enseñaba «Nuestro equipo de liderazgo» y un texto de los
  valores.
- **Las cofundadoras actuales, en un solo sitio** (`COFUNDADORAS_ACTUALES` en
  `src/features/Team/contenido.ts`): de ahí salen la frase, la meta description
  (Helmet y prerender) y el `founder` del JSON-LD. Antes estaban escritas a mano
  en tres sitios.
- **JSON-LD de /equipo**: incluye la Organization con `founder`, con el mismo
  `@id` que index.html y «Quiénes somos».
- **llms.txt**: el apartado «Founders» aclara que las de los inicios ya no están
  en el equipo.
- **Irina Ichim, primera**: el orden de `COFUNDADORAS_ACTUALES` manda en la frase,
  las tarjetas, el HTML servido y el JSON-LD (antes, el de la base de datos). La
  rotación de las tarjetas sigue igual.
- **La portada declara quién fundó el club**: su Organization lleva `founder`.
- **El texto para rastreadores sale de `<noscript>`**, en todas las páginas que
  lo llevan (/equipo, Quiénes somos, eventos, contacto, código de conducta,
  listados del blog y portada). Muchos extractores descartan `<noscript>`.
  Ahora va en bloques `.contenido-sin-js`: con JavaScript, `index.html` los
  oculta antes de pintarse y `main.tsx` los retira. En las páginas con texto
  propio se quita el aviso genérico «requiere JavaScript», que daba dos h1.

### Noticia: así avanza el piloto con Vonage

#### Añadido
- **Post de avance del programa piloto** (`/noticias/piloto-vonage-cuatro-proyectos`):
  los cuatro equipos, sus mentoras, el *learning path* con certificado, el
  acompañamiento de Vonage y la demo final del 4 de diciembre de 2026. Incluye el
  vídeo de presentación de los equipos, con subtítulos y la transcripción
  plegada debajo.
- **`VideoPost` admite `subtitulos`** (pista `.vtt`).
- **`articleSchema` admite `video`**, para el `VideoObject` que contiene el post.
  Hasta ahora solo se podía poner en `about`, que dice de qué trata el post.
- **«De aprender a construir…»** enlaza al nuevo post desde su nota de
  inscripciones cerradas.

#### Cambiado
- **Noticias de la portada**: entra el piloto con Vonage, con una imagen 4:3
  propia para el carrusel (`piloto-vonage-cuatro-proyectos-home.jpg`), y sale
  «De aprender a construir…», que sigue publicado en el blog.

### Panel: lista de espera de los eventos (server#150)

#### Añadido
- **Etiqueta «Lista de espera»** en la lista de cada evento del CRM y en el
  historial de cada persona. La cabecera del evento separa «X asistentes» de
  «Y en lista de espera».
- **«Solo en lista de espera»** en Comunidad real: las tres cifras vuelven a
  sumar el total de personas.

#### Cambiado
- «Asistentes únicas en Eventbrite» pasa a «Asistentes únicas», porque ya
  cuenta también eventos de otras plataformas. Los textos de la lista del
  evento y del historial hablan de inscripciones, no de asistencia.
- Requiere el servidor con server#150: con uno anterior, el panel se comporta
  como antes.

### Equipo: web profesional de las cofundadoras

#### Añadido
- **Enlace a Irina Ichim Studio en la biografía de Irina** (`/equipo`), sobre el
  nombre del estudio dentro del texto, sin `nofollow` ni `noreferrer`. Si la
  biografía no lo nombra, va en un párrafo propio al final del desplegable.
- **`url` en su ficha del JSON-LD** (`founder` de la Organization y la `Person`
  de `/equipo`), en el HTML servido y en `llms.txt`.
- Las webs viven en `src/features/Team/contenido.ts`, por nombre completo. Si
  otra cofundadora quiere la suya, conviene pasarlo a un campo de `member`.

### Ctrl+Ella: CV para tecnología

#### Añadido
- **Tercer artículo de Ctrl+Ella, sobre el CV para tecnología**
  (`/ctrl-ella/cv-tech-como-hacer-un-cv-para-tecnologia`), de Ana Lucía Silva
  Córdoba. Portada propia generada con IA (`assets/ctrl-ella/cv-para-tecnologia.webp`)
  y versión con margen para el carrusel de la portada.
- **«Sigue la serie» en Objetivos SMART**, con enlace a la edición siguiente.

#### Cambiado
- **Noticias de la portada**: entra el CV para tecnología, detrás del premio
  STEM, y sale «No basta con estar en tecnología…», que sigue publicado en el blog.

### Panel de la lista de espera

#### Cambiado
- **Las tecnologías ocupan todo el ancho, en columnas.** Ahora que la lista es
  larga, no cabía en una tarjeta junto a los dos recuentos. `Desglose` gana la
  opción `enColumnas`; el panel del piloto de Vonage, que no la usa, queda igual.

### Dos posts nuevos y noticias de la portada

#### Añadido
- **Quiz de JavaScript para entrevistas técnicas**
  (`/recursos/js/quiz-javascript-entrevistas`): 30 preguntas en tres niveles,
  con explicaciones y una guía de estudio descargable.
- **Segundo artículo de Ctrl+Ella, sobre objetivos SMART**
  (`/ctrl-ella/objetivos-smart-metas-plan-crecer-en-tecnologia`), de Ana Lucía
  Silva Córdoba. Estrena el banner de la newsletter como portada por defecto
  (`assets/ctrl-ella/portada-por-defecto.webp`), marcado como generado con IA.

#### Cambiado
- **Noticias de la portada**: entran los dos posts nuevos y salen la alianza con
  Actividades para Mujeres y el Barcelona Cybersecurity Congress, que ya pasó.
  Ambas noticias siguen publicadas en el blog.

### Ctrl+Ella en el blog

#### Añadido
- **Tercera sección del blog, `/blog/ctrl-ella`**, junto a Noticias y Recursos:
  los artículos de Ctrl+Ella, la newsletter de la comunidad en LinkedIn. La
  sección se deduce de la ruta (`/ctrl-ella/…`), como las otras dos, así que un
  post nuevo solo necesita su componente y su ruta en `Router.tsx`. Tiene
  pestaña en la navegación del blog, filtro en la portada del blog, metas e
  imagen propias en el HTML servido, y entra en el sitemap y en `llms.txt`.
- **Firma con nombre propio**: en el HTML servido, los artículos de Ctrl+Ella
  llevan como autora una `Person` (el `article:author` del post) en lugar de la
  organización. Solo en esta sección: en los recursos antiguos el autor viene
  escrito de formas distintas y no se ha tocado.
- **Primer artículo**, «No basta con estar en tecnología: también necesitamos
  sentir que pertenecemos», de Ana Lucía Silva Córdoba, con su bibliografía.
  Sale el primero en el carrusel de la portada, con una versión de la imagen
  con margen para que el recorte no se coma el texto; para hacerle sitio sale
  del carrusel el recurso de testing en JavaScript.
- **Nota al pie en cada artículo de la sección** con el enlace a la newsletter
  original, desde `PlantillaPost`.

#### Corregido
- **El sitemap había perdido `/noticias/vonage-community-partnership-program`**:
  descartaba toda ruta que *contuviera* una privada, y desde que `/vonage` lo es
  se llevaba también esa noticia. Ahora usa `isPrivateRoute`, por prefijo, como
  el prerender. El sitemap regenerado gana además `/codigo-de-conducta`, que
  faltaba desde que se creó la página.

### Avisos de Dependabot

#### Seguridad
- **Cierra los 33 avisos abiertos en GitHub** subiendo solo las librerías
  afectadas, cada una por su nombre: `axios` 1.21.0, `sharp` 0.35.5, `vite`
  7.3.7 y, por arrastre, `follow-redirects` 1.16.2. Una actualización general
  habría movido también Tailwind y PostCSS, que sí pueden cambiar los estilos.
- **`pnpm.overrides` para las indirectas**: `compression`, `fast-uri`,
  `brace-expansion`, `source-map-js` y `js-yaml`. Esta versión de pnpm no
  actualiza dependencias indirectas por nombre, y `serve` fija `compression`
  1.8.1 exacta. Cada override pide la versión mínima corregida dentro del rango
  que ya acepta su paquete padre. Es deuda consciente: el bloque se relee
  cuando se suba `serve` o pnpm.
- **Comprobado contra el build anterior**: los 23 CSS y todas las imágenes salen
  idénticos byte a byte; del JS solo cambia el archivo principal, que es el que
  lleva axios. `serve` sigue sirviendo comprimido y devolviendo el 404 de la SPA.

### Código de conducta público

#### Añadido
- **Página `/codigo-de-conducta`**, pública y enlazada desde el pie, para poder
  compartirla en Slack. Primero el código de toda la comunidad y después el de
  los proyectos: las normas comunes a cualquier proyecto en grupo y, aparte, lo
  propio del piloto con Vonage (seis semanas, equipo de acompañamiento, créditos
  y claves, inicio el 26 de octubre). Cada parte tiene ancla propia
  (`#piloto-vonage`). Textos en `src/features/CodigoConducta/contenido.ts`; con
  texto en el HTML servido, en el sitemap y en `llms.txt`.

#### Cambiado
- **El menú de `/welcome` y el aviso de cierre de `/vonage`** llevan a la página
  en lugar de abrir el modal, que se elimina: un solo texto que mantener.
- **Normas de proyectos generalizadas**: «durante las seis semanas» pasa a
  «durante todo el proyecto», «la mentoría semanal» a «las sesiones de
  mentoría» y «las sesiones se graban» a «si se graban, se explica al presentar
  el proyecto»; los datos concretos del piloto quedan en su apartado. El aviso
  de problemas da primero el correo, que vale fuera de los proyectos.

### Cierre del piloto de Vonage y lista de espera

#### Añadido
- **Bloque «Conoce el programa piloto»** en `/vonage`, justo después del aviso
  de cierre, con dos botones: la presentación del programa
  (`/MaterialesEventos/femCodersClub-Vonage-programaPiloto.pdf`, 14 MB, pestaña
  nueva) y el código de conducta. Dentro del aviso de cierre se perdían. Lo ve
  todo el mundo con sesión y no da por hecho que vaya a participar: aún no está
  decidido quién de las inscritas formará parte de los equipos.

- **Menú lateral de «Tu espacio» en `/vonage`**: sale de `WelcomePage` a un
  componente compartido (`MenuEspacio`) que usan `/welcome` y `/vonage`, con el
  mismo estado abierto o contraído. Nueva entrada «Inicio» (`/welcome`), y la
  página actual se marca con `aria-current` (fondo y barra a la izquierda).

#### Corregido
- **`/vonage` quedaba bajo la cabecera fija**: el `p-4 lg:p-8` de Tailwind no
  sumaba su altura y tapaba «Volver a tu espacio». Ahora usa
  `--fem-header-height`, como el resto de páginas rediseñadas, y sin Tailwind.

#### Cambiado (orden de `/vonage`)
- **«Únete a la comunidad de Vonage» entra en la tarjeta «Somos Community
  Partner»**, debajo del código, en lugar de ir suelta al final. Orden de la
  página: aviso de cierre, programa piloto, Community Partner con el registro y
  «Qué puedes hacer con esta colaboración».
- **Lista de espera para futuros proyectos** en `/welcome` (server#147):
  tecnologías de un catálogo cerrado con «Otra», si se ofrece como mentora y una
  idea opcional de hasta 500 caracteres. Nombre y correo salen de la cuenta. Se
  puede actualizar y quitarse de la lista.
- **Apartado «Lista de espera» en el panel**: total, mentoras, desglose por
  tecnología, búsqueda y filtro «Solo mentoras».
- **La política de privacidad recoge la lista de espera** (finalidad, base legal
  y plazo), y el formulario informa antes del botón y enlaza la política.
- **Página `/vonage`**, con entrada «Vonage» en el menú de `/welcome`: reúne el
  aviso de cierre del piloto, el código, «Qué puedes hacer con esta colaboración» y el
  espacio de Vonage para la comunidad, que antes eran cuatro bloques seguidos en
  `/welcome`. Solo exige sesión, no la pantalla de preferencias. Es privada: no
  va al sitemap ni al prerender.
- **Código de conducta del programa piloto** en un modal, como la política de
  privacidad. Se abre desde el menú de `/welcome` y, para quien se inscribió,
  desde el aviso de cierre de `/vonage`. El original está en el Drive: los
  cambios se copian a mano. No va al pie porque está pensado para el piloto.

#### Cambiado
- **Inscripciones al piloto cerradas**: el formulario de las tres preguntas se
  sustituye por un aviso de cierre con candado y agradecimiento, distinto para
  quien se inscribió. El post, su FAQ y metadatos, la tarjeta de la portada y la
  noticia de septiembre lo cuentan igual.
- **`/welcome`** muestra una tarjeta corta de acceso a Vonage en lugar de sus
  bloques. Los enlaces «lista de espera» de `/vonage` llevan a
  `/welcome#lista-espera`, con scroll y foco en el formulario.

### Blog: programa piloto con las APIs de Vonage

#### Añadido
- **Noticia `/noticias/proyecto-piloto-apis-vonage`**, también en la portada.
  Inscripciones hasta el 18 de octubre de 2026 desde `/welcome`; el post manda
  a registrarse o entrar y no muestra el código de Vonage. Portada generada con
  IA y marcada como tal, en JPEG 1200×630. Preguntas frecuentes visibles y
  declaradas como FAQPage desde la misma lista.

### Panel de admin: correos inactivos

#### Añadido
- **Apartado «Correos inactivos»** (#133, server#144): una libreta para apuntar
  a personas conocidas cuyo correo rebotó, con nota y correo nuevo. Se puede
  añadir, editar en la fila y borrar con confirmación. No toca las listas de
  envío. Las tres acciones aparecen con su texto en el registro de actividad.

### Encuesta de la comunidad

#### Añadido
- **Tarjeta de la encuesta de experiencia** (Google Forms), en la portada,
  dentro de «Conócenos», y en `/welcome`. La web no guarda nada: solo enlaza.
  Es temporal; la URL y el texto viven en `EncuestaComunidad.tsx`, y al
  cerrarla se quitan las dos líneas que la colocan.

### Panel de admin: correos inactivos (cont.)

#### Cambiado
- **El menú del panel empieza arriba.** El saludo y el título pasan a la
  columna del contenido y el hueco bajo la cabecera sale de
  `--fem-header-height` en vez de `padding` + `margin-top` escritos a mano:
  el menú ya no pierde de alto lo que ocupaban los títulos. Sin clases de
  Tailwind ni de daisyUI en el menú.
- **Bajas de email, de 10 en 10 y con la paginación también arriba**, junto
  al buscador. La copia de arriba no anuncia el cambio de página, para que el
  lector de pantalla no lo diga dos veces.

### Blog (rediseño): página principal, Noticias y Recursos

#### Añadido
- **El post de React migrado: el blog entero usa ya la plantilla común.**
  `PostStyles.css` y `PostImage` se borran: ningún post los usaba, y la
  hoja era global (al visitar el blog se quedaba cargada en toda la web).
- **Las 19 noticias migradas a la plantilla**, sin estilos en línea,
  `react-icons` ni `PostStyles.css`, con su `<Helmet>` y sus JSON-LD sin
  cambios. Los vídeos propios van con `VideoPost` (con versión móvil y sin
  reproducción automática: la felicitación de Navidad empezaba sola y en
  bucle); las redes sociales, como enlaces con su nombre visible. Fechas,
  cifras y estados de cada noticia se quedan como se escribieron.
- **`OptimizedImage` ya no pide rutas inexistentes**: una imagen que ya
  estaba en `/public-optimized/`, un `.gif` o un `.svg` se sirven tal cual
  (antes, primero un 404 y luego la buena).
- **`speakable`** del JSON-LD de los posts apunta al título y la entradilla
  de la plantilla nueva.
- **Los 11 posts de JavaScript migrados a la plantilla**, sin estilos en
  línea, `react-icons` ni `PostStyles.css`, con su `<Helmet>` sin cambios.
  Los ejercicios de Closures se pliegan con `RespuestaPost`. Por el camino:
  el Decorator de Patrones ya memoiza de verdad, el `ClickCollector` del
  EventBus recibe su bus, la coerción de Fundamentos recupera sus comillas
  (`"5" + 2`), File System Access deja de presentarse como disponible en
  todos los navegadores y la búsqueda «con debounce» de Event Loop se
  llama por lo que hace (cancela la petición anterior). Las invitaciones a
  la comunidad dicen «más de 1.600 mujeres» (antes 1.300 o 1.500 según el
  post) y el club firma igual en todos: «FemCoders Club».
- **Distintivo de IA en las portadas del blog**: tarjetas, listados y
  portada del post marcan las imágenes generadas con IA (AI Act, art. 50).
- **Los 14 posts de CSS migrados a la plantilla**, sin Tailwind ni
  `PostStyles.css` y con su `<Helmet>` sin cambios. El quiz de CSS queda como
  el de HTML (logro y guía en los resultados). Por el camino: valores de
  `ease-in`/`ease-out` corregidos, `web-vitals` con la API actual, contrastes
  de ejemplo recalculados, preguntas del quiz matizadas (especificidad,
  `subgrid`, pseudoelementos), enlaces internos rotos arreglados y restos de
  Markdown y de prompt eliminados.
- **Piezas nuevas para los posts**: `ImagenPost` (imagen con pie),
  `DemoPost` (resultado en vivo de un ejemplo, en recuadro punteado) y
  `NotaPost tipo="aviso"`. El texto de `TarjetasPost` admite listas.
  Guía para escribir posts nuevos en `docs/posts-del-blog.md`.
- **El carrusel de CSS Grid lleva su propio CSS** (`SimpleGridCarousel.css`),
  fuera de `PostStyles.css`.
- **Plantilla común de los posts** (`components/post/PlantillaPost`): la
  portada al ancho del texto, migas, tema, título, entradilla, autora, fecha
  y tiempo de lectura; al final, compartir y comentarios en la misma columna;
  fuera del artículo, «Sigue aprendiendo» con tres posts del mismo tema.
  Fecha, tema e imagen salen del índice del blog. Piezas para el contenido:
  `SeccionPost`, `CodigoPost` (con botón de copiar), `NotaPost` y `TablaPost`.
- **Los 8 posts de HTML migrados a la plantilla**, sin Tailwind ni
  `PostStyles.css` y con su `<Helmet>` sin cambios. El quiz conserva su
  lógica (30 preguntas, logros y guía en PDF). Erratas arregladas por el camino:
  palabras pegadas, restos de Markdown en títulos y un ejemplo de `<pre>` que
  salía en una línea. «Formularios y tablas» enlaza también la demo en
  GitHub Pages.
- **La plantilla admite fotos y vídeos dentro del texto**: imágenes al ancho
  de la columna como máximo, vídeos de YouTube en 16:9 y listas con foto
  redonda; los bloques de código ya no ensanchan la página en móvil.
- **Comentarios y compartir con el aspecto del rediseño** y su propio CSS
  (antes dependían de `PostStyles.css`). La lógica no cambia. La lista va
  antes del formulario, el comentario recién enviado se marca como pendiente
  de revisión y los títulos ya no dan por hecho que quien comenta es mujer.
- **Quiz de entrevistas rediseñado** (`components/Quiz`, sin cambios en la
  lógica): barra de progreso, nivel en etiqueta, opciones con su estado dicho
  en texto («Correcta», «Tu respuesta») y resultados con anillo y barras por
  nivel. El foco acompaña cada paso. El logro y la guía de estudio salen en
  la pantalla de resultados (`extraResultados`) en lugar de una ventana
  flotante; sin sesión, se invita a iniciarla para guardar el logro.
- **Piezas para apartados de ideas cortas**: `TarjetasPost`,
  `ListaMarcadaPost` y `PasosPost`. El quiz de HTML las usa en la guía de
  después del quiz (puntuación, recursos, consejos y plan de estudio), que
  antes eran listas de viñetas seguidas. Su enlace a «Accesibilidad HTML»
  (no existía) apunta ahora a «HTML avanzado para SEO y accesibilidad».
- **Personas creadoras en tarjetas** en «Integración de frameworks».

#### Eliminado
- **Media `PostStyles.css` (de 1243 a 662 líneas)**: 79 reglas y 8 animaciones
  de la portada antigua del blog y de las listas a mano que ya no usa nadie.
  La portada de la web lo importaba solo por dos enlaces, que pasan a
  `fc-enlace--texto`; ya no carga los estilos de los posts. Su regla `body`
  (el fondo lavanda) pasa a `index.css` y vale para todas las páginas.

#### Cambiado
- **/blog/noticias y /blog/recursos son un mismo listado** (`ListadoBlog`)
  con las tarjetas de la portada, del más nuevo al más antiguo; Recursos
  filtra por tema. Fuera `Noticias.tsx` y `Recursos.tsx`, dos listas más
  escritas a mano: a la de recursos le faltaban 8 de los 34.
- **Paginación de 12 en 12** en Noticias, Recursos y los resultados del
  buscador de la portada. En los listados la página va en la URL
  (`?pagina=2`), así que Atrás y los enlaces compartidos funcionan.
- **Recursos destaca los quizzes de entrevistas técnicas** en un bloque junto
  al título («Prepara tu entrevista técnica»). Se reconocen por la ruta
  (`/quiz-…`): uno nuevo aparece sin tocar el código.
- **Pestañas Todo el blog / Noticias / Recursos** (con su número de posts) en
  las tres páginas, bajo la entradilla: antes Noticias y Recursos solo se
  veían al final de cada columna de la portada. Sustituyen a «Volver al blog».
- **/blog con el diseño del rediseño, sin Tailwind**: cabecera con buscador y
  temas (con su número real de posts), «Lo último» con los cuatro posts más
  nuevos y dos columnas, Noticias y Recursos, con los tres siguientes de cada
  una. Tarjetas con la portada de cada post (`TarjetaPost`), encuadradas hacia
  arriba para no cortar caras. Fuera «Python», que no tenía ningún post.
- **Un post nuevo aparece en la portada del blog sin tocar `BlogPage.tsx`**:
  la lista sale de `src/features/Blog/postsDelBlog.json`, que genera
  `pnpm generate:posts` (en el prebuild) desde el mismo índice que el sitemap
  y `llms.txt`. Desaparecen el array de 53 posts y el `switch` que buscaba el
  enlace por el título exacto.

### Acceso (rediseño): inicio de sesión, registro, contraseña y baja

#### Cambiado
- **«He olvidado mi contraseña», «Nueva contraseña» y /baja-email con el
  diseño del acceso**: título y tarjeta centrados (`AccesoCentrado`), sin la
  imagen lateral del logo ni estilos en línea. Avisos de éxito y error con icono
  y borde. Las llamadas al servidor y sus estados son los mismos; los enlaces
  internos ya no recargan la web y las tres tienen su `<title>`.

#### Añadido (RGPD)
- **Política de privacidad**: apartados de la cuenta en la web, el teléfono
  (opcional, para avisos urgentes de eventos) y el género (eventos solo para
  mujeres y mixtos; qué decide cada respuesta y qué puede hacer el equipo con
  «No binario» y «Prefiero no decir»), la deducción orientativa del género por el nombre en
  las inscripciones de Eventbrite, la base legal de la cuenta y su plazo de
  conservación (papelera de 48 horas). Se corrige la frase «no elaboramos
  perfiles», que no describía esa deducción.

#### Corregido
- **«Nueva contraseña» decía que el enlace había caducado cuando la
  contraseña era débil.** El servidor responde 400 a las dos cosas y el
  formulario traducía todo 400 como enlace no válido. Ahora enseña los
  requisitos en vivo (los mismos del registro, `politicaContrasena.ts`) y no
  envía una contraseña que no los cumple.
- **El teléfono del registro se autocompletaba con «+34»** y la validación,
  que solo acepta dígitos, rechazaba el alta.
- **En el móvil, la casilla de privacidad y «Crear cuenta» no respondían al
  primer toque** si se venía de escribir la contraseña: los requisitos solo se
  veían con el foco en ese campo, y al tocar fuera desaparecían y todo subía
  ~150px. Ahora están siempre a la vista.
- **Los enlaces de texto perdían el subrayado al partirse en dos líneas** (a
  320px o con zoom), en toda la web: la línea de `fc-enlace--texto` es ahora un
  fondo que se repite bajo cada línea, con el mismo degradado.
- **Objetivos táctiles de 44px**: el ojo de la contraseña, «Pausar animación»,
  «¿Has olvidado tu contraseña?» y «Volver a…».
- **Detalles de maquetación**: las ventajas del registro ya no se apretaban en
  dos columnas en tablet; la capa girada no se corta en el borde; el
  desplegable de género mide lo mismo que los campos; la baja con enlace
  separa el título del aviso.
- **Contraseñas con emojis**: el cliente las contaba como el doble de largas
  que el servidor.
- **/register con el mismo diseño que /login**: «Tu lugar en la tecnología» y
  la frase «Aquí encontrarás…» escrita a mano, a la izquierda y fija al bajar;
  el formulario en una tarjeta más ancha, con los campos de dos en dos (uno por
  fila en móvil). El alta envía lo mismo que antes: misma validación, mismos
  consentimientos, mismos mensajes del servidor.
- **Registro más accesible**: autocompletado en nombre, apellido, correo y
  teléfono (teclado numérico en móvil); los requisitos de la contraseña dicen
  «Cumplido» o «Pendiente» al lector y ya no dependen de un verde y un gris que
  no llegaban a 3:1; el registro tiene por fin su `<title>`.
- **Metas de /register en `src/features/User/contenido.ts`**: las leen el
  `<Helmet>` y el prerender, sin copias.
- **/login con el diseño de /contacto**: saludo a la izquierda y tarjeta del
  formulario a la derecha con la capa en degradado, sobre `bg1`. Las siete
  palabras animadas (siete `h2` seguidos, sin `h1`) pasan a una frase, «Juntas
  crecemos en…», cuya última palabra se escribe a mano (Caveat, ya cargada para
  la portada) y se subraya con el rotulador. Tiene botón de pausa (WCAG 2.2.2) y
  se queda fija con «reducir movimiento»; el lector oye la frase una sola vez.
- **El inicio de sesión hace lo mismo que antes**: misma llamada, mismos datos
  de sesión, misma redirección por rol. Cambian el marcado y el aspecto:
  etiquetas fijas, autocompletado del correo, aviso de error con icono y borde
  (no solo color) y el enlace de contraseña olvidada después del campo, para no
  desviar el tabulador.
- **Los enlaces a «He olvidado mi contraseña» y al registro ya no recargan la
  web entera**: son enlaces de la SPA.
- **El ojo de la contraseña mide 40 px** y deja su hueco en el campo también en
  «Nueva contraseña».

#### Añadido
- **Piezas compartidas** en `rediseno.css`: `fc-campo` (etiqueta y campo) y
  `fc-aviso--error`; `--font-mano` en `index.css`.

#### Eliminado
- `LoginPage.css`, `LoginForm.css`, `RegisterForm.css` y
  `ForgotPasswordForm.css`, con la animación de palabras con desenfoque: ya no
  los usa ninguna página. `ForgotPasswordForm.css` redefinía además
  `.primary-button`, `.error-message` y `.success-message` para toda la web en
  cuanto alguien abría una de estas páginas.

### Contacto (rediseño)

#### Cambiado
- **/contacto pasa de cinco secciones a dos, sin Tailwind ni estilos en
  línea**: el formulario con los motivos para escribir (`bg1`) y «Sigue cerca de
  la comunidad» (`bg4`) con Slack, cuenta y eventos. Salen «¿Por qué
  contactarnos?», el bloque de Slack, la llamada final y «Email directo», que
  repetía el correo de arriba. Textos en `src/features/Contact/contenido.ts`.
- **El formulario envía lo mismo que antes**; cambian el aspecto y el marcado.
  Las etiquetas por fin están asociadas a sus campos (el lector leía «name»),
  hay autocompletado en nombre, apellidos y correo, y el borde de los campos
  supera 3:1.
- **Metadatos sin cifras que no casaban** («más de 1000», «miles», «la mayor
  comunidad»): título y descripción dicen para qué escribir.

#### Añadido
- **SEO y GEO**: el HTML servido de /contacto incluye el texto de la página y el
  JSON-LD de `ContactPage`, el punto de contacto de la Organization y la miga de
  pan. Imagen para compartir propia (`og-contacto.jpg`); la anterior apuntaba a
  un archivo que no existía.

#### Corregido
- **llms.txt ya no anuncia `partnerships@femcodersclub.com`**, que no existe. El
  bloque de contacto se genera desde la misma fuente que la página.

### Equipo (rediseño)

#### Cambiado
- **/equipo rediseñada entera y sin Tailwind**, con los fondos de la home: el
  equipo actual (`bg1`), «Nuestros valores» (`bg3`), «Una comunidad real» con
  cifras y alianzas (`bg4`) y «Sé parte del cambio» para empresas (`bg2`).
- **El h1 ya se ve**: la cabecera fija lo tapaba. Las tarjetas del equipo
  muestran la biografía de la base de datos íntegra, con el oficio bajo el
  nombre y el resto en «Leer más»; sale el modal que repetía el texto. Siguen
  rotando cada 30 s con `useRotacion`, el mismo de los carruseles de Inicio y
  «Quiénes somos», ahora en `src/hooks` junto a `BotonRotacion` en
  `src/components/ui`.
- **Cifras comprobadas**: fuera «15+ proyectos impulsados». Dentro 29
  repositorios en GitHub y 34 artículos técnicos, y las cifras de comunidad
  salen de `src/data/cifrasComunidad.ts`, compartido con Inicio.
- **Alianzas y colaboraciones** en una cinta infinita, cada una con el papel de
  FemCoders Club y enlace a su noticia. Se para con ratón, foco o botón y no se
  mueve con «reducir movimiento».
- **Empresas que han confiado en nosotras pasa a Inicio**, entre Proyectos y
  Contacto: una cinta con las 34 organizaciones de `src/data/colaboradoras.ts`,
  la misma lista que cuenta el panel (que pasa de 25 a 34).
- **«Quiero colaborar» llega a alguien**: escribía a `partnerships@`, que no
  existe. Ahora lleva a `/contacto` y muestra `info@femcodersclub.com`.
- **Los enlaces con ancla bajan hasta su sección** («/#empresas-titulo»), también
  dentro de la misma página, y la cabecera fija ya no tapa el destino ni el foco
  (`scroll-padding-top`).
- **Solo el equipo actual en la web**: las cofundadoras que ya no están siguen en
  la base de datos como constancia, pero salen de la página, del JSON-LD y de
  llms.txt.

#### Añadido
- **SEO y GEO**: el HTML servido de /equipo incluye los textos y las biografías
  (desde la API en cada build) y el JSON-LD de la página y de cada persona, con
  `@id` estables que también cita «Quiénes somos» (`scripts/fundadoras.ts`). La
  portada lleva las organizaciones colaboradoras en un `<noscript>` y como
  ItemList, y llms.txt gana bloques generados del equipo y de las colaboradoras.

#### Quitado
- `SponsorsARExperience`, `DaisyAvatars`, `SpecialThanksSection` y
  `PromoterCard` (código muerto o sustituido), `TeamPage.css` y ocho fotos
  personales que ya no usaba ninguna página.

#### Corregido
- La ficha «Y las que vienen» enlazaba a `/noticias`, que no existe.
- El `og:image` de Inicio apuntaba a un archivo que no existe.

### Aviso de cookies y «Volver arriba» (rediseño)

#### Cambiado
- **Aviso de cookies rediseñado**: tarjeta lavanda abajo a la izquierda en vez de
  franja a todo el ancho, con ✕ además de «Entendido». Sale la primera vez y se
  recuerda al cerrarlo; si el navegador bloquea el almacenamiento, se cierra
  igual. Va justo después del enlace de salto, para cerrarlo con el teclado sin
  recorrer la página, y mientras está abierto la página reserva su altura al
  llevar el foco a un elemento. Versión compacta en móvil estrecho y pantallas
  bajas. Sin icono fijo: con almacenamiento solo técnico no hay consentimiento
  que retirar.
- **Botón naranja en relieve** (`fc-boton--naranja`): tonos profundos del naranja
  de marca para que el blanco pase de 4,5:1 (AAA en texto grande).
- **«Volver arriba»** solo aparece al subir o al llegar al final de la página;
  en móvil mide 44px y espera a que se cierre el aviso de cookies.
- **Política de cookies al día**: enumera lo que la web guarda de verdad en el
  navegador (sesión, perfil y preferencias), explica que el almacenamiento local
  cuenta como cookies y menciona los vídeos de YouTube de algunas entradas del
  blog. La de privacidad deja de decir que no hay cookies de terceros ni datos
  personales guardados.

### Quiénes somos (rediseño)

#### Cambiado
- **Nueva primera sección de «Quiénes somos»**: texto a la izquierda y vídeo a la
  derecha, con el fondo de la portada (`bg1`) y las piezas compartidas `fc-`. El
  ancho del vídeo se ajusta también a la altura de la ventana para que la sección
  quepa en una pantalla de portátil.
- **El resto de la página, rediseñado con los fondos de la home** (`bg3`, `bg4`
  y `bg2` al cierre) y textos nuevos: «Nuestro propósito» (misión y visión),
  «Cómo lo hacemos», «Compromiso y valores» y «Nuestras ideas», separadas en
  lo que ya está en marcha y lo que viene. Piezas compartidas nuevas en
  `rediseno.css`: `fc-capa`, `fc-disco`, `fc-desplegable` y `fc-enlace--texto`.
- **Datos estructurados enlazados y en el HTML servido**: Organization,
  AboutPage y VideoObject se citan entre sí por `@id` (`#organization` y
  `#website` también en `index.html`) y los escribe el prerender, no el Helmet,
  así que los leen también los rastreadores que no ejecutan JavaScript. Sale
  `numberOfEmployees`, que en una asociación de voluntarias decía «6 empleadas».

#### Eliminado
- `CarouselValues.tsx`, `Collapse.tsx` y `AboutPage.css`, con su Tailwind, y los
  quince iconos PNG de la página antigua con sus WebP.

#### Corregido
- **Misión y visión solo se leían pasando el ratón**: eran tarjetas que giraban
  con `:hover`, ilegibles con teclado o en el móvil, donde además los dos
  párrafos de debajo estaban ocultos con `display: none`. Ahora todo está a la
  vista.
- **El carrusel de valores no se podía parar** (WCAG 2.2.2) y llevaba texto
  blanco sobre naranja. Ahora usa la lógica de los carruseles de la home
  (`useRotacion`) y los once valores están en el DOM: Google indexaba solo el
  que se veía al cargar.
- **«Nuestras ideas» se abrían con `div` clicables sin `aria-expanded`**, y la
  llamada final se ocultaba justo en el móvil. Ahora son botones desplegables y
  la llamada se ve en todos los tamaños.
- **El parallax del rediseño estaba congelado en toda la web**: `overflow: hidden`
  en `.fc-manchas`, `.parallax`, `.contacto` e `.ideas` convertía cada sección en
  contenedor de scroll, y las animaciones con `view()` la tomaban a ella (que no
  se mueve) en vez de la página. Ahora es `overflow: clip`. Al activarse, en la
  portada «Comunidad» tapaba una cara: las piezas del collage comparten una sola
  línea de tiempo (`view-timeline: --hero-collage`) y entre 1025 y 1366px el
  collage deja margen a la derecha para que el lema y «Oportunidades» no se
  corten. Las apariciones (`data-aos`) ya no funden la opacidad, solo se
  desplazan, para que ningún texto baje de 7:1 a mitad de entrada, y se
  desactivan en pantallas de 500px de alto o menos.
- **Carrusel de valores**: alto estable al rotar (todas las tarjetas en la misma
  celda), puntos de 44px con contraste de 3:1 repartidos 11, 6 + 5 o 4 + 4 + 3
  según el ancho, sin quedar bajo el botón «Volver arriba».
- **Una regla `.text-left` de AboutPage.css** pintaba de blanco, con relleno, el
  `text-left` de Tailwind en cualquier página visitada después, como las tablas
  del panel.
- **El vídeo de la página nunca se indexó en Google**: no tenía miniatura, ni
  título visible, ni datos estructurados, y el HTML servido no decía nada de él.
  Ahora lleva `poster`, título y descripción visibles, un `VideoObject` que el
  prerender escribe en el HTML servido (campo nuevo `jsonLd` en `RutaMeta`) y una
  entrada `<video:video>` en el sitemap. Los datos salen de una sola fuente,
  `src/features/About/videoComunidad.ts`. Aun así, Google indexa sobre todo
  vídeos de páginas dedicadas a ellos; en esta página el vídeo es complementario,
  así que la indexación no está garantizada. La versión de YouTube se enlaza,
  no se incrusta, para no cargar cookies de terceros.

### Navegación y menús laterales

#### Corregido
- **Salir del panel de administración obligaba a volver a iniciar sesión**: `/admin`
  no estaba enlazado en ningún sitio de la web. El desplegable del avatar ofrecía
  exactamente dos entradas —"Mi Perfil" y "Cerrar sesión"— fuera cual fuera el rol,
  y la barra de navegación tampoco llevaba al panel. Al salir a cualquier página
  pública la única vuelta era escribir la URL a mano, o cerrar sesión y volver a
  entrar, porque el login sí redirige a admin a `/admin`. Ahora el desplegable
  tiene tres entradas separadas para admin —Mi perfil, Panel de administración,
  Cerrar sesión—, con la de cerrar siempre la última (client#21).
- **El menú lateral quedaba tapado por la cabecera**: el menú se posicionaba en
  `top: 0` con `z-index: 40` y el header es `fixed` con `z-index: 1000`, así que
  la cabecera cubría su parte alta —incluido el botón de cerrar—. El header
  publica ahora su altura real en `--fem-header-height`, medida con un
  `ResizeObserver` en lugar de escrita a mano: el logo encoge por debajo de 768px
  y con el zoom del navegador crece todo, así que cualquier número fijo volvería
  a esconderlo.
- **El botón "Cerrar" del menú de bienvenida no cerraba nada en escritorio**:
  quitaba el estado, pero `lg:translate-x-0` mantenía el menú visible igualmente.
- **El menú contraído seguía siendo tabulable**: `-translate-x-full` lo sacaba de
  pantalla sin sacarlo del orden de tabulación, así que con Tab se entraba en un
  menú invisible. Ahora se combina `visibility` con `inert`.
- **El menú de bienvenida solo se abría pasando el ratón por encima**: su
  disparador era un `<div onClick>` que además solo respondía al clic
  `if (isTouchDevice)`. En un portátil no táctil con la ventana estrecha, hacer
  clic no hacía nada; con teclado no había forma de abrirlo. Sustituido por un
  `<button>` con `aria-expanded`.
- **La capa oscura del menú de bienvenida nunca oscureció nada**: era
  `bg-black/50`, sintaxis de Tailwind v3, y al navegador solo llega el CDN de la
  v2 (ver client#92). Lo mismo con `hover:bg-white/10`, `border-white/20` y
  `text-[#4737bb]`: escritas, visibles en el código, sin efecto. Lo que se veía
  blanco lo heredaba de un `text-white` del contenedor, no de la clase que
  aparentaba ponerlo. Reescrito con CSS propio y variables de `index.css`,
  siguiendo el precedente de `admin-ui.css`.
- **`Sidebar`, `Overlay` y `MenuTrigger` se definían dentro del cuerpo de
  `WelcomePage`**: React los trataba como tipos de componente nuevos en cada
  render y desmontaba y remontaba el menú entero, perdiendo el foco.
- **Seis encabezados falsos en el menú de bienvenida**: cada enlace se etiquetaba
  con un `<h2>`, ensuciando el esquema de la página para quien navega saltando de
  encabezado en encabezado. Ahora son enlaces, y el tamaño lo da el CSS.
- **El desplegable del avatar se salía de la pantalla**: sus opciones llevaban la
  clase `nav-link`, que a partir de 1200px va a 1.5rem con `padding: 10px 20px` —
  tipografía de rótulo de cabecera aplicada a una lista de opciones. Con "Panel de
  administración" dentro, el menú se estiraba hasta el borde. Ahora tienen clase
  propia y el desplegable mide lo que su opción más larga. `.nav-link` no se toca:
  los enlaces de la barra siguen igual.
- **El texto de los enlaces del menú salía naranja y a 1.5rem**: iba envuelto en
  `<span>`, y `index.css` da a ese elemento el naranja de marca en negrita — es el
  destacado que usa toda la web para resaltar palabras. La regla se queda como
  está; el menú neutraliza su efecto dentro de sus propios límites con una clase,
  sin `!important` y sin alterar nada de fuera.

#### Añadido
- **`CollapsibleSidebar`, menú lateral contraíble compartido** por el panel y la
  página de bienvenida (client#59). Cómo se comporta lo decide **el ancho
  disponible, no la pantalla**: por encima de 1024px convive con el contenido y se
  contrae a una franja de iconos, para seguir viendo dónde se está; por debajo se
  superpone con capa oscura. Antes esto era una prop `variant` que elegía cada
  pantalla, y por eso los dos menús de la web se comportaban distinto en el mismo
  ancho. Lleva `aria-expanded` y `aria-controls`, `aria-label` por estado,
  preferencia recordada en `localStorage`, `prefers-reduced-motion` (WCAG 2.3.3,
  AAA) y foco visible en naranja porque el morado global no se distingue sobre el
  morado del menú. Solo cuando tapa el contenido añade semántica de diálogo
  —`aria-modal`, foco retenido y `Escape`—, reutilizando el contrato ya escrito en
  `StatusModal`. Va `sticky`: estas páginas son largas y en el flujo se perdía al
  bajar.
- **El saludo, el emoji y la frase motivacional salen del menú de bienvenida** a
  una banda sobre el contenido. No son navegación, y eran justamente lo que
  obligaba al menú a medir 20rem y a estar siempre abierto: sacarlos es lo que le
  permite estrecharse. Los seis enlaces llevan ahora icono, así que la franja sigue
  diciendo dónde estás.
- **El menú del panel deja de ocupar un cuarto de la pantalla**: `w-1/4` y `w-3/4`
  fijaban el ancho sin una sola media query, así que las tablas del CRM y de
  usuarias cedían ese espacio aunque no se estuviera navegando. Al contraer el
  menú, el área de trabajo lo recupera.
- **Contraste medido en lo nuevo**: enlaces del menú y saludo 8.16:1, frase
  motivacional 12.9:1, ambos por encima del 7:1 de AAA. La frase deja de ir sobre
  la imagen `bg2`, porque sobre una foto el contraste no se puede garantizar.
- Destinos táctiles de 48px en el selector de estado de ánimo, que antes eran
  botones pequeños en una rejilla fija de cuatro columnas.
- `Escape` cierra el desplegable del avatar y devuelve el foco al botón.

### Imágenes

#### Corregido
- **El avatar por defecto apuntaba a un archivo que nunca existió**: el `Header`
  guardaba `"/default-avatar.png"` cuando la usuaria no tenía avatar, y ese
  archivo no está en `public/`. Como la cadena es truthy, además anulaba el
  `|| "/FemCodersClubLogo.png"` del propio render: el fallback bueno estaba
  escrito y no se ejecutaba nunca. Toda usuaria sin avatar veía la imagen rota.
  Ahora se guarda `null` y decide el render, en un único sitio. `LoginForm`
  escribía la misma ruta fantasma en `sessionStorage` (clave que hoy no lee
  nadie); pasa a borrar la clave cuando no hay avatar.
- **`OptimizedImage` repetía indefinidamente cada petición fallida**: su `onError`
  se recuperaba escribiendo `imgElement.src` directamente en el DOM, y al
  siguiente render React devolvía el atributo a la ruta optimizada y se llevaba
  por delante el `onerror = null`. La imagen volvía a fallar en cada render, y
  el componente se rerenderiza con cada `resize`: por eso la consola mostraba
  decenas del mismo 404 en vez de uno. El fallo se recuerda ya en estado de
  React, así que la recuperación sobrevive a los renders; una `src` nueva vuelve
  a intentar su versión optimizada.

### Formularios y estilos

#### Corregido
- **Formulario de registro roto**: usaba clases de Tailwind que no tenían efecto
  (Tailwind está instalado pero su CSS nunca se importa en `main.tsx`). Reescrito
  con CSS propio (`RegisterForm.css`): campo de nombre visible, ojos de contraseña
  bien posicionados, anchura correcta, requisitos en rejilla de 2 columnas, y el
  formulario reorganizado en **2 columnas** (nombre+apellido, contraseña+repetir,
  teléfono+género) para no ser un scroll infinito. Responsive a 1 columna en móvil.
- **Formularios de contacto y Home**: estado de "Enviando…" (deshabilitan el botón,
  `aria-busy`) y mensaje de error visible (`role="alert"`) — antes el de Home solo
  hacía `console.error` y parecía colgarse.

#### Añadido
- **Consentimiento RGPD en Contacto y Home**: checkbox obligatorio de política de
  privacidad (abre el modal existente) antes de poder enviar. El registro ya lo tenía.
- Clases de formulario reutilizables en `index.css`: `.form-consent`, `.link-button`,
  `.form-error`, foco visible reforzado (WCAG AAA) y tokens `--color-success`/`--color-error`.

### Añadido
- **ProtectedRoute para el panel admin** (issue #11 / S4): componente que exige
  sesión con rol `admin` para acceder a `/admin/*`. Sin sesión → login; sin rol
  admin → welcome. La autorización real la impone el backend (guards de server#2);
  esta es la capa de UX. El login guarda ahora `userRole` en sessionStorage.

### Seguridad
- **`react-router-dom` 6.30.4 → 6.30.6**: cierra el open redirect con XSS
  (CVE-2026-53668). `resolveTo` tenía un atajo para URLs absolutas que dejaba
  pasar `//dominio.com` o `https:/dominio.com` como destino de `useNavigate` y
  `<Link>`; desde 6.30.6 todo destino se normaliza a ruta interna
  (`//evil.com` → `/evil.com`) y las rutas legítimas no cambian. Dependabot daba
  la alerta por «sin parche» porque el aviso se publicó antes que la versión.
- **`fast-uri` 3.1.5 → 3.1.7** (transitiva de `serve` → `ajv`): cierra cuatro
  avisos *high* de SSRF y confusión de host. Aquí `ajv` solo compila el esquema
  de configuración de `serve` al arrancar, así que la URL de una petición nunca
  llegaba al parser: es higiene de lockfile, no exposición cerrada.
- **`puppeteer` fuera de `devDependencies`**: arrastraba `extract-zip` 2.0.1
  (path traversal por symlink, **sin parche upstream**) y unos noventa paquetes
  más. No lo invocaba ningún script de `package.json` — su único uso vivía en
  `documentation/`, que no está versionado. Con él se va la entrada ya muerta
  `puppeteer: false` de `pnpm-workspace.yaml`.

  Las dos alertas *moderate* restantes de `react-router` no tienen parche en la
  rama v6 y no alcanzan a este código: la de hidratación SSR requiere Framework
  o Data Mode y aquí el router es declarativo (`BrowserRouter` + `Routes`), y la
  de open redirect por backslash requiere un destino de navegación que venga de
  fuera — no hay ninguno, todos los `navigate()` son literales y los `to={}`
  salen de listas internas. Detalle y criterio de reapertura en la issue #7.

### Cambiado
- **Export CSV/PDF del CRM** vía `fetch` con header `Authorization` (descarga por
  Blob) en vez de token en la query string — necesario desde que `/admin/*` exige
  Bearer token. Manejo de error con aviso a la usuaria.
- El saludo del panel usa el nombre de la sesión en vez de estar hardcodeado.

### Eliminado
- Ruta duplicada `/admin/comments` en el router (ya existe anidada bajo `/admin/*`,
  ahora protegida por el guard).
