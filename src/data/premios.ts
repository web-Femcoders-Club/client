/*
 * Premios que ha recibido FemCoders Club, en un solo sitio. Los leen:
 * - el pie de página y la presentación de «Quiénes somos»: un sello que
 *   enlaza a la noticia (Footer.tsx, SeccionPresentacion.tsx);
 * - el texto de «Quiénes somos» para el HTML servido y public/llms.txt
 *   (scripts/contenidoQuienesSomos.ts);
 * - el JSON-LD de la Organization (`award`), en la portada y en «Quiénes
 *   somos» (scripts/prerenderMeta.ts y scripts/spaRoutesMeta.ts).
 *
 * Sin React: lo importa también el build, que corre en Node.
 *
 * Solo premios de la asociación. Los de un equipo en un hackathon (el de
 * Vonage en HackBarna AI Summit 26) se cuentan en su noticia, no aquí.
 */

export interface Premio {
  /** Nombre oficial del premio. */
  nombre: string;
  /** Certamen o entrega en que se recibió. */
  certamen: string;
  /** Fecha de la entrega, AAAA-MM-DD. */
  fecha: string;
  /** Ruta de la noticia que lo cuenta. */
  noticia: string;
}

export const PREMIOS: Premio[] = [
  {
    nombre: "STEM Ecosystem Professional Career",
    certamen: "STEM Awards Barcelona 2026",
    fecha: "2026-11-10",
    noticia: "/noticias/femcoders-club-stem-awards-barcelona-2026",
  },
];

const anio = (premio: Premio) => premio.fecha.slice(0, 4);

/** «Premio STEM Ecosystem Professional Career 2026»: el sello del pie. */
export const nombreCorto = (premio: Premio) => `Premio ${premio.nombre} ${anio(premio)}`;

/** Para `award` de schema.org, que es texto: nombre y certamen. */
export const premioParaJsonLd = (premio: Premio) => `${premio.nombre} (${premio.certamen})`;
