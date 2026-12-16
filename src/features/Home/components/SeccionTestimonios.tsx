import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Quote } from "lucide-react";
import OptimizedImage from "../../../components/OptimizedImage";
import BotonRotacion from "../../../components/ui/BotonRotacion";
import EncuestaComunidad from "../../../components/EncuestaComunidad/EncuestaComunidad";
import { useRotacion } from "../../../hooks/useRotacion";
import { TESTIMONIOS, type Testimonio } from "../../../data/testimonios";
import "./SeccionTestimonios.css";

type Formato = "comillas" | "cima" | "bocadillo" | "lateral";

interface Hueco {
  formato: Formato;
  /** Ids de src/data/testimonios.ts, en el orden en que se relevan. */
  ids: string[];
}

/*
 * Qué voz va en cada hueco del collage. Cada testimonio sale una vez en cada
 * disposición; uno nuevo en testimonios.ts no aparece hasta que se reparte aquí.
 * Las voces de un hueco tienen largos parecidos: la tarjeta mide lo que la más
 * larga y así no cambia de tamaño al relevarse. «cima» pide foto.
 *
 * Cambian de uno en uno, del último hueco al primero, así que se alternan las
 * columnas. El primero, el que se lee antes, es el último en cambiar: quien
 * llega con un lector no se encuentra la voz cambiada nada más empezar.
 */
const HUECOS_ANCHO: Hueco[] = [
  { formato: "comillas", ids: ["gabriela-bustamante", "andrea", "ines-salvans"] },
  { formato: "bocadillo", ids: ["cande-zamora", "anonimo-piloto-1"] },
  { formato: "cima", ids: ["violeta", "kat-leverton"] },
  { formato: "lateral", ids: ["alba", "joana"] },
];
const COLUMNAS_ANCHO = [
  [0, 2],
  [1, 3],
];

// En estrecho, un solo bocadillo por el que pasan todas.
const HUECOS_ESTRECHO: Hueco[] = [
  {
    formato: "bocadillo",
    ids: [
      "violeta",
      "gabriela-bustamante",
      "joana",
      "cande-zamora",
      "kat-leverton",
      "andrea",
      "alba",
      "ines-salvans",
      "anonimo-piloto-1",
    ],
  },
];

/*
 * Ritmo ambiental: un cambio cada SEGUNDOS_ENTRE_CAMBIOS en todo el collage
 * (con cuatro huecos, cada voz se queda unos 28 s). Con un solo hueco, en
 * móvil, cada voz se queda al menos SEGUNDOS_PARA_LEER, lo que lleva leer la
 * más larga sin prisa.
 */
const SEGUNDOS_ENTRE_CAMBIOS = 7;
const SEGUNDOS_PARA_LEER = 16;
/** El primer relevo llega antes, para que se note que las voces cambian. */
const SEGUNDOS_PRIMER_CAMBIO = 3;

// Estrecho también en pantallas bajas (móvil en horizontal, zoom al 200 % en
// un portátil): con dos columnas, la tarjeta más alta no cabe bajo la cabecera.
const ESTRECHO = "(max-width: 39.99rem), (max-height: 30rem)";

const suscribirEstrecho = (aviso: () => void) => {
  const consulta = window.matchMedia(ESTRECHO);
  consulta.addEventListener("change", aviso);
  return () => consulta.removeEventListener("change", aviso);
};
const esEstrecho = () => window.matchMedia(ESTRECHO).matches;

const buscar = (id: string): Testimonio => {
  const testimonio = TESTIMONIOS.find((t) => t.id === id);
  if (!testimonio) throw new Error(`SeccionTestimonios: no existe el testimonio «${id}».`);
  return testimonio;
};

