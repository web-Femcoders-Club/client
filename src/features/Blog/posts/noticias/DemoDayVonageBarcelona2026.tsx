import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import PlantillaPost from "../../components/post/PlantillaPost";
import { SeccionPost } from "../../components/post/PiezasPost";
import { articleSchema } from "../../components/articleSchema";

/*
 * Anuncio del Demo Day del piloto con Vonage: viernes 11 de diciembre de 2026,
 * de 18:00 a 21:00, en AI Campus Barcelona. La inscripción la lleva AI Campus
 * en su web; el evento está en la base de datos como
 * `demo-day-vonage-2026-12-11` (source manual).
 *
 * - Los nombres de los proyectos son los del evento de AI Campus y de LinkedIn,
 *   para que quien llegue desde allí los reconozca.
 * - Las participantes no se repiten aquí: ya se presentan, con sus permisos,
 *   en /noticias/piloto-vonage-cuatro-proyectos, y este post enlaza a ese.
 * - La portada es el cartel de AI Campus con los laterales prolongados para
 *   llegar a 1200x630; no lleva IA.
 *
 * El evento ya se celebró: el aviso del principio enlaza a la crónica
 * (/noticias/cronica-demo-day-vonage-barcelona-2026) y og:description y
 * twitter:description, que es lo que leen los bots sin JS, van en pasado. El
 * resto se queda como se publicó.
 */

const RUTA = "/noticias/demo-day-vonage-barcelona-2026";
const INSCRIPCION = "https://www.aicampus.barcelona/es/program/demo-day-construyendo-con-vonage-2026-12-11";
const REPOSITORIOS = "https://github.com/femCodersClub-vonage-program";
const LEARNING_CENTER = "https://developer.vonage.com/en/learning-center";
const WEB_AI_CAMPUS = "https://www.aicampus.barcelona/es";

const PROYECTOS = [
  {
    nombre: "Recepcionista virtual de voz para restaurantes",
    descripcion:
      "Cuando el personal está ocupado atendiendo las mesas, el teléfono sigue sonando. Este equipo ha desarrollado una propuesta que atiende la llamada, comprueba la disponibilidad y envía la confirmación de la reserva por mensaje.",
    apis: "Voice y Messages",
    mentora: "Gabriela Bustamante",
    repositorio: "restaurant-receptionist",
  },
  {
    nombre: "Asistente de atención al cliente para tiendas de moda",
    descripcion:
      "Una incidencia con un pedido se resuelve mejor cuando todas las partes tienen la misma información. La propuesta conecta a quien compra, al equipo de atención y al transporte, verifica la identidad de quien escribe y permite pasar la consulta a una videollamada cuando hace falta verla.",
    apis: "Verify, Messages, Voice y Video",
    mentora: "Elvia Benedith",
    repositorio: "customer-support-logistics",
  },
  {
    nombre: "Visitas inmobiliarias seguras",
    descripcion:
      "Buscar piso por internet supone confiar en personas a las que todavía no conoces. Este equipo ha trabajado en una aplicación que verifica tanto a la agencia como a la persona interesada, permite hacer la visita en directo por vídeo y envía confirmaciones y recordatorios.",
    apis: "Verify, Video, Messages y Voice",
    mentora: "Irina Ichim",
    repositorio: "secure-property-viewing",
  },
  {
    nombre: "Asistencia por vídeo para averías del hogar",
    descripcion:
      "Explicar una avería por teléfono no siempre es sencillo, y verla ayuda a entenderla. La propuesta reúne en una videollamada a la persona inquilina, a la propietaria y al equipo técnico, con avisos y seguimiento de la incidencia para preparar la reparación.",
    apis: "Video, Voice y Messages",
    mentora: "Mariellys Soto",
    repositorio: "homefix-connect",
  },
];

const AGENDA = [
  { hora: "18:00 a 18:30", que: "Apertura de puertas y recepción." },
  { hora: "18:30 a 18:45", que: "Bienvenida de FemCoders Club y Vonage." },
  { hora: "18:45 a 19:45", que: "Presentación de los cuatro proyectos." },
  { hora: "19:45 a 20:00", que: "Turno de preguntas." },
  { hora: "20:00 a 21:00", que: "Networking y celebración." },
];

/*
 * Las preguntas frecuentes se pintan y se declaran como FAQPage desde la misma
 * lista, para que el texto visible y el de los datos estructurados no puedan
 * separarse. Cada respuesta se sostiene sola y solo dice lo que ya cuenta el
 * post.
 */
