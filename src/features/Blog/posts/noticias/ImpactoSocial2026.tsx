import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import PlantillaPost from "../../components/post/PlantillaPost";
import { RespuestaPost, SeccionPost, TarjetasPost } from "../../components/post/PiezasPost";
import { articleSchema } from "../../components/articleSchema";

/*
 * El último post de 2026: felicita las fiestas y cuenta el impacto social del
 * año, pensado para empresas que quieren colaborar con la comunidad.
 *
 * - La portada es el vídeo resumen (91 s, música sin voz). La imagen fija de
 *   las tarjetas y de redes es un fotograma suyo.
 * - El vídeo dice «tres semanas» en la diapositiva de Vonage: es una errata,
 *   el programa duró seis (Irina, 26 dic. 2026). La transcripción lo aclara.
 * - Las cifras son las de diciembre de 2026: al ser una noticia fechada, no se
 *   actualizan. Las 34 organizaciones son las de src/data/colaboradoras.ts.
 */

const RUTA = "/noticias/impacto-social-mujeres-tecnologia-2026";

const TITULO = "Impacto social en tecnología: lo que hemos construido juntas en 2026";

const FORMAS_DE_COLABORAR = [
  {
    titulo: "Encargarnos un proyecto",
    texto:
      "Contadnos qué necesitáis construir y estudiaremos con vosotros cómo abordarlo. En la comunidad hay perfiles de desarrollo, arquitectura y QA que ya han trabajado juntos en proyectos como June.",
  },
  {
    titulo: "Crear un programa formativo",
    texto:
      "Vuestra tecnología, equipos reducidos y mentoras que los acompañan hasta tener una aplicación que enseñar. Es el formato que hemos estrenado este año con Vonage.",
  },
  {
    titulo: "Abrir vuestro espacio o vuestro equipo",
    texto:
      "Podéis acoger un taller en vuestras oficinas o animar a personas de vuestro equipo a dar una charla o a ser mentoras.",
  },
  {
    titulo: "Patrocinar o compartir vacantes",
    texto:
      "Podéis apoyar un evento o un programa concreto, o acercar vuestras ofertas de empleo a la comunidad.",
  },
];

