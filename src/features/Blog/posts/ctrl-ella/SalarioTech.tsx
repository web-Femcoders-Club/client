import React from "react";
import { Helmet } from "react-helmet";
import PlantillaPost from "../../components/post/PlantillaPost";
import { NotaPost, SeccionPost } from "../../components/post/PiezasPost";
import { articleSchema } from "../../components/articleSchema";

/*
 * Ctrl+Ella, edición «¿Cuánto vale tu trabajo? Cómo hablar de salario sin
 * miedo, culpa ni improvisación» (septiembre de 2026). El texto es el de Ana
 * Lucía, entero y sin retocar; lo nuestro es el título para buscadores, la
 * descripción y las metas.
 *
 * Las metas que lee scripts/postsIndex.ts (og:*, keywords, article:*) van con
 * el texto escrito tal cual: el índice las saca del código fuente por regex y
 * no ve el valor de una constante.
 */

const RUTA = "/ctrl-ella/como-negociar-salario-tecnologia";
const TITULO_SEO = "Cómo negociar tu salario en tecnología: guía y frases";
const DESCRIPCION =
  "Prepara tu rango salarial, responde a «¿cuáles son tus expectativas?» y negocia una oferta en tecnología con criterio, frases útiles y señales de alerta.";
const IMAGEN = "/assets/ctrl-ella/portada-por-defecto.webp";
const PUBLICADO = "2026-12-05T10:00:00Z";

const AUTORA = {
  "@type": "Person",
  name: "Ana Lucía Silva Córdoba",
  url: "https://www.linkedin.com/in/ana-lucia-silva-cordoba/",
};

