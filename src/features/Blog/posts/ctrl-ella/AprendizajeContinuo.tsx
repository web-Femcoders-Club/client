import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import PlantillaPost from "../../components/post/PlantillaPost";
import { SeccionPost } from "../../components/post/PiezasPost";
import { articleSchema } from "../../components/articleSchema";

/*
 * Ctrl+Ella, edición «Siguiente nivel: el aprendizaje no se detiene»
 * (octubre de 2026). El texto es el de Ana Lucía, entero y sin retocar
 * (incluidas sus repeticiones); lo nuestro es el título para buscadores, la
 * descripción, las metas y los enlaces a las ediciones vecinas.
 *
 * Las metas que lee scripts/postsIndex.ts (og:*, keywords, article:*) van con
 * el texto escrito tal cual: el índice las saca del código fuente por regex y
 * no ve el valor de una constante.
 */

const RUTA = "/ctrl-ella/como-seguir-aprendiendo-en-tecnologia";
const TITULO_SEO = "Cómo seguir aprendiendo en tecnología sin abrumarte";
const DESCRIPCION =
  "Aprende a tu ritmo: qué priorizar en tecnología, cómo construir tu perfil en T, proyectos pequeños para practicar y cómo usar la IA para aprender.";
const IMAGEN = "/assets/ctrl-ella/portada-por-defecto.webp";
const PUBLICADO = "2026-12-12T10:00:00Z";

const AUTORA = {
  "@type": "Person",
  name: "Ana Lucía Silva Córdoba",
  url: "https://www.linkedin.com/in/ana-lucia-silva-cordoba/",
};