const iniciales = (firma: string) =>
  firma
    .split(" ")
    .map((palabra) => palabra[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

/*
 * La foto o, sin permiso de foto, las iniciales; el testimonio anónimo lleva
 * unas comillas. Decorativa: el nombre va escrito al lado, y un alt con el
 * nombre lo haría oír dos veces.
 */
const Avatar: React.FC<{ testimonio: Testimonio }> = ({ testimonio }) =>
  testimonio.foto ? (
    <OptimizedImage src={testimonio.foto} alt="" className="voz__foto" />
  ) : (
    <div className="voz__foto voz__foto--iniciales" aria-hidden="true">
      {testimonio.firma ? iniciales(testimonio.firma) : <Quote />}
    </div>
  );

const Voz: React.FC<{ testimonio: Testimonio; formato: Formato; activa: boolean }> = ({
  testimonio,
  formato,
  activa,
}) => {
  const cita = testimonio.destacado ?? testimonio.texto.join(" ");
  const corta = cita.length < 40;
  const firma = (
    <>
      <p className="voz__nombre">{testimonio.firma ?? "Testimonio anónimo"}</p>
      <p className="voz__rol">{testimonio.rol}</p>
    </>
  );

  return (
    // El figcaption, hijo directo y último del figure: así el HTML es válido y
    // la firma queda asociada a la cita.
    <figure className={`voz voz--${formato}${activa ? " voz--activa" : ""}`}>
      {(formato === "cima" || formato === "lateral") && <Avatar testimonio={testimonio} />}
      <blockquote className={`voz__cita${corta ? " voz__cita--corta" : ""}`}>
        <p>{cita}</p>
      </blockquote>
      {formato === "comillas" && <Quote className="voz__comillas" aria-hidden="true" />}
      {formato === "cima" || formato === "lateral" ? (
        <figcaption className="voz__firma">{firma}</figcaption>
      ) : (
        <figcaption className="voz__firma">
          <Avatar testimonio={testimonio} />
          <div>{firma}</div>
        </figcaption>
      )}
    </figure>
  );
};

/*
 * Testimonios de la portada, unidos a la encuesta de la comunidad: las voces
 * del piloto y, al lado, el hueco para la tuya.
 *
 * Un collage de bocadillos que cabe en una pantalla: cada hueco enseña una voz
 * y las va relevando con un fundido, de una en una y alternando huecos, para
 * que nunca cambien todas a la vez. El relevo usa `useRotacion`, como los
 * carruseles: se para con el ratón encima o el foco de teclado dentro, tiene
 * botón para detenerlo (WCAG 2.2.2) y con «reducir movimiento» arranca
 * detenido. Las voces que no se ven están ocultas también para el lector.
 *
 * Accesibilidad: AA en el tiempo (2.2.2), no AAA (2.2.3). Con el relevo
 * detenido solo se leen las voces que estén a la vista. Irina decidió el 16 de
 * diciembre de 2026 no añadir botones de anterior y siguiente ni una lista
 * oculta: es una animación ambiental que se puede parar, y la sección ya
 * tiene bastantes controles.
 */
const SeccionTestimonios: React.FC = () => {
  const estrecho = useSyncExternalStore(suscribirEstrecho, esEstrecho, () => false);
  const huecos = estrecho ? HUECOS_ESTRECHO : HUECOS_ANCHO;
  const [paso, setPaso] = useState(0);
  const seccion = useRef<HTMLElement>(null);
  const [aLaVista, setALaVista] = useState(false);

  // El relevo solo corre con la sección en pantalla: está muy abajo en la
  // portada, y si no, el primer cambio pasaría antes de que nadie llegue.
  useEffect(() => {
    const elemento = seccion.current;
    if (!elemento || typeof IntersectionObserver === "undefined") {
      setALaVista(true);
      return;
    }
    // Cuenta como vista en cuanto entra en el 75 % de arriba de la pantalla. Un
    // umbral relativo a su alto no valdría: con zoom al 400 % la sección mide
    // varias pantallas y nunca se ve un 25 % de ella.
    const observador = new IntersectionObserver(([entrada]) => setALaVista(entrada.isIntersecting), {
      rootMargin: "0px 0px -25% 0px",
    });
    observador.observe(elemento);
    return () => observador.disconnect();
  }, []);

  const { girando, avanzando, alternar, pausaAlInteractuar } = useRotacion(
    () => setPaso((p) => p + 1),
    Math.max(SEGUNDOS_ENTRE_CAMBIOS, SEGUNDOS_PARA_LEER / huecos.length) * 1000,
    true,
    paso,
    // Fuera de pantalla es una pausa, no una parada: el botón sigue diciendo
    // «Detener» y vuelve a girar al volver a la sección.
    !aLaVista,
  );

  useEffect(() => {
    if (paso !== 0 || !avanzando) return;
    const temporizador = window.setTimeout(() => setPaso(1), SEGUNDOS_PRIMER_CAMBIO * 1000);
    return () => window.clearTimeout(temporizador);
  }, [paso, avanzando]);

  /*
   * En cada paso cambia un hueco, por turnos y empezando por el último. Las
   * veces que ha cambiado el hueco `h` tras `paso` pasos son ⌊(paso + h) / H⌋.
   */
  const vozActiva = (h: number) => Math.floor((paso + h) / huecos.length) % huecos[h].ids.length;

  const pintarHueco = (h: number) => (
    <div className="testimonios__hueco" key={h}>
      {huecos[h].ids.map((id, i) => (
        <Voz key={id} testimonio={buscar(id)} formato={huecos[h].formato} activa={i === vozActiva(h)} />
      ))}
    </div>
  );

  const mandos = (
    <div className="testimonios__mandos">
      <BotonRotacion
        girando={girando}
        alAlternar={alternar}
        de="testimonios"
        controla="testimonios-collage"
      />
    </div>
  );

  return (
    <section
      ref={seccion}
      className="testimonios bg4 fc-manchas"
      aria-labelledby="testimonios-titulo"
    >
      <div className="testimonios__contenedor">
        <div className="testimonios__intro">
          <p className="fc-antetitulo fc-antetitulo--naranja">Testimonios</p>
          <h2 className="fc-titulo-seccion testimonios__titulo" id="testimonios-titulo">
            Lo que nos cuenta la comunidad
          </h2>
          <p className="testimonios__entradilla">
            Participantes y mentoras de nuestro primer programa piloto con Vonage cuentan, con sus
            propias palabras, cómo han vivido estas semanas de código y comunidad.
          </p>
        </div>

        <div
          className={`testimonios__collage testimonios__collage--${estrecho ? "estrecho" : "ancho"}`}
          id="testimonios-collage"
          {...pausaAlInteractuar}
        >
          {/*
            El botón va antes que las voces, como pide el patrón de carrusel:
            quien lee con lector lo encuentra antes que lo que cambia. Y va
            siempre en el mismo sitio del árbol: si cambiara de padre al cruzar
            el ancho, React lo montaría de nuevo y quien lo tuviera enfocado
            perdería el foco. El CSS lo coloca, debajo, en cada modo.
          */}
          {mandos}
          {estrecho
            ? pintarHueco(0)
            : COLUMNAS_ANCHO.map((columna) => (
                <div className="testimonios__columna" key={columna.join("-")}>
                  {columna.map(pintarHueco)}
                </div>
              ))}
        </div>

        <div className="testimonios__encuesta">
          <EncuestaComunidad variante="voz" />
        </div>
      </div>
    </section>
  );
};

export default SeccionTestimonios;