const SalarioTech: React.FC = () => (
  <>
    <Helmet>
      <title>{TITULO_SEO} | FemCoders Club</title>
      <meta name="description" content={DESCRIPCION} />
      <meta
        name="keywords"
        content="negociar salario tecnología, cómo hablar de salario, expectativas salariales, rango salarial, negociar una oferta de trabajo, mujeres en tecnología, Ctrl+Ella, FemCoders Club"
      />
      <link rel="canonical" href={`https://www.femcodersclub.com${RUTA}`} />

      <meta property="og:type" content="article" />
      <meta property="og:title" content="Cómo negociar tu salario en tecnología: guía y frases" />
      <meta
        property="og:description"
        content="Prepara tu rango salarial, responde a «¿cuáles son tus expectativas?» y negocia una oferta en tecnología con criterio, frases útiles y señales de alerta."
      />
      <meta
        property="og:url"
        content="https://www.femcodersclub.com/ctrl-ella/como-negociar-salario-tecnologia"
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

      <meta property="article:published_time" content="2026-12-05T10:00:00Z" />
      <meta property="article:author" content="Ana Lucía Silva Córdoba" />
      <meta property="article:section" content="Ctrl+Ella" />
      <meta property="article:tag" content="Mujeres en Tech" />
      <meta property="article:tag" content="Carrera profesional" />
      <meta property="article:tag" content="Salario" />

      <meta name="robots" content="index, follow" />

      <script type="application/ld+json">
        {JSON.stringify(
          articleSchema({
            type: "Article",
            path: RUTA,
            headline: "¿Cuánto vale tu trabajo? Cómo hablar de salario sin miedo, culpa ni improvisación",
            description: DESCRIPCION,
            image: IMAGEN,
            datePublished: PUBLICADO,
            author: AUTORA,
            keywords: [
              "negociar salario tecnología",
              "cómo hablar de salario",
              "expectativas salariales",
              "rango salarial",
              "mujeres en tecnología",
            ],
          })
        )}
      </script>
    </Helmet>

    <PlantillaPost
      ruta={RUTA}
      titulo="¿Cuánto vale tu trabajo? Cómo hablar de salario sin miedo, culpa ni improvisación"
      autora={{ nombre: "Ana Lucía Silva Córdoba", rol: "Cofundadora de FemCoders Club" }}
      idComentarios={63}
      portadaConIA
      entradilla={
        <p>
          Ya trabajamos el CV, LinkedIn y la entrevista. Ahora llega una conversación que muchas veces evitamos:{" "}
          <strong>el dinero.</strong> Esta edición no va de aprender a "pedir más", sino de algo más de fondo,
          entender tu valor profesional, conocer el mercado y poder negociar con criterio y seguridad, sin que se
          te haga un mundo.
        </p>
      }
    >
      <SeccionPost titulo="Hablar de dinero también es profesional">
        <p>
          Preguntar por el salario no es incómodo, ni ambicioso, ni poco profesional. Es parte de tomar una
          decisión con información. Conocer las condiciones de una oportunidad —igual que conoces el puesto, el
          equipo o las tecnologías— forma parte de valorarla con cabeza.
        </p>
        <p>
          Hablar de salario no significa que solo te importe el dinero, solo significa que conoces el valor de tu
          trabajo.
        </p>
      </SeccionPost>

      <SeccionPost titulo="¿Cuánto se paga por tu perfil?">
        <p>
          Antes de negociar hace falta información. La banda salarial de un puesto depende de varios factores como
          lo son la experiencia, seniority, especialización, ubicación, sector, tamaño de empresa,
          responsabilidades y las tecnologías o conocimientos concretos que se piden. Por eso conviene consultar
          varias fuentes en lugar de quedarte con una sola cifra que viste en algún lado. La idea es llegar a la
          entrevista con una referencia realista del mercado, no solo con una intuición.
        </p>
      </SeccionPost>

      <SeccionPost titulo="Tu salario anterior no define tu valor">
        <p>
          Esto es especialmente importante si estás cambiando de sector o volviendo al mercado laboral. A veces
          aparece la frase "pero en tu anterior trabajo cobrabas X...". Ese dato anterior puede ser una
          referencia, pero no tiene por qué convertirse automáticamente en el precio de tu próximo puesto. Lo que
          corresponde ahora se valora según las responsabilidades, tu experiencia actual, el mercado y el valor
          que aportas, no según lo que cobrabas antes de aprender todo lo que has aprendido desde entonces.
        </p>
      </SeccionPost>

      <SeccionPost titulo="¿Qué digo cuando me preguntan mis expectativas?">
        <p>
          Es una de esas preguntas que pillan y una forma que reconocemos que suele funcionar bien:
        </p>
        <blockquote>
          <p>
            <em>
              "Por las responsabilidades del puesto y teniendo en cuenta mi experiencia, estoy buscando un rango
              de X a Y. En cualquier caso, estoy abierta a valorar el paquete completo."
            </em>
          </p>
        </blockquote>
        <p>
          Hablar de un rango, en vez de una cifra cerrada, da margen para negociar sin encerrarte ni regalar
          información de más. Y algo super importante: mejor no improvisar la cifra en medio de la conversación,
          esto es algo que se piensa antes, no en el momento.
        </p>
      </SeccionPost>

      <SeccionPost titulo="Calcula tu rango">
        <p>Hemos preparado un breve ejercicio que puede ayudarte a llegar preparada:</p>
        <ul>
          <li>
            <strong>Objetivo</strong>: lo que te gustaría conseguir.
          </li>
          <li>
            <strong>Mercado</strong>: lo que razonablemente se paga por tu perfil.
          </li>
          <li>
            <strong>Mínimo</strong>: el punto por debajo del cual la oportunidad deja de tener sentido.
          </li>
        </ul>
        <p>
          El mínimo no tiene por qué ser simplemente "<em>lo menos que aceptaría por desesperación</em>". Debería
          tener en cuenta tus necesidades reales y las condiciones globales del puesto, no solo el número final.
        </p>
        {/* INFOGRAFÍA: en el original de Ctrl+Ella va aquí; falta la imagen (ver descripción del PR). */}
      </SeccionPost>

      <SeccionPost titulo="No todo es salario">
        <p>
          Vale la pena mirar la compensación completa, no solo la cifra bruta anual. Ahí entran cosas como el
          teletrabajo, la flexibilidad horaria, las vacaciones, el bonus, la formación, el seguro médico, el
          equipamiento, el plan de carrera o cada cuánto se revisa el salario. La pregunta que ayuda aquí es
          sencilla: ¿qué condiciones hacen que una oferta sea realmente buena para ti, más allá del número?
        </p>
      </SeccionPost>

      <SeccionPost titulo="Negociar sin pedir perdón">
        <p>
          Es fácil caer en frases como "sé que quizá estoy pidiendo demasiado...", "no sé si será posible,
          pero..." o "me da un poco de vergüenza decirlo...". <strong>No hacen falta.</strong> Se puede decir de
          forma directa y profesional, sin justificarte durante cinco minutos:{" "}
          <em>"Por las responsabilidades del puesto y mi experiencia, esperaba una compensación más cercana a X."</em>
        </p>
        <p>Ser clara no es ser exigente.</p>
      </SeccionPost>

      <SeccionPost titulo="¿Y si te hacen una oferta?">
        <p>
          No tienes que aceptar en el momento, puedes perfectamente responder:{" "}
          <em>
            "Muchas gracias por la propuesta, me gustaría revisarla con calma y valorar el paquete completo antes
            de tomar una decisión."
          </em>
        </p>
        <p>
          Después, tómate el tiempo de revisar, comparar, preguntar, negociar y decidir, en ese orden. Algunas
          preguntas que conviene tener claras antes de decir que sí: si el salario es bruto anual, si existe
          bonus, cuándo se revisa, qué condiciones son negociables, si hay período de prueba y cómo funciona la
          progresión salarial.
        </p>
      </SeccionPost>

      <SeccionPost titulo="¿Y si te dicen que no?">
        <p>
          Negociar no significa conseguir siempre lo que pides. Si la empresa no puede mejorar la oferta ahora,
          puedes preguntar:{" "}
          <em>"¿Qué tendría que conseguir para revisar esta compensación en seis meses?"</em> Esa pregunta abre
          una conversación sobre objetivos, promoción, revisiones y crecimiento, y de paso te ayuda a ver si las
          promesas de mejora son concretas o solo palabras bonitas para cerrar el proceso.
        </p>
      </SeccionPost>

      <SeccionPost titulo="Señales de alerta en una oferta">
        <p>Algunas cosas que conviene mirar con lupa:</p>
        <ul>
          <li>"El salario es secundario, aquí venimos a aprender."</li>
          <li>Responsabilidades de senior con condiciones de junior.</li>
          <li>Evitan hablar de salario hasta el último momento.</li>
          <li>Prometen una futura subida sin explicar criterios ni fechas.</li>
          <li>Normalizan horas extra o disponibilidad constante.</li>
          <li>Presentan beneficios emocionales como sustituto de condiciones laborales reales.</li>
        </ul>
        <p>Una buena oportunidad no debería hacerte sentir culpable por preguntar cuánto vas a cobrar.</p>
      </SeccionPost>

      <SeccionPost titulo="Tu reto: prepara tu cifra antes de necesitarla">
        <NotaPost titulo="Tu reto">
          <p>
            Dedica <strong>20 minutos</strong> a definir tu posición:
          </p>
          <p>
            <strong>Mi puesto objetivo:</strong> ¿Para qué tipo de puesto estoy negociando?
          </p>
          <p>
            <strong>Mi rango de mercado:</strong> ¿Cuánto se está pagando por perfiles como el mío?
          </p>
          <p>
            <strong>Mi rango deseado:</strong> ¿Qué compensación quiero conseguir?
          </p>
          <p>
            <strong>Mi mínimo:</strong> ¿Cuál es el límite por debajo del que no aceptaría?
          </p>
          <p>
            <strong>Qué puedo aportar:</strong> ¿Qué experiencia, habilidades y resultados justifican mi valor?
          </p>
          <p>
            <strong>Qué valoro además del salario:</strong> Flexibilidad, teletrabajo, formación, vacaciones,
            crecimiento…
          </p>
        </NotaPost>
        <h3>Y después, haz algo todavía más importante:</h3>
        <p>
          <strong>Di tu cifra en voz alta. Muy alta!</strong> Porque muchas veces sabemos cuánto queremos cobrar.
          Lo difícil es <strong>decirlo sin disculparnos por ello</strong>.
        </p>
        <p>
          <strong>Tu valor no empieza cuando alguien te ofrece una cifra. Ya estaba ahí.</strong>
        </p>
      </SeccionPost>

      <SeccionPost titulo="Tu valor no debería ser un tema tabú">
        <p>
          Negociar no es entrar en una batalla con la empresa. Es sentarte en una conversación profesional
          sabiendo qué aportas, qué ofrece el mercado, qué necesitas y qué estás dispuesta a aceptar. No hace
          falta sentirse cómoda desde el primer día: la seguridad también se practica, edición tras edición,
          conversación tras conversación.
        </p>
        <p>
          Ya sabes cómo buscar oportunidades, presentar tu experiencia, hacer visible tu perfil, afrontar una
          entrevista y hablar de tus condiciones. Queda una última pregunta: ¿qué pasa cuando finalmente te dicen
          que sí? De eso hablaremos en la próxima edición.
        </p>
      </SeccionPost>
    </PlantillaPost>
  </>
);

export default SalarioTech;
