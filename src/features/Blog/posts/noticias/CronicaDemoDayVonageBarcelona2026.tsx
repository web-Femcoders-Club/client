import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import PlantillaPost from "../../components/post/PlantillaPost";
import { ImagenPost, SeccionPost } from "../../components/post/PiezasPost";
import { articleSchema } from "../../components/articleSchema";
import { testimoniosDestacados } from "../../../../data/testimonios";

/*
 * Crónica del Demo Day del piloto con Vonage: viernes 11 de diciembre de 2026
 * en AI Campus Barcelona, con las participantes que no estaban en Barcelona
 * conectadas por Meet. El anuncio es /noticias/demo-day-vonage-barcelona-2026
 * y enlaza aquí.
 *
 * - Las fotos son de la tarde; ninguna lleva IA. La de grupo es la portada:
 *   los nombres de los certificados van difuminados, porque varias pidieron
 *   aparecer sin apellidos o sin identificarse en sus testimonios. Los
 *   certificados son simbólicos y el texto lo dice.
 * - La cita de Irina es la del comunicado de Vonage del 9 de diciembre,
 *   traducida; el original en inglés se enlaza.
 * - Los testimonios salen de src/data/testimonios.ts, con la firma que cada
 *   una autorizó. Aquí solo van las frases destacadas.
 * - Claudia no se nombra en el texto (ver el post del piloto).
 */

const RUTA = "/noticias/cronica-demo-day-vonage-barcelona-2026";
const WEB_AI_CAMPUS = "https://www.aicampus.barcelona/es";
const WEB_IRINA = "https://irina-ichim.com/";
const REPOSITORIOS = "https://github.com/femCodersClub-vonage-program";
const LEARNING_CENTER = "https://developer.vonage.com/en/learning-center";
const REGISTRO_VONAGE = "https://developer.vonage.com/en/events/register/femcoders-club";

const PRENSA = [
  {
    medio: "Vonage, comunicado oficial",
    url: "https://www.vonage.com/about-us/newsroom/press-releases/Vonage-Expands-Developer-Portal-with-Launch-of-New-Learning-Center/01add7ec-4a85-4f52-b46e-885f5fd6436b/",
  },
  {
    medio: "Business Wire",
    url: "https://www.businesswire.com/news/home/20261208387380/en/",
  },
  {
    medio: "Call Centre Helper",
    url: "https://www.callcentrehelper.com/vonage-learning-center-developers-279397.htm",
  },
  {
    medio: "NEWSnet Los Angeles",
    url: "https://losangeles.newsnetmedia.com/story/629052/vonage-expands-developer-portal-with-launch-of-new-learning-center/",
  },
];

/*
 * Dónde enlaza cada mentora: el LinkedIn que ya usamos en otros posts y en los
 * README de los repos; Irina, su web. Todas dieron permiso. Sin enlace, el
 * nombre sale sin él.
 */
const WEB_MENTORAS: Record<string, string> = {
  "Gabriela Bustamante": "https://www.linkedin.com/in/gabriela-bustamante-/",
  "Elvia Benedith": "https://www.linkedin.com/in/elvia-benedith/",
  "Irina Ichim": WEB_IRINA,
};

const Mentora: React.FC<{ nombre: string }> = ({ nombre }) => {
  const web = WEB_MENTORAS[nombre];
  return web ? (
    <a href={web} target="_blank" rel="noopener noreferrer">
      {nombre}
    </a>
  ) : (
    <>{nombre}</>
  );
};

// Mentoras: las mismas que en el anuncio del Demo Day y en el post de los equipos.
const PROYECTOS = [
  {
    nombre: "Recepcionista virtual de voz para restaurantes",
    mentora: "Gabriela Bustamante",
    repositorio: "restaurant-receptionist",
  },
  {
    nombre: "Asistente de atención al cliente para tiendas de moda",
    mentora: "Elvia Benedith",
    repositorio: "customer-support-logistics",
  },
  {
    nombre: "Peephole: visitas inmobiliarias seguras",
    mentora: "Irina Ichim",
    repositorio: "secure-property-viewing",
  },
  {
    nombre: "Asistencia por vídeo para averías del hogar",
    mentora: "Mariellys Soto",
    repositorio: "homefix-connect",
  },
];

