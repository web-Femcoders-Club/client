import { useId } from "react";
import { ExternalLink } from "lucide-react";
import "./EncuestaComunidad.css";

/*
 * Encuesta de experiencia en la comunidad. Las respuestas llegan al Drive del
 * equipo por Google Forms: la web no guarda nada, solo enlaza.
 *
 * Sale en la portada, dentro de los testimonios (visitantes), y en /welcome
 * (usuarias registradas). Cuando la encuesta cierre, se quita este componente
 * de esas dos páginas; la URL y el texto viven solo aquí.
 *
 * Dos aspectos:
 * - `tarjeta` (/welcome): tarjeta blanca con su propio h2.
 * - `voz` (portada): el bocadillo vacío de «tu voz» junto a los testimonios,
 *   con h3, porque va dentro de esa sección.
 */
const URL_ENCUESTA =
  "https://docs.google.com/forms/d/e/1FAIpQLSe14x8Ws4LwHrFI-Gju7fTlk3_bNLKsZT4FdkvgLWSn_nt-Gg/viewform";

const EncuestaComunidad: React.FC<{ variante?: "tarjeta" | "voz" }> = ({
  variante = "tarjeta",
}) => {
  const tituloId = useId();
  const esVoz = variante === "voz";
  const Titulo = esVoz ? "h3" : "h2";

  return (
    <section
      className={esVoz ? "encuesta encuesta--voz" : "encuesta fc-tarjeta"}
      aria-labelledby={tituloId}
    >
      <div className="encuesta__texto">
        <div className="encuesta__cabecera">
          {esVoz && (
            <div className="encuesta__tu" aria-hidden="true">
              Tú
            </div>
          )}
          <div>
            <p className="fc-antetitulo fc-antetitulo--naranja">Tu opinión cuenta</p>
            <Titulo id={tituloId} className="encuesta__titulo">
              ¿Cómo estás viviendo la comunidad?
            </Titulo>
          </div>
        </div>
        <p className="encuesta__parrafo">
          Queremos saber qué te está aportando FemCoders Club y qué podemos
          seguir mejorando. Te llevará solo unos minutos, y tus respuestas nos
          ayudan a crear más espacios y oportunidades en tecnología.
        </p>
      </div>

      <div className="encuesta__accion">
        {/*
          A la vista, el icono basta. El lector no ve el icono, así que a él se
          le dice con texto que se abre otra pestaña (WCAG 3.2.5, AAA).
        */}
        <a
          href={URL_ENCUESTA}
          target="_blank"
          rel="noopener noreferrer"
          className="fc-boton fc-boton--noche"
        >
          Responder la encuesta
          <ExternalLink aria-hidden="true" />
          <span className="fc-solo-lector">(se abre en una pestaña nueva)</span>
        </a>
      </div>
    </section>
  );
};

export default EncuestaComunidad;
