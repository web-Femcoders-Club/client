import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import PlantillaPost from "../../components/post/PlantillaPost";
import { ImagenPost, SeccionPost } from "../../components/post/PiezasPost";
import { articleSchema } from "../../components/articleSchema";

/*
 * Crónica del tercer aniversario: «Mujeres, talento e IA», 20 de noviembre de
 * 2026 en AI Campus Barcelona, con Vonage. Las dos charlas son vídeos del
 * canal de AI Campus Barcelona: van con youtube-nocookie para que YouTube no
 * deje cookies hasta que alguien pulse el vídeo.
 *
 * Las fotos son las de la galería de la portada (home-images): no se copian a
 * noticias/ para no tener el mismo archivo dos veces.
 */

const RUTA = "/noticias/tercer-aniversario-femcoders-club";
const WEB_AI_CAMPUS = "https://www.aicampus.barcelona/es";
const CANAL_AI_CAMPUS = "https://www.youtube.com/@aicampusbarcelona";
const LINKEDIN_VIRGINIA = "https://www.linkedin.com/in/virginia-carreras-smart-equality/";
const LINKEDIN_ANNA = "https://www.linkedin.com/in/tsolakouanna/";
const WEB_IRINA = "https://irina-ichim.com/";

const TercerAniversarioFemCodersClub: React.FC = () => (
  <>
    <Helmet>
      <title>Tercer aniversario: mujeres, talento e IA | FemCoders Club</title>
      <meta
        name="description"
        content="Celebramos tres años de FemCoders Club en AI Campus Barcelona, con Vonage. Recupera las charlas de Virginia Carreras y Anna Tsolakou sobre mujeres, talento e IA."
      />
      <meta
        name="keywords"
        content="FemCoders Club, aniversario, tercer aniversario, mujeres en tecnología, inteligencia artificial, sesgos de género, DevRel, Vonage, AI Campus Barcelona, eventos tech Barcelona"
      />
      <link rel="canonical" href="https://www.femcodersclub.com/noticias/tercer-aniversario-femcoders-club" />

      <meta property="og:type" content="article" />
      <meta property="og:title" content="Tercer aniversario: mujeres, talento e IA" />
      <meta
        property="og:description"
        content="Celebramos tres años de FemCoders Club en AI Campus Barcelona, con Vonage. Recupera las charlas de Virginia Carreras y Anna Tsolakou sobre mujeres, talento e IA."
      />
      <meta property="og:url" content="https://www.femcodersclub.com/noticias/tercer-aniversario-femcoders-club" />
      <meta
        property="og:image"
        content="https://www.femcodersclub.com/assets/home-images/mujeres-talento-e-ia-women-talent-and-ai-2026-11-20-060.jpg"
      />
      <meta
        property="og:image:alt"
        content="Decenas de mujeres sonríen y levantan los brazos en la sala de AI Campus Barcelona durante la celebración del tercer aniversario de FemCoders Club"
      />
      <meta property="og:site_name" content="FemCoders Club" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Tercer aniversario: mujeres, talento e IA" />
      <meta
        name="twitter:description"
        content="Celebramos tres años de FemCoders Club en AI Campus Barcelona, con Vonage. Recupera las charlas de Virginia Carreras y Anna Tsolakou sobre mujeres, talento e IA."
      />
      <meta
        name="twitter:image"
        content="https://www.femcodersclub.com/assets/home-images/mujeres-talento-e-ia-women-talent-and-ai-2026-11-20-060.jpg"
      />

      <meta property="article:published_time" content="2026-11-28T10:00:00Z" />
      <meta property="article:author" content="FemCoders Club" />
      <meta property="article:section" content="Noticias" />
      <meta property="article:tag" content="Aniversario" />
      <meta property="article:tag" content="Comunidad" />
      <meta property="article:tag" content="Inteligencia artificial" />
      <meta property="article:tag" content="Vonage" />

      <meta name="robots" content="index, follow" />

      <script type="application/ld+json">
        {JSON.stringify(
          articleSchema({
            type: "NewsArticle",
            path: RUTA,
            headline: "Tercer aniversario: mujeres, talento e IA",
            description:
              "Celebramos tres años de FemCoders Club en AI Campus Barcelona, con Vonage. Recupera las charlas de Virginia Carreras y Anna Tsolakou sobre mujeres, talento e IA.",
            image: "/assets/home-images/mujeres-talento-e-ia-women-talent-and-ai-2026-11-20-060.jpg",
            datePublished: "2026-11-28T10:00:00Z",
            about: {
              "@type": "Event",
              name: "Mujeres, talento e IA: celebramos tres años de FemCoders Club",
              startDate: "2026-11-20",
              eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
              location: {
                "@type": "Place",
                name: "AI Campus Barcelona",
                url: "https://www.aicampus.barcelona/es",
                address: {
                  "@type": "PostalAddress",
                  streetAddress: "Carrer de Jesús 3",
                  addressLocality: "Barcelona",
                  addressCountry: "ES",
                },
              },
              organizer: { "@type": "Organization", name: "FemCoders Club", url: "https://www.femcodersclub.com" },
              sponsor: { "@type": "Organization", name: "Vonage", url: "https://www.vonage.com" },
              performer: [
                {
                  "@type": "Person",
                  name: "Virginia Carreras",
                  affiliation: { "@type": "Organization", name: "Smart Equality" },
                  sameAs: "https://www.linkedin.com/in/virginia-carreras-smart-equality/",
                },
                {
                  "@type": "Person",
                  name: "Anna Tsolakou",
                  affiliation: { "@type": "Organization", name: "Vonage" },
                  sameAs: "https://www.linkedin.com/in/tsolakouanna/",
                },
              ],
            },
            keywords: ["aniversario", "mujeres en tecnología", "inteligencia artificial", "Vonage", "FemCoders Club"],
          })
        )}
      </script>
    </Helmet>

    <PlantillaPost
      ruta={RUTA}
      titulo="Tres años de FemCoders Club: lo celebramos hablando de mujeres, talento e IA"
      autora={{ nombre: "FemCoders Club", rol: "Comunidad de mujeres en tecnología" }}
      idComentarios={62}
      entradilla={
        <>
          <p>
            El 20 de noviembre celebramos los tres años de FemCoders Club en{" "}
            <a href={WEB_AI_CAMPUS} target="_blank" rel="noopener noreferrer">
              AI Campus Barcelona
            </a>
            , con el apoyo de Vonage. Después de tantos encuentros, aprendizajes y proyectos
            compartidos, teníamos ganas de reunirnos para celebrar todo lo que hemos ido
            construyendo juntas y dedicar un rato a estar con las personas que forman parte de
            esta comunidad.
          </p>
          <p>
            También quisimos aprovechar la ocasión para hablar de mujeres, talento e inteligencia
            artificial con Virginia Carreras
            y Anna Tsolakou. Sus charlas nos acercaron a dos temas que nos tocan de cerca: los
            sesgos de género en la IA y los cambios que esta tecnología está trayendo al trabajo
            en Developer Relations. Después tuvimos tiempo para seguir conversando, reencontrarnos
            y conocer a quienes venían por primera vez.
          </p>
          <p>
            En este post compartimos cómo fue la celebración y las grabaciones de las dos charlas.
            Si no pudiste venir, aquí puedes escucharlas; si estuviste, puedes volver a ellas con
            calma.
          </p>
        </>
      }
    >
      <SeccionPost titulo="Las dos charlas de la tarde" id="charlas">
        <p>
          Hablar de mujeres, talento e inteligencia artificial nos llevó tanto a las herramientas
          que usamos como a las personas que trabajan con ellas. Las dos charlas recorrieron ese
          camino desde perspectivas distintas: Virginia Carreras, de Smart Equality, se centró en
          los sesgos de la IA, y Anna Tsolakou, de Vonage, en lo aprendido a lo largo de su carrera
          en Developer Relations.
        </p>

        <h3>Virginia Carreras (Smart Equality): aprovecha la IA, cuestiona sus sesgos</h3>
        <p>
          Virginia nos invitó a usar la inteligencia artificial con la mirada atenta: aprovechar lo
          que ofrece y, a la vez, preguntarnos de dónde salen sus respuestas y qué sesgos de género
          pueden arrastrar. Es una reflexión que podemos llevar a nuestro día a día cada vez que
          recurrimos a estas herramientas. Puedes seguir su trabajo en{" "}
          <a href={LINKEDIN_VIRGINIA} target="_blank" rel="noopener noreferrer">
            el perfil de LinkedIn de Virginia Carreras
          </a>
          .
        </p>
        <iframe
          src="https://www.youtube-nocookie.com/embed/8RaVEb9W8Go"
          title="Virginia Carreras (Smart Equality): aprovecha la IA, cuestiona sus sesgos"
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>

        <h3>
          Anna Tsolakou (Vonage): <span lang="en">what a decade of DevRel has taught me</span>
        </h3>
        <p>
          Con Anna, la mirada pasó a la trayectoria profesional: diez años en Developer Relations,
          el trabajo de acompañar a las personas que construyen con una tecnología. A través de su
          experiencia, nos acercó a un oficio que también está cambiando con la IA, desde la
          experiencia de quienes desarrollan hasta la de los agentes de inteligencia artificial.
          Si te interesa conocer el trabajo en DevRel desde dentro, su charla es un buen punto de
          partida. Puedes seguir su trabajo en{" "}
          <a href={LINKEDIN_ANNA} target="_blank" rel="noopener noreferrer">
            el perfil de LinkedIn de Anna Tsolakou
          </a>
          .
        </p>
        <iframe
          src="https://www.youtube-nocookie.com/embed/lZU8905yxFM"
          title="Charla de Anna Tsolakou (Vonage) sobre lo que le han enseñado diez años en DevRel"
          loading="lazy"
          allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        ></iframe>

        <p>
          Las dos charlas las grabó y publicó AI Campus Barcelona. Puedes encontrarlas, junto a
          otras de sus eventos, en{" "}
          <a href={CANAL_AI_CAMPUS} target="_blank" rel="noopener noreferrer">
            el canal de YouTube de AI Campus Barcelona
          </a>
          .
        </p>
      </SeccionPost>

      <SeccionPost titulo="Tiempo para conversar y compartir la tarta" id="celebracion">
        <p>
          Después de las charlas seguimos conversando, ya sin la atención puesta en el escenario.
          Hubo tiempo para conocer a compañeras nuevas y reencontrarnos con las de siempre. Es una
          de las partes que más disfrutamos de estos encuentros: poder dedicar un rato a hablar,
          tanto si acabas de llegar a la comunidad como si llevas tiempo formando parte de ella.
        </p>
        <p>
          También hubo un concurso con premios que preparó Vonage y, por supuesto, llegó el
          momento de la tarta. Con el logotipo del club y aquellas tres mujeres con sus portátiles,
          puso imagen a lo que estábamos celebrando: tres años aprendiendo y haciendo cosas juntas.
        </p>
        <ImagenPost
          src="/assets/home-images/mujeres-talento-e-ia-women-talent-and-ai-2026-11-20-068.jpg"
          alt="La tarta del tercer aniversario, con el logotipo de FemCoders Club y, encima, tres figuritas de mujeres con portátiles junto a las velas encendidas"
          pie="La tarta de nuestro tercer aniversario, el 20 de noviembre de 2026."
        />
      </SeccionPost>

      <SeccionPost titulo="Tres años construyendo juntas" id="tres-anos">
        <p>
          Reunirnos para el aniversario también nos dio ocasión de mirar el camino recorrido.
          FemCoders Club nació en Barcelona el 24 de octubre de 2023 y hoy somos más de 1.600
          mujeres. Esa comunidad va tomando forma en cada encuentro, en lo que aprendemos unas de
          otras y en los proyectos que nos animamos a construir juntas.
        </p>
        <p>
          Este noviembre ha sido especialmente intenso. El día 10 recibimos el{" "}
          <Link to="/noticias/femcoders-club-stem-awards-barcelona-2026">
            premio STEM Ecosystem Professional Career
          </Link>
          . A ese reconocimiento se suma el trabajo de quince mujeres de la comunidad que están
          construyendo cuatro aplicaciones en{" "}
          <Link to="/noticias/piloto-vonage-cuatro-proyectos">nuestro programa piloto con Vonage</Link>
          , que presentarán en la demo final del 11 de diciembre.
        </p>
        <p>
          Este año, además, la comunidad tiene una web con nuevo diseño. Detrás de ese trabajo está
          Irina Ichim, una de nuestras cofundadoras, que lo ha creado desde su estudio,{" "}
          <a href={WEB_IRINA} target="_blank" rel="noopener noreferrer">
            Irina Ichim Studio
          </a>
          . Es la web desde la que hoy compartimos esta crónica; nos encantará leer en los
          comentarios qué te parece.
        </p>
      </SeccionPost>

      <SeccionPost titulo="Gracias por celebrarlo con nosotras" id="agradecimientos">
        <p>
          Esta tarde fue posible con el apoyo de{" "}
          <a href="https://www.vonage.com/" target="_blank" rel="noopener noreferrer">
            Vonage
          </a>
          , que nos acompañó en la celebración y preparó el concurso, además de colaborar con
          nosotras en el programa piloto. Nos recibió{" "}
          <a href={WEB_AI_CAMPUS} target="_blank" rel="noopener noreferrer">
            AI Campus Barcelona
          </a>
          , que abrió sus puertas a la comunidad y grabó las charlas para poder compartirlas
          después. Gracias a ambos equipos por ayudarnos a sacar adelante el encuentro.
        </p>
        <p>
          Gracias también a Virginia y a Anna por compartir su experiencia, y a todas las que
          vinisteis por dedicar una tarde a encontrarnos y celebrar. Algunas lleváis aquí desde
          los primeros pasos; otras os habéis ido sumando por el camino. Qué alegría poder
          celebrar estos tres años con vosotras.
        </p>
      </SeccionPost>

      <SeccionPost titulo="Nos vemos en el próximo encuentro" id="proximos-eventos">
        <p>
          Seguimos preparando ocasiones para aprender y encontrarnos. En la página de eventos
          puedes consultar los próximos encuentros y conocer los que ya hemos compartido. Si
          todavía no has venido a ninguno, puede ser una buena manera de acercarte a la comunidad.
        </p>
        <p>
          <Link to="/eventos" className="fc-boton">
            Ver los eventos de FemCoders Club
          </Link>
        </p>
      </SeccionPost>
    </PlantillaPost>
  </>
);

export default TercerAniversarioFemCodersClub;