const AprendizajeContinuo: React.FC = () => (
  <>
    <Helmet>
      <title>{TITULO_SEO} | FemCoders Club</title>
      <meta name="description" content={DESCRIPCION} />
      <meta
        name="keywords"
        content="seguir aprendiendo en tecnología, aprender programación, perfil en T, aprender con proyectos, IA para aprender, mujeres en tecnología, Ctrl+Ella, FemCoders Club"
      />
      <link rel="canonical" href={`https://www.femcodersclub.com${RUTA}`} />

      <meta property="og:type" content="article" />
      <meta property="og:title" content="Cómo seguir aprendiendo en tecnología sin abrumarte" />
      <meta
        property="og:description"
        content="Aprende a tu ritmo: qué priorizar en tecnología, cómo construir tu perfil en T, proyectos pequeños para practicar y cómo usar la IA para aprender."
      />
      <meta
        property="og:url"
        content="https://www.femcodersclub.com/ctrl-ella/como-seguir-aprendiendo-en-tecnologia"
      />
      <meta
        property="og:image"
        content="https://www.femcodersclub.com/assets/ctrl-ella/portada-por-defecto.webp"
      />
      <meta
        property="og:image:alt"
        content="Banner de Ctrl+Ella, la newsletter de FemCoders Club: tecnología, aprendizaje, carrera y comunidad"
      />
      <meta property="og:site_name" content="FemCoders Club" />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={TITULO_SEO} />
      <meta name="twitter:description" content={DESCRIPCION} />
      <meta
        name="twitter:image"
        content="https://www.femcodersclub.com/assets/ctrl-ella/portada-por-defecto.webp"
      />

      <meta property="article:published_time" content="2026-12-12T10:00:00Z" />
      <meta property="article:author" content="Ana Lucía Silva Córdoba" />
      <meta property="article:section" content="Ctrl+Ella" />
      <meta property="article:tag" content="Mujeres en Tech" />
      <meta property="article:tag" content="Carrera profesional" />
      <meta property="article:tag" content="Aprendizaje" />

      <meta name="robots" content="index, follow" />

      <script type="application/ld+json">
        {JSON.stringify(
          articleSchema({
            type: "Article",
            path: RUTA,
            headline: "Cómo seguir aprendiendo en tecnología sin perseguir cada novedad",
            description: DESCRIPCION,
            image: IMAGEN,
            datePublished: PUBLICADO,
            author: AUTORA,
            keywords: [
              "seguir aprendiendo en tecnología",
              "aprender programación",
              "perfil en T",
              "aprender con proyectos",
              "mujeres en tecnología",
            ],
          })
        )}
      </script>
    </Helmet>

    <PlantillaPost
      ruta={RUTA}
      titulo="Cómo seguir aprendiendo en tecnología sin perseguir cada novedad"
      autora={{ nombre: "Ana Lucía Silva Córdoba", rol: "Cofundadora de FemCoders Club" }}
      idComentarios={64}
      entradilla={
        <>
          <p><strong>Siguiente nivel: el aprendizaje no se detiene</strong></p>
          <p><em>Cómo construir una carrera tecnológica a tu ritmo, sin perseguir cada tecnología nueva</em></p>
          <p>Hasta aquí hemos recorrido un camino largo: definiste tu dirección, aprendiste a reconocer tu experiencia, construiste tu CV, trabajaste tu perfil en LinkedIn, te preparaste para entrevistas, aprendiste a hablar de salario y, en la edición anterior, a sostener los rechazos sin que te definan. Ahora toca hablar de algo que acompaña todo ese camino, esté en el punto que esté: cómo seguir aprendiendo en tecnología sin sentir que siempre vas un paso por detrás.</p>
        </>
      }
    >
      <SeccionPost titulo="En tech, aprender no termina">
        <p>Hace cinco años, "aprender IA" significaba entender modelos de machine learning clásico. Hoy significa saber usar bien un LLM, escribir buenos prompts y entender qué hay detrás. Las herramientas cambian rápido, pero no hace falta perseguirlas todas.</p>
        <p>Ayuda separar tres capas. Lo fundamental no cambia aunque cambien las herramientas: cómo funciona una API REST, qué es una base de datos relacional, qué es control de versiones, cómo se estructura un algoritmo. Eso te sirve dentro de 10 años igual que hoy. Lo necesario es lo que tu puesto concreto te pide ahora: si trabajas con datos, quizá sea SQL y Python; si haces frontend, React o Vue; si estás en DevOps, Docker y CI/CD. Y lo interesante es lo que te llama la atención sin que nadie te lo pida —quizá LangChain, quizá Rust, quizá Kubernetes— y que puedes explorar sin prisa, un rato los fines de semana.</p>
      </SeccionPost>

      <SeccionPost titulo="No necesitas aprenderlo todo">
        <p>Es muy fácil abrir LinkedIn y ver una oferta que pide Python, SQL, AWS, Docker, Airflow y Power BI a la vez, y sentir que te falta media vida para llegar. No hace falta dominar todo eso para ser una buena candidata. Una analista de datos junior con Python, SQL y una herramienta de visualización (Power BI o Tableau) ya tiene una base sólida para empezar; el resto se aprende sobre la marcha, en el puesto.</p>
      </SeccionPost>

      <SeccionPost titulo={'Construye tu "T"'}>
        <p>Imagina tu perfil como una T. La barra horizontal es la base amplia: entender qué es Git, cómo funciona una petición HTTP, qué es una base de datos, cómo se organiza un proyecto de software. Eso te permite hablar el mismo idioma que el resto del equipo, seas frontend, data o QA. La barra vertical es tu especialización: por ejemplo, si tu horizontal es "desarrollo web", tu vertical puede ser React y todo lo relacionado con estado y rendimiento en frontend. Si tu horizontal es "datos", tu vertical puede ser SQL avanzado y modelado de datos para BI. No hace falta más de una o dos verticales a la vez.</p>
      </SeccionPost>

      <SeccionPost titulo="Aprende haciendo">
        <p>Terminar un curso de Udemy sobre Python no significa saber usar Python para resolver un problema real; muchas personas terminan cinco cursos y siguen sin haberse enfrentado nunca a un dataset sucio de verdad. El ciclo que funciona mejor es: aprende un concepto concreto, constrúyelo en algo pequeño, súbelo a GitHub, pide feedback a alguien (en un meetup, en un Slack de comunidad, en FemCoders Club) y mejóralo con lo que te digan.</p>
      </SeccionPost>

      <SeccionPost titulo="Tu primer proyecto no tiene que ser increíble pero debe funcionar">
        <p>No hace falta construir la próxima app viral. Puedes automatizar algo tan simple como renombrar y organizar tus propias facturas con un script de Python, o extraer datos de una API pública (por ejemplo, la de Spotify o la del tiempo) y montar un pequeño dashboard con lo que saques. Puedes coger un dataset de Kaggle sobre algo que te interese —cine, deporte, salud— y sacar tres conclusiones con pandas. O elegir un proyecto pequeño en GitHub con la etiqueta "good first issue" y hacer tu primera contribución open source, aunque sea corregir un error en la documentación. Todo eso demuestra más que un certificado.</p>
      </SeccionPost>

      <SeccionPost titulo="Aprende a leer tecnología. Lee documentación oficial">
        <p>No todo pasa por un curso cerrado. Merece la pena acostumbrarse a leer directamente la documentación oficial (la de React, la de Python, la de la herramienta que uses) en vez de depender solo de tutoriales en vídeo. Seguir un blog técnico o una newsletter del sector, mirar cómo está estructurado un proyecto real en GitHub, ver una charla de una conferencia como PyCon o una meetup local, o simplemente preguntar en una comunidad como la de FemCoders Club cuando algo no cuadra. Saber buscar y entender una respuesta es, en la práctica, tan importante como saber programar.</p>
      </SeccionPost>

      <SeccionPost titulo="IA como copiloto, no como sustituto">
        <p>Herramientas como Claude o Copilot pueden ayudarte a entender un error, explicarte una función paso a paso o proponerte una primera versión de código. Úsalas para eso, pero antes de copiar y pegar, pregúntate si entiendes lo que hace esa solución. Si te da una función con un bucle que no entiendes del todo, pídele que te lo explique línea a línea antes de seguir. La diferencia entre usar la IA para aprender y usarla para saltarte el aprendizaje se nota rápido en una entrevista técnica.</p>
      </SeccionPost>

      <SeccionPost titulo="Tu carrera no tiene que ser lineal">
        <p>Puedes venir de marketing digital y acabar en growth o producto, aprovechando que ya entiendes de métricas y de usuarios. Puedes venir de diseño gráfico y acabar en UX o frontend, porque ya tienes ojo para la interfaz. Puedes venir de administración y acabar automatizando procesos con Python porque conocías de primera mano el problema que ahora resuelves con código. Ninguno de esos caminos es un atajo ni una casualidad: es experiencia previa convertida en ventaja.</p>
      </SeccionPost>

      <SeccionPost titulo="Tu reto: elige tu próxima habilidad tech">
        <p>No elijas cinco cosas a la vez. Elige una. Completa esto:</p>
        <ul>
          <li>Quiero aprender: ________</li>
          <li>Porque: ________</li>
          <li>Voy a construir: ________</li>
          <li>Le dedicaré: ___ horas a la semana</li>
          <li>Mi primera evidencia será: ________</li>
        </ul>
      </SeccionPost>

      <SeccionPost titulo="Tu carrera no tiene que ser lineal">
        <p>Puedes venir de marketing digital y acabar en growth o producto, aprovechando que ya entiendes de métricas y de usuarios. Puedes venir de diseño gráfico y acabar en UX o frontend, porque ya tienes ojo para la interfaz. Puedes venir de administración y acabar automatizando procesos con Python porque conocías de primera mano el problema que ahora resuelves con código. Ninguno de esos caminos es un atajo ni una casualidad: es experiencia previa convertida en ventaja.Y empieza, aunque sea pequeño.</p>
        <p>No necesitas saber qué tecnología dominarás dentro de cinco años.</p>
        <p>Solo necesitas saber qué quieres aprender después.</p>
        <h3>Aprende. Comparte. Conecta. Construye.</h3>
      </SeccionPost>

      <SeccionPost titulo="Sigue la serie">
        <ul>
          <li>
            Edición anterior:{" "}
            <Link to="/ctrl-ella/cv-tech-como-hacer-un-cv-para-tecnologia">
              Cómo hacer un CV tech que funcione: de tu experiencia a tus oportunidades
            </Link>
          </li>
          <li>
            Edición siguiente:{" "}
            <Link to="/ctrl-ella/sentido-de-pertenencia-mujeres-en-tecnologia">
              No basta con estar en tecnología: también necesitamos sentir que pertenecemos
            </Link>
          </li>
        </ul>
        <p>
          Publicado originalmente en{" "}
          <a
            href="https://www.linkedin.com/newsletters/ctrl-ella-7494407888552169472/"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ctrl+Ella
          </a>
          .
        </p>
      </SeccionPost>
    </PlantillaPost>
  </>
);

export default AprendizajeContinuo;