const PREGUNTAS = [
  {
    pregunta: "¿Qué es el Demo Day de FemCoders Club y Vonage?",
    respuesta:
      "Es el encuentro de cierre del programa piloto de FemCoders Club con Vonage. El viernes 11 de diciembre de 2026, en AI Campus Barcelona, cuatro equipos presentan las aplicaciones que han desarrollado durante seis semanas con las APIs de Vonage, acompañados por mentoras de la comunidad.",
  },
  {
    pregunta: "¿Cuándo y dónde es el Demo Day?",
    respuesta:
      "El viernes 11 de diciembre de 2026, de 18:00 a 21:00, en AI Campus Barcelona: Carrer de Jesús, 3, 08012 Barcelona.",
  },
  {
    pregunta: "¿Es gratuito el Demo Day?",
    respuesta:
      "Sí. La entrada es gratuita y requiere inscripción previa en la página del evento de AI Campus Barcelona.",
  },
  {
    pregunta: "¿Hace falta formar parte de FemCoders Club para asistir?",
    respuesta:
      "No. El encuentro está abierto a cualquier persona interesada en la tecnología y el desarrollo de software.",
  },
  {
    pregunta: "¿Qué proyectos se presentan en el Demo Day?",
    respuesta:
      "Una recepcionista virtual de voz para restaurantes, un asistente de atención al cliente para tiendas de moda, una aplicación para hacer visitas inmobiliarias de forma segura y una herramienta de asistencia por vídeo para averías del hogar. Utilizan las APIs Voice, Video, Messages y Verify de Vonage.",
  },
  {
    pregunta: "¿Cómo puedo participar en los próximos proyectos de FemCoders Club?",
    respuesta:
      "Registrándote en la web de FemCoders Club y apuntándote a la lista de espera desde tu página de bienvenida. Si ya tienes cuenta, la encontrarás al iniciar sesión.",
  },
];