const TESTIMONIOS = testimoniosDestacados(["violeta", "kat-leverton", "gabriela-bustamante"]);

const DESCRIPCION =
  "Así fue el Demo Day con el que cerramos nuestro primer piloto con Vonage: cuatro proyectos, una demo en directo, certificados y muchas risas.";

const CronicaDemoDayVonageBarcelona2026: React.FC = () => (
  <>
    <Helmet>
      <title>Así fue el Demo Day del piloto con Vonage | FemCoders Club</title>
      <meta
        name="description"
        content="Así fue el Demo Day con el que cerramos nuestro primer piloto con Vonage: cuatro proyectos, una demo en directo, certificados y muchas risas."
      />
      <meta
        name="keywords"
        content="Demo Day Vonage, programa piloto Vonage, APIs de Vonage, Vonage Learning Center, AI Campus Barcelona, mujeres en tecnología, mentoría tecnológica, FemCoders Club"
      />
      <link rel="canonical" href="https://www.femcodersclub.com/noticias/cronica-demo-day-vonage-barcelona-2026" />

      <meta property="og:type" content="article" />
      <meta property="og:title" content="Así fue el Demo Day del piloto con Vonage" />
      <meta
        property="og:description"
        content="Cuatro proyectos, una demo en directo, certificados y muchas risas: así fue la tarde con la que cerramos seis semanas de código y comunidad."
      />
      <meta property="og:url" content="https://www.femcodersclub.com/noticias/cronica-demo-day-vonage-barcelona-2026" />
      <meta
        property="og:image"
        content="https://www.femcodersclub.com/assets/noticias/cronica-demo-day-vonage-barcelona-2026.jpg"
      />
      <meta
        property="og:image:alt"
        content="Las participantes y mentoras del programa piloto, con gorras rosas, sonríen enseñando sus certificados en el Demo Day en AI Campus Barcelona"
      />
      <meta property="og:site_name" content="FemCoders Club" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Así fue el Demo Day del piloto con Vonage" />
      <meta
        name="twitter:description"
        content="Cuatro proyectos, una demo en directo, certificados y muchas risas: así fue la tarde con la que cerramos seis semanas de código y comunidad."
      />
      <meta
        name="twitter:image"
        content="https://www.femcodersclub.com/assets/noticias/cronica-demo-day-vonage-barcelona-2026.jpg"
      />

      <meta property="article:published_time" content="2026-12-16T12:00:00Z" />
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
            headline: "Demo Day: así cerramos nuestro primer programa piloto con Vonage",
            description: DESCRIPCION,
            image: "/assets/noticias/cronica-demo-day-vonage-barcelona-2026.jpg",
            datePublished: "2026-12-16T12:00:00Z",
            about: {
              "@type": "Event",
              name: "Demo Day: Construyendo con Vonage",
              startDate: "2026-12-11T18:00:00+01:00",
              endDate: "2026-12-11T21:00:00+01:00",
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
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
            },
            keywords: ["Demo Day Vonage", "programa piloto Vonage", "Vonage Learning Center", "AI Campus Barcelona", "FemCoders Club"],
          })
        )}
      </script>
    </Helmet>

    <PlantillaPost
      ruta={RUTA}
      titulo="Demo Day: así cerramos nuestro primer programa piloto con Vonage"
      autora={{ nombre: "FemCoders Club", rol: "Comunidad de mujeres en tecnología" }}
      idComentarios={64}
      entradilla={
        <>
          <p>
            El viernes 11 de diciembre celebramos en{" "}
            <a href={WEB_AI_CAMPUS} target="_blank" rel="noopener noreferrer">
              AI Campus Barcelona
            </a>{" "}
            el Demo Day con el que cerramos nuestro primer programa piloto con Vonage. Durante seis
            semanas, cuatro equipos de la comunidad, cada uno con una mentora como{" "}
            <em>tech lead</em>, han desarrollado aplicaciones con las APIs de Vonage, y esa tarde
            las presentaron ante todas las personas que nos acompañaron. Hubo demos, una de ellas
            en directo, picoteo, certificados simbólicos, gorras para las participantes y muy buen
            ambiente.
          </p>
          <p>
            En esta crónica os contamos cómo fue la tarde, qué construyeron los equipos y dónde
            podéis ver su código. Si os apetece aprender con las mismas herramientas, al final
            encontraréis el Learning Center de Vonage, abierto a todo el mundo, y los créditos de
            API que tenéis por formar parte de la comunidad.
          </p>
          <p>
            La semana llegó, además, con otra alegría: Vonage incluyó las palabras de nuestra
            cofundadora{" "}
            <a href={WEB_IRINA} target="_blank" rel="noopener noreferrer">
              Irina Ichim
            </a>{" "}
            sobre el piloto en el comunicado con el que presentó su nuevo
            Learning Center.
          </p>
        </>
      }
    >
      <SeccionPost titulo="Una tarde para celebrarlo juntas" id="la-tarde">
        <p>
          Nos daba un poquito de pena llegar al final, y por eso quisimos que la despedida se
          pareciera a lo que han sido estas semanas: trabajo compartido, mucha conversación y ganas
          de seguir haciendo cosas juntas. Como no todas las participantes viven en Barcelona, el
          Demo Day fue a la vez presencial y en línea: desde AI Campus abrimos una sesión de Meet
          para que las compañeras que no podían venir vivieran la tarde con nosotras en directo.
        </p>
        <p>
          Las participantes fueron las protagonistas. Contaron cómo se habían sentido durante el
          programa y nos hablaron de sus proyectos, y después los mostramos los cuatro, uno detrás
          de otro. Hasta nos animamos con una demo en directo, para ver una de las aplicaciones
          funcionando delante de todas.
        </p>
        <ImagenPost
          src="/assets/noticias/cronica-demo-day-vonage-2026-demo-en-directo.jpg"
          alt="Elvia Benedith, mentora del programa, explica sonriente delante de la pantalla donde se proyecta el asistente de atención al cliente que desarrolló su equipo con las APIs de Vonage"
          pie="Elvia Benedith presenta el asistente de atención al cliente de su equipo."
        />
        <p>
          Lucinda Abberley, Global Community Manager de Developer Relations en Vonage, nos dedicó
          un mensaje precioso: se grabó un vídeo para nosotras y lo vimos todas juntas en la sala.
          Ha estado pendiente de nosotras durante todo el programa, y nos hizo mucha ilusión
          escucharla también en la despedida.
        </p>
        <ImagenPost
          src="/assets/noticias/cronica-demo-day-vonage-2026-mensaje-lucinda.jpg"
          alt="Lucinda Abberley, de Vonage, aparece en la pantalla de la sala de AI Campus Barcelona durante su mensaje a las participantes del programa piloto"
          pie="El mensaje en vídeo que nos grabó Lucinda Abberley, de Vonage."
        />
        <p>
          Llegó después el momento de entregar a cada una un certificado simbólico, como recuerdo
          de lo que han construido estas semanas, y unas gorras rosas que enseguida pasaron de
          mano en mano. Y entre el picoteo, las conversaciones y las fotos, nos reímos
          muchísimo.
        </p>
        <ImagenPost
          src="/assets/noticias/cronica-demo-day-vonage-2026-gorras.jpg"
          alt="Cuatro participantes ríen alrededor de una mesa mientras se prueban y se pasan las gorras rosas del Demo Day"
          pie="Las gorras rosas, recién repartidas."
        />
      </SeccionPost>

      <SeccionPost titulo="Lo que se llevan las participantes" id="testimonios">
        <p>
          Estos días hemos pedido a las participantes y mentoras que nos contaran cómo habían
          vivido el programa. Os dejamos tres de sus respuestas, que dicen mejor que nosotras lo
          que han sido estas semanas.
        </p>
        {TESTIMONIOS.map((t) => (
          <blockquote key={t.id}>
            <p>«{t.destacado}»</p>
            <p>
              {t.firma ? `${t.firma}, ` : ""}
              {t.rol.charAt(0).toLowerCase() + t.rol.slice(1)}
            </p>
          </blockquote>
        ))}
      </SeccionPost>

      <SeccionPost titulo="Los cuatro proyectos, con su código en GitHub" id="proyectos">
        <p>
          Cada equipo partió de una situación cotidiana para pensar cómo la voz, los mensajes, la
          verificación y el vídeo pueden ahorrar tiempo y dar confianza a las personas implicadas.
          Si queréis conocerlos con más detalle, con las APIs que usa cada uno, os los presentamos
          en <Link to="/noticias/demo-day-vonage-barcelona-2026">el anuncio del Demo Day</Link>. El
          código está en{" "}
          <a href={REPOSITORIOS} target="_blank" rel="noopener noreferrer">
            la organización del programa en GitHub
          </a>
          , por si os apetece echarle un vistazo o aprender de cómo lo han resuelto:
        </p>
        <ul>
          {PROYECTOS.map((p) => (
            <li key={p.repositorio}>
              <a href={`${REPOSITORIOS}/${p.repositorio}`} target="_blank" rel="noopener noreferrer">
                {p.nombre}
              </a>
              , con <Mentora nombre={p.mentora} /> como mentora.
            </li>
          ))}
        </ul>
        <p>
          Y si queréis ver cómo empezó todo, en{" "}
          <Link to="/noticias/vonage-community-partnership-program">
            nuestra entrada en el Vonage Community Partnership Program
          </Link>{" "}
          contamos de dónde nace la colaboración, en{" "}
          <Link to="/noticias/proyecto-piloto-apis-vonage">la presentación del programa piloto</Link>{" "}
          cómo lo planteamos, y en{" "}
          <Link to="/noticias/piloto-vonage-cuatro-proyectos">
            Construimos juntas: el piloto con Vonage
          </Link>{" "}
          os presentamos a los equipos.
        </p>
      </SeccionPost>

      <SeccionPost titulo="El piloto, en el comunicado del Learning Center de Vonage" id="learning-center">
        <p>
          El 9 de diciembre, Vonage presentó su nuevo Learning Center, con once itinerarios de
          aprendizaje que llevan de los primeros pasos con sus APIs a una aplicación que funciona,
          y que terminan con un certificado que se puede descargar o compartir en LinkedIn. En el
          comunicado oficial incluyó las palabras de{" "}
          <a href={WEB_IRINA} target="_blank" rel="noopener noreferrer">
            Irina Ichim
          </a>
          , cofundadora y Tech Lead de FemCoders Club, sobre lo que han aportado esos itinerarios
          al programa piloto:
        </p>
        <blockquote>
          <p>
            «Cuando lideras una comunidad tecnológica y mentorizas a otras personas
            desarrolladoras, valoras que una empresa no solo te dé acceso a sus herramientas, sino
            que comparta también el criterio que necesitas para usarlas bien. Por eso los{" "}
            <em>learning paths</em> de Vonage han sido tan importantes para nuestro programa piloto
            en FemCoders Club. […] Al final, una API conecta sistemas, pero su impacto real está en
            los problemas cotidianos que resuelve entre personas. Para eso trabajamos en FemCoders
            Club: para que cada vez más mujeres pasen de estudiar tecnología a construir las
            soluciones que otras personas necesitan».
          </p>
          <p>
            <a href={WEB_IRINA} target="_blank" rel="noopener noreferrer">
              Irina Ichim
            </a>
            , cofundadora y Tech Lead de FemCoders Club
          </p>
        </blockquote>
        <p>
          Nos hace mucha ilusión que una experiencia nacida dentro de la comunidad llegue también a
          medios internacionales. Estos son los sitios donde podéis leer el comunicado completo, en
          inglés:
        </p>
        <ul>
          {PRENSA.map(({ medio, url }) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noopener noreferrer">
                {medio}
              </a>
            </li>
          ))}
        </ul>
      </SeccionPost>

      <SeccionPost titulo="Para aprender con las mismas herramientas" id="aprende">
        <p>
          Si os pica la curiosidad por descubrir qué podéis construir con las APIs de Vonage, os
          animamos a explorar{" "}
          <a href={LEARNING_CENTER} target="_blank" rel="noopener noreferrer">
            el Vonage Learning Center
          </a>
          . Está abierto a todo el mundo, sus itinerarios son prácticos y al completarlos se recibe
          un certificado.
        </p>
        <p>
          Además, por formar parte de la comunidad podéis acceder a créditos de API para vuestros
          propios proyectos. Encontraréis el código promocional en vuestra página de bienvenida,
          una vez que os <Link to="/register">registréis en FemCoders Club</Link> o{" "}
          <Link to="/login">iniciéis sesión</Link>, y podréis usarlo al crear vuestra cuenta de
          Vonage desde{" "}
          <a href={REGISTRO_VONAGE} target="_blank" rel="noopener noreferrer">
            el registro de Vonage para FemCoders Club
          </a>
          . Si necesitáis ayuda o tenéis alguna duda por el camino, estamos por aquí.
        </p>
      </SeccionPost>

      <SeccionPost titulo="¿Habrá más proyectos?" id="proximos-proyectos">
        <p>
          Fue una de las preguntas que más se repitieron esa tarde, y nos encantó escucharla. Os
          contamos lo mismo que allí: estamos preparando nuevos proyectos para el año que viene.
        </p>
        <p>
          Si os apetece participar en los próximos proyectos de la comunidad,{" "}
          <Link to="/register">registraos en FemCoders Club</Link> y apuntaos a la lista de espera
          desde vuestra página de bienvenida. Si ya tenéis cuenta,{" "}
          <Link to="/login">iniciad sesión</Link> y la encontraréis allí. Así os enteraréis antes
          que nadie cuando abramos el siguiente.
        </p>
      </SeccionPost>

      <SeccionPost titulo="Gracias" id="agradecimientos">
        <p>
          Gracias al equipo de Vonage por todos los recursos y las sesiones técnicas que ha
          compartido con nosotras, y muy especialmente a Lucinda Abberley, por confiar en FemCoders
          Club y por estar tan pendiente de nosotras durante todo el programa. Gracias también a
          AI Campus Barcelona por acogernos una vez más, como hizo en{" "}
          <Link to="/noticias/tercer-aniversario-femcoders-club">nuestro tercer aniversario</Link>.
        </p>
        <p>
          A las mentoras, <Mentora nombre="Gabriela Bustamante" />,{" "}
          <Mentora nombre="Elvia Benedith" />, <Mentora nombre="Mariellys Soto" /> e{" "}
          <Mentora nombre="Irina Ichim" />, gracias
          por acompañar a vuestros equipos semana a semana. Y a todas las participantes: ¡qué gusto
          haber compartido esta experiencia con vosotras! Nos encanta ver cómo, cuando nos juntamos
          para hacer tecnología, también surgen nuevas amistades y ganas de seguir haciendo cosas
          juntas. 💜
        </p>
      </SeccionPost>
    </PlantillaPost>
  </>
);

export default CronicaDemoDayVonageBarcelona2026;