const ImpactoSocial2026: React.FC = () => (
  <>
    <Helmet>
      <title>Impacto social en tecnología: nuestro 2026 | FemCoders Club</title>
      <meta
        name="description"
        content="Celebramos un año de aprendizaje y apoyo entre mujeres en tecnología. Gracias por ser parte de FemCoders Club. ¡Felices fiestas y por un 2027 compartido!"
      />
      <meta
        name="keywords"
        content="impacto social en tecnología, impacto social mujeres en tecnología, colaborar con una comunidad de mujeres tech, patrocinar comunidad tecnológica, RSC y diversidad, responsabilidad social corporativa, FemCoders Club"
      />
      <link rel="canonical" href="https://www.femcodersclub.com/noticias/impacto-social-mujeres-tecnologia-2026" />

      <meta property="og:type" content="article" />
      <meta property="og:title" content="Impacto social en tecnología: nuestro 2026" />
      <meta
        property="og:description"
        content="Cerramos 2026 con cariño y gratitud por todo lo que hemos construido juntas. Revivid el año con nosotras y descubrid cómo sumar vuestra empresa en 2027. 💜"
      />
      <meta property="og:url" content="https://www.femcodersclub.com/noticias/impacto-social-mujeres-tecnologia-2026" />
      <meta
        property="og:image"
        content="https://www.femcodersclub.com/assets/noticias/impacto-social-mujeres-tecnologia-2026.jpg"
      />
      <meta
        property="og:image:alt"
        content="Texto «Nuestro año 2026 en FemCoders Club. Aprendizaje, alianzas y tecnología con impacto», junto a una sala llena de asistentes que levantan los brazos y sonríen"
      />
      <meta property="og:site_name" content="FemCoders Club" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content="Impacto social en tecnología: nuestro 2026" />
      <meta
        name="twitter:description"
        content="Cerramos 2026 con cariño y gratitud por todo lo que hemos construido juntas. Revivid el año con nosotras y descubrid cómo sumar vuestra empresa en 2027. 💜"
      />
      <meta
        name="twitter:image"
        content="https://www.femcodersclub.com/assets/noticias/impacto-social-mujeres-tecnologia-2026.jpg"
      />

      <meta property="article:published_time" content="2026-12-26T12:00:00Z" />
      <meta property="article:author" content="FemCoders Club" />
      <meta property="article:section" content="Noticias" />
      <meta property="article:tag" content="Impacto social" />
      <meta property="article:tag" content="Colaboración con empresas" />
      <meta property="article:tag" content="Comunidad" />
      <meta property="article:tag" content="Mujeres en Tech" />

      <meta name="robots" content="index, follow" />

      <script type="application/ld+json">
        {JSON.stringify(
          articleSchema({
            type: "NewsArticle",
            path: RUTA,
            headline: TITULO,
            description:
              "Celebramos un año de aprendizaje y apoyo entre mujeres en tecnología. Gracias por ser parte de FemCoders Club. ¡Felices fiestas y por un 2027 compartido!",
            image: "/assets/noticias/impacto-social-mujeres-tecnologia-2026.jpg",
            datePublished: "2026-12-26T12:00:00Z",
            video: {
              "@type": "VideoObject",
              name: "Resumen de 2026 en FemCoders Club",
              description:
                "Vídeo de 91 segundos con los programas, talleres, alianzas, proyectos y reconocimientos de FemCoders Club en 2026.",
              thumbnailUrl:
                "https://www.femcodersclub.com/assets/noticias/impacto-social-mujeres-tecnologia-2026.jpg",
              contentUrl: "https://www.femcodersclub.com/assets/videos/resumen-2026-femcoders-club.mp4",
              uploadDate: "2026-12-26T12:00:00Z",
              duration: "PT1M31S",
              inLanguage: "es",
            },
            keywords: [
              "impacto social en tecnología",
              "mujeres en tecnología",
              "colaboración con empresas",
              "RSC y diversidad",
              "FemCoders Club",
            ],
          })
        )}
      </script>
    </Helmet>

    <PlantillaPost
      ruta={RUTA}
      titulo={TITULO}
      autora={{ nombre: "FemCoders Club", rol: "Comunidad de mujeres en tecnología" }}
      idComentarios={65}
      videoPortada={{
        src: "/assets/videos/resumen-2026-femcoders-club.mp4",
        subtitulos: "/assets/videos/resumen-2026-femcoders-club.vtt",
        descripcion: "Vídeo resumen de 2026 en FemCoders Club, con música y sin voz",
        pie: "Nuestro 2026 en un minuto y medio, con música y sin voz. Incluye algunas imágenes creadas o retocadas con IA. El programa con Vonage duró seis semanas, no tres como aparece en el vídeo.",
      }}
      entradilla={
        <>
          <p>
            Antes de despedir 2026, queremos darte las gracias por estar aquí. Por aprender con
            nosotras, por compartir lo que sabes o por acercarte a conocer esta comunidad. Nos hace
            mucha ilusión mirar atrás y celebrar lo que hemos construido juntas: los proyectos,
            los encuentros y esa compañía que tanto ayuda cuando te animas a probar algo nuevo. 💜
          </p>
          <p>
            Somos más de 1.600 mujeres en tecnología. Este año, quince compañeras han construido
            cuatro aplicaciones en nuestro primer programa piloto, y ya son 34 las organizaciones
            que han colaborado con nosotras desde 2023. Queremos compartir este resumen contigo y
            desearte unas fiestas con descanso, cariño y tiempo para lo que te hace bien.
          </p>
          <p>
            A los equipos y empresas que nos habéis acompañado, gracias también por formar parte
            de este camino. Si estáis conociendo FemCoders Club y os apetece sumaros, aquí
            encontraréis algunas ideas para seguir construyendo con nosotras en 2027.
          </p>
        </>
      }
    >
      <RespuestaPost resumen="Leer la transcripción del vídeo">
        <ul>
          <li>2026. Un año más creciendo juntas, construyendo más comunidad.</li>
          <li>Nuestro año 2026 en FemCoders Club: aprendizaje, alianzas y tecnología con impacto.</li>
          <li>34 empresas y organizaciones aliadas desde 2023.</li>
          <li>
            Vonage Developer Community Partnership. El vídeo habla de tres semanas construyendo con
            las APIs de Vonage; en realidad, el programa duró seis.
          </li>
          <li>15 mujeres, 4 equipos y 4 proyectos reales.</li>
          <li>Celebramos nuestro tercer aniversario en AI Campus Barcelona.</li>
          <li>Alianza de impacto con Actividades para Mujeres.</li>
          <li>Tecnología contra la violencia digital, con In CoDe y June.</li>
          <li>Otras alianzas: Coboi Lab y Extraordinary.</li>
          <li>
            Competencias digitales para más mujeres: conversación con la Subdirección General de
            Ciudadanía, Talento y Emprendimiento Digital en Talent Arena.
          </li>
          <li>Celebramos juntas todo lo que hacemos.</li>
          <li>8M con InfoJobs: «Estructuras en movimiento», el talento femenino en primer plano.</li>
          <li>Taller práctico «Hacking Decidim» en el Canòdrom de Barcelona, con Elvia Benedith.</li>
          <li>
            Talleres: CV tech y selección IT, con Jennifer Neyra; Tu perfil de GitHub, con MariCarmen
            Chueco Oviedo; De la duda a la confianza, con Loure Jonjejans Salinas; y Comunicación
            asertiva, con Liliana Dalmarco.
          </li>
          <li>
            Voces de la comunidad: Mujeres, talento e IA, con Virginia Carreras y Anna Tsolakou; y
            Mantener la confianza, con Lucica Ibanescu.
          </li>
          <li>Embajadoras oficiales del Barcelona Cybersecurity Congress 2026.</li>
          <li>Community Partner de Talent Arena 2026 y de HackBarna 2026.</li>
          <li>Creamos OFFLOAD, tecnología para facilitar la conciliación familiar.</li>
          <li>¡Ganamos! Reconocimiento a nuestro proyecto: Best use of the Vonage Video API.</li>
          <li>Y aún había una sorpresa más: STEM Ecosystem Recognition, Professional Career.</li>
          <li>Nace Ctrl+Ella.</li>
          <li>Nos vemos en 2027. ¡Feliz Año Nuevo!</li>
        </ul>
      </RespuestaPost>

      <SeccionPost titulo="Qué es el impacto social para FemCoders Club" id="impacto-social">
        <p>
          <strong>
            Para FemCoders Club, el impacto social consiste en que más mujeres aprendan tecnología,
            la construyan y encuentren una red profesional que las acompañe.
          </strong>{" "}
          Somos una asociación nacida en Barcelona, y lo hacemos con talleres, mentorías, encuentros
          y proyectos en los que se trabaja en equipo de principio a fin.
        </p>
        <p>
          Por eso, al repasar el año, también queremos dar espacio a los pequeños gestos: compartir
          una duda, dedicar tiempo a explicarle algo a una compañera o celebrar con ella un avance.
          Cuidar esos vínculos es parte de la comunidad que queremos seguir construyendo.
        </p>
      </SeccionPost>

      <SeccionPost titulo="Nuestro impacto en 2026" id="impacto-2026">
        <h3>Aprender construyendo</h3>
        <p>
          Durante seis semanas, quince mujeres repartidas en cuatro equipos, cada uno con su
          mentora, desarrollaron cuatro aplicaciones con las APIs de Vonage. En el{" "}
          <Link to="/noticias/cronica-demo-day-vonage-barcelona-2026">Demo Day de diciembre</Link>{" "}
          las presentaron en público, y su código está disponible en GitHub para que cualquiera
          pueda aprender de él.
        </p>
        <p>
          A lo largo del año también hemos preparado el currículum y el perfil de GitHub, hemos
          practicado la comunicación asertiva y hemos aprendido a{" "}
          <Link to="/noticias/taller-decidim-hacks">trabajar con Decidim</Link>, la plataforma de
          participación ciudadana.
        </p>

        <h3>Tecnología que responde a necesidades reales</h3>
        <p>
          Participamos en el desarrollo de{" "}
          <Link to="/noticias/colaboracion-june">June</Link>, la plataforma impulsada por la
          asociación In CoDe para documentar la violencia política de género y la censura digital
          en España. Y en HackBarna, un equipo nacido en la comunidad creó{" "}
          <Link to="/noticias/offload-challenge-vonage-hackbarna-ai-summit-26">OFFLOAD</Link>, una
          aplicación que ayuda a las familias a repartir la carga mental y que recibió el premio
          Best use of the Vonage Video API.
        </p>

        <h3>Una red que abre puertas</h3>
        <p>
          Como Community Partner de{" "}
          <Link to="/noticias/marzo-2026-eventos">Talent Arena</Link>, repartimos 150 entradas PRO
          entre mujeres de la comunidad. Allí, además, la Subdirección General de Ciudadanía,
          Talento y Emprendimiento Digital nos invitó a aportar nuestra visión al diseño de
          programas de competencias digitales para mujeres.
        </p>
        <p>
          En noviembre celebramos{" "}
          <Link to="/noticias/tercer-aniversario-femcoders-club">nuestro tercer aniversario</Link> y
          recibimos el premio{" "}
          <Link to="/noticias/femcoders-club-stem-awards-barcelona-2026">
            STEM Ecosystem Professional Career
          </Link>{" "}
          en los STEM Awards Barcelona 2026, un reconocimiento que compartimos con todas las
          personas que hacen posible esta comunidad.
        </p>
      </SeccionPost>

      <SeccionPost titulo="Cómo puede colaborar vuestra empresa en 2027" id="empresas">
        <p>
          Gracias a las organizaciones que habéis compartido tiempo, conocimientos y espacios con
          nosotras. Detrás de cada colaboración hay personas, y nos alegra poder conoceros y
          aprender también de vosotros. Si a vuestra empresa le apetece sumarse en 2027, estas son
          algunas formas de empezar:
        </p>
        <TarjetasPost tarjetas={FORMAS_DE_COLABORAR} />

        <h3>Qué puede aportar a vuestra empresa</h3>
        <ul>
          <li>
            <strong>Resultados que se pueden enseñar:</strong> una aplicación, un taller o un
            programa con participantes y fechas, que podéis incluir en vuestra memoria de
            responsabilidad social o de sostenibilidad.
          </li>
          <li>
            <strong>Cercanía con el talento:</strong> conoceréis a profesionales de perfiles y
            trayectorias muy distintas mientras trabajan, aprenden y comparten lo que saben.
          </li>
          <li>
            <strong>Una experiencia para vuestro equipo:</strong> quienes participan como mentoras,
            mentores o ponentes comparten su oficio y escuchan otras miradas.
          </li>
          <li>
            <strong>Vuestra tecnología en buenas manos:</strong> en un programa formativo, los
            equipos la utilizan para construir algo propio y os cuentan cómo ha sido.
          </li>
        </ul>
        <p>
          Contadnos vuestra idea, aunque esté todavía a medias, desde{" "}
          <Link to="/contacto">nuestra página de contacto</Link>. Os responderemos por correo y
          buscaremos el formato que os resulte más cómodo.
        </p>
      </SeccionPost>

      <SeccionPost titulo="Preguntas frecuentes de empresas" id="preguntas-empresas">
        <h3>¿Podemos contratar a FemCoders Club para un proyecto?</h3>
        <p>
          Sí, estamos abiertas a colaborar por proyectos. Escribidnos con lo que necesitáis, los
          plazos que manejáis y cualquier detalle que ayude a entenderlo, y valoraremos con vosotros
          el alcance y el equipo.
        </p>
        <h3>¿Hace falta ser una empresa tecnológica?</h3>
        <p>
          Pueden colaborar organizaciones de cualquier sector. Este año hemos trabajado con
          empresas, asociaciones, espacios culturales, congresos e instituciones públicas.
        </p>
        <h3>¿Hay que estar en Barcelona?</h3>
        <p>
          Nacimos en Barcelona y muchos de nuestros encuentros son aquí, pero también trabajamos en
          línea: el programa con Vonage fue 100 % online y el Demo Day se pudo seguir a distancia.
        </p>
      </SeccionPost>

      <SeccionPost titulo="Gracias, felices fiestas y feliz 2027" id="felices-fiestas">
        <p>
          A cada una de las mujeres de esta comunidad: gracias por compartir un pedacito de vuestro
          tiempo y de vuestra vida con nosotras. A quienes lleváis tiempo aquí y a quienes acabáis
          de llegar; a quienes os habéis animado a participar y a quienes nos leéis al otro lado de
          la pantalla. Nos alegra que forméis parte de FemCoders Club.
        </p>
        <p>
          Gracias a las mentoras, ponentes y personas que habéis preparado talleres, acompañado a
          los equipos o animado a una compañera. Y a las organizaciones que nos habéis abierto
          vuestras puertas: gracias por la confianza y por compartir este año con nosotras.
        </p>
        <p>
          Para 2027 deseamos seguir aprendiendo juntas, celebrar cada pequeño avance y hacernos
          compañía cuando las cosas cuesten un poco más. Ojalá estos días te dejen descansar a tu
          manera y disfrutar de lo que te hace bien. Nos encantará volver a verte en{" "}
          <Link to="/eventos">nuestros próximos eventos</Link>.
        </p>
        <p>Felices fiestas y feliz año nuevo, de parte de todo el equipo de FemCoders Club. 💜</p>
      </SeccionPost>
    </PlantillaPost>
  </>
);

export default ImpactoSocial2026;