const DemoDayVonageBarcelona2026: React.FC = () => (
  <>
    <Helmet>
      <title>Demo Day Barcelona 2026 con Vonage | FemCoders Club</title>
      <meta
        name="description"
        content="El 11 de diciembre, cuatro equipos de FemCoders Club presentan en AI Campus Barcelona las aplicaciones que han creado con las APIs de Vonage. Entrada gratuita."
      />
      <meta
        name="keywords"
        content="Demo Day Barcelona 2026, Demo Day Vonage, APIs de Vonage, programa piloto Vonage, AI Campus Barcelona, eventos tecnológicos en Barcelona, mujeres en tecnología, mentoría tecnológica, FemCoders Club"
      />
      <link rel="canonical" href="https://www.femcodersclub.com/noticias/demo-day-vonage-barcelona-2026" />

      <meta property="og:type" content="article" />
      <meta property="og:title" content="Demo Day: Construyendo con Vonage" />
      <meta
        property="og:description"
        content="El 11 de diciembre, cuatro equipos de FemCoders Club presentaron en AI Campus Barcelona lo que han construido con Vonage. Te lo contamos en la crónica."
      />
      <meta property="og:url" content="https://www.femcodersclub.com/noticias/demo-day-vonage-barcelona-2026" />
      <meta
        property="og:image"
        content="https://www.femcodersclub.com/assets/noticias/demo-day-vonage-barcelona-2026.jpg"
      />
      <meta
        property="og:image:alt"
        content="Cartel del Demo Day: Construyendo con Vonage, el viernes 11 de diciembre a las 18:00 en AI Campus Barcelona, con los logotipos de FemCoders Club y Vonage"
      />
      <meta property="og:site_name" content="FemCoders Club" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Demo Day: Construyendo con Vonage" />
      <meta
        name="twitter:description"
        content="El 11 de diciembre, cuatro equipos de FemCoders Club presentaron en AI Campus Barcelona lo que han construido con Vonage. Te lo contamos en la crónica."
      />
      <meta
        name="twitter:image"
        content="https://www.femcodersclub.com/assets/noticias/demo-day-vonage-barcelona-2026.jpg"
      />

      <meta property="article:published_time" content="2026-12-02T20:00:00Z" />
      <meta property="article:author" content="FemCoders Club" />
      <meta property="article:section" content="Noticias" />
      <meta property="article:tag" content="Vonage" />
      <meta property="article:tag" content="Programa piloto" />
      <meta property="article:tag" content="Eventos" />
      <meta property="article:tag" content="Mujeres en Tech" />

      <meta name="robots" content="index, follow" />

      <script type="application/ld+json">
        {JSON.stringify(
          articleSchema({
            type: "NewsArticle",
            path: RUTA,
            headline: "Demo Day: cuatro equipos de FemCoders Club presentan lo que han construido con Vonage",
            description:
              "El 11 de diciembre, cuatro equipos de FemCoders Club presentan en AI Campus Barcelona las aplicaciones que han creado con las APIs de Vonage. Entrada gratuita.",
            image: "/assets/noticias/demo-day-vonage-barcelona-2026.jpg",
            datePublished: "2026-12-02T20:00:00Z",
            about: {
              "@type": "Event",
              name: "Demo Day: Construyendo con Vonage",
              description:
                "Cierre del programa piloto de FemCoders Club con Vonage: cuatro equipos presentan las aplicaciones que han desarrollado con las APIs de Vonage.",
              startDate: "2026-12-11T18:00:00+01:00",
              endDate: "2026-12-11T21:00:00+01:00",
              eventStatus: "https://schema.org/EventScheduled",
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              image: "https://www.femcodersclub.com/assets/eventos2026/demo-day-construyendo-con-vonage-2026-12-11.jpg",
              url: INSCRIPCION,
              location: {
                "@type": "Place",
                name: "AI Campus Barcelona",
                url: "https://www.aicampus.barcelona/es",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Carrer de Jesús 3",
                  postalCode: "08012",
                  addressLocality: "Barcelona",
                  addressCountry: "ES",
                },
              },
              organizer: { "@type": "Organization", name: "FemCoders Club", url: "https://www.femcodersclub.com" },
              sponsor: { "@type": "Organization", name: "Vonage", url: "https://www.vonage.com" },
              offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "EUR",
                availability: "https://schema.org/InStock",
                url: INSCRIPCION,
              },
              isAccessibleForFree: true,
            },
            keywords: ["Demo Day Barcelona 2026", "APIs de Vonage", "programa piloto Vonage", "AI Campus Barcelona", "FemCoders Club"],
          })
        )}
      </script>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: PREGUNTAS.map(({ pregunta, respuesta }) => ({
            "@type": "Question",
            name: pregunta,
            acceptedAnswer: { "@type": "Answer", text: respuesta },
          })),
        })}
      </script>
    </Helmet>

    <PlantillaPost
      ruta={RUTA}
      titulo="Demo Day: cuatro equipos de FemCoders Club presentan lo que han construido con Vonage"
      autora={{ nombre: "FemCoders Club", rol: "Comunidad de mujeres en tecnología" }}
      idComentarios={63}
      entradilla={
        <>
          <p>
            <strong>El Demo Day ya se celebró.</strong> Te contamos cómo fue la tarde, con fotos y
            con lo que nos han contado las participantes, en{" "}
            <Link to="/noticias/cronica-demo-day-vonage-barcelona-2026">
              la crónica del Demo Day
            </Link>
            .
          </p>
          <p>
            El viernes 11 de diciembre de 2026 celebramos en{" "}
            <a href={WEB_AI_CAMPUS} target="_blank" rel="noopener noreferrer">
              AI Campus Barcelona
            </a>{" "}
            el{" "}
            <strong>Demo Day: Construyendo con Vonage</strong>, la tarde con la que cerramos nuestro
            programa piloto con Vonage. Después de seis semanas de aprendizaje, mentoría y trabajo
            en equipo, las participantes presentarán las aplicaciones que han desarrollado con las
            APIs de Vonage.
          </p>
          <p>
            Si te apetece ver cómo una idea se convierte en una aplicación que atiende llamadas,
            envía mensajes, verifica identidades o reúne a varias personas en una videollamada, es
            una buena ocasión para conocerlo de la mano de quienes la han construido. La entrada es
            gratuita, con inscripción previa, y el encuentro está abierto a cualquier persona
            interesada en la tecnología.
          </p>
        </>
      }
    >
      <SeccionPost titulo="De la formación a una aplicación en equipo" id="programa">
        <p>
          <Link to="/noticias/proyecto-piloto-apis-vonage">El programa piloto</Link> nació de
          nuestra participación en el{" "}
          <Link to="/noticias/vonage-community-partnership-program">
            Vonage Community Partnership Program
          </Link>
          . Queríamos aprender construyendo: primero con los{" "}
          <a href={LEARNING_CENTER} target="_blank" rel="noopener noreferrer">
            <em>learning paths</em> del Vonage Learning Center
          </a>
          , que terminan con un certificado, y después desarrollando en equipo una aplicación con
          sus APIs.
        </p>
        <p>
          Durante estas semanas, cuatro equipos han trabajado en remoto, cada uno con una mentora de
          la comunidad como <em>tech lead</em>. También han contado con el apoyo del equipo de
          Vonage, en sesiones online con las personas que trabajan en cada API. Así han explorado
          las herramientas, han tomado decisiones técnicas y han resuelto los retos que aparecen
          cuando una aplicación pasa de la idea al código.
        </p>
        <p>
          Si quieres conocer a las participantes y cómo arrancó todo, te las presentamos en{" "}
          <Link to="/noticias/piloto-vonage-cuatro-proyectos">
            Construimos juntas: el piloto con Vonage
          </Link>
          .
        </p>
      </SeccionPost>

      <SeccionPost titulo="Cuatro proyectos que parten de situaciones cotidianas" id="proyectos">
        <p>
          ¿Qué tienen en común un restaurante, una tienda de moda, una visita a un piso y una avería
          en casa? Son los escenarios de los que partieron los equipos para pensar cómo la voz, los
          mensajes y el vídeo pueden ahorrar tiempo y dar confianza a las personas implicadas. El
          código de los cuatro proyectos es público, en{" "}
          <a href={REPOSITORIOS} target="_blank" rel="noopener noreferrer">
            la organización del programa en GitHub
          </a>
          , así que puedes echarle un vistazo antes del Demo Day.
        </p>
        {PROYECTOS.map((p) => (
          <div key={p.repositorio}>
            <h3>{p.nombre}</h3>
            <p>{p.descripcion}</p>
            <p>
              Con {p.mentora} como mentora y las APIs {p.apis} de Vonage.
            </p>
            <p>
              <a href={`${REPOSITORIOS}/${p.repositorio}`} target="_blank" rel="noopener noreferrer">
                Ver el proyecto {p.nombre} en GitHub
              </a>
            </p>
          </div>
        ))}
      </SeccionPost>

      <SeccionPost titulo="Una tarde para celebrarlo en comunidad" id="encuentro">
        <p>
          Además de ver las demos, escucharemos a los equipos contar los retos técnicos que se han
          encontrado y cómo han aplicado lo aprendido durante el programa. Será también el momento
          de reconocer el tiempo y la dedicación que han puesto las participantes y sus mentoras.
        </p>
        <p>
          Nos gustaría que fuera una tarde tranquila y cercana, con tiempo para conversar, hacer
          networking, picar algo y alguna sorpresa. Si es la primera vez que vienes a un encuentro
          de FemCoders Club, es una buena ocasión para conocer la comunidad y los proyectos que
          vendrán. Los próximos encuentros los encontrarás en nuestra{" "}
          <Link to="/eventos">página de eventos</Link>.
        </p>
      </SeccionPost>

      <SeccionPost titulo="Agenda" id="agenda">
        <ul>
          {AGENDA.map(({ hora, que }) => (
            <li key={hora}>
              <strong>{hora}.</strong> {que}
            </li>
          ))}
        </ul>
      </SeccionPost>

      <SeccionPost titulo="Información e inscripciones" id="inscripciones">
        <ul>
          <li>
            <strong>Cuándo:</strong> viernes 11 de diciembre de 2026, de 18:00 a 21:00.
          </li>
          <li>
            <strong>Dónde:</strong> AI Campus Barcelona, Carrer de Jesús, 3, 08012 Barcelona.
          </li>
          <li>
            <strong>Precio:</strong> gratuito, con inscripción previa.
          </li>
          <li>
            <strong>Organiza:</strong> FemCoders Club, en colaboración con Vonage.
          </li>
        </ul>
        <p>La inscripción se hace en la página del evento, en la web de AI Campus Barcelona.</p>
        <p>
          <a href={INSCRIPCION} className="fc-boton" target="_blank" rel="noopener noreferrer">
            Inscribirme en AI Campus Barcelona
          </a>
        </p>
      </SeccionPost>

      <SeccionPost titulo="Preguntas frecuentes" id="preguntas">
        {PREGUNTAS.map(({ pregunta, respuesta }) => (
          <React.Fragment key={pregunta}>
            <h3>{pregunta}</h3>
            <p>{respuesta}</p>
          </React.Fragment>
        ))}
      </SeccionPost>

      <SeccionPost titulo="Seguimos construyendo juntas" id="agradecimientos">
        <p>
          Este Demo Day cierra la primera edición del programa piloto, y nos gustaría que fuera el
          comienzo de muchos más proyectos: aprender con tecnologías que se usan en aplicaciones
          reales, en equipo y con empresas que apuestan por la comunidad.
        </p>
        <p>
          Gracias a las participantes por todo lo que habéis puesto en vuestros proyectos, y a las
          mentoras y al equipo de apoyo por acompañarlos semana a semana. Gracias a Vonage por hacer
          posible el programa, y en especial a Lucinda Abberley, Global Community Manager de
          Developer Relations en Vonage, por su cercanía durante todo el camino. Y gracias a AI
          Campus Barcelona por abrirnos de nuevo sus puertas, como hizo en{" "}
          <Link to="/noticias/tercer-aniversario-femcoders-club">nuestro tercer aniversario</Link>.
        </p>
        <p>
          Si te gustaría participar en los próximos proyectos de la comunidad,{" "}
          <Link to="/register">regístrate en FemCoders Club</Link> y apúntate a la lista de espera
          desde tu página de bienvenida. Si ya tienes cuenta, <Link to="/login">inicia sesión</Link>{" "}
          y la encontrarás allí.
        </p>
        <p>¡Nos vemos el 11 de diciembre en AI Campus Barcelona! 💜</p>
      </SeccionPost>
    </PlantillaPost>
  </>
);

export default DemoDayVonageBarcelona2026;
