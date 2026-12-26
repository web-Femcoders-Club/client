import automaticas from "./cifrasAutomaticas.json";
import { COLABORADORAS } from "./colaboradoras";

/*
 * Cifras de la comunidad que muestra la web, en un solo sitio. Las leen Inicio,
 * /equipo, /eventos, «Quiénes somos», las metas y el JSON-LD del prerender y la
 * cabecera de llms.txt: ninguna página lleva la suya escrita a mano.
 *
 * - `mujeres`: fija por decisión del equipo (26 de diciembre de 2026). No sale
 *   del servidor; se cambia aquí.
 * - `eventos`: los celebrados, también los que no se listan en /eventos. Los
 *   escribe scripts/actualizarCifras.ts en cada build.
 * - `empresas`: empresas y organizaciones, las que haya en colaboradoras.ts.
 *
 * Los posts no leen de aquí: cada uno guarda la cifra de su fecha.
 */
export const CIFRAS_COMUNIDAD = {
  mujeres: 1600,
  eventos: automaticas.eventos,
  empresas: COLABORADORAS.length,
};

/** 1600 -> «1.600». `toLocaleString("es-ES")` no separa los números de cuatro cifras. */
export const conMiles = (n: number, separador = "."): string =>
  String(n).replace(/\B(?=(\d{3})+$)/g, separador);

/*
 * Recursos abiertos para aprender. Comprobado el 5 de octubre de 2026:
 * repositorios públicos de github.com/femcodersclub y artículos publicados en
 * /recursos (sin contar noticias). No se piden a GitHub al cargar la página
 * para no depender de un servicio externo; hay que actualizarlos a mano.
 */
export const RECURSOS_ABIERTOS = {
  repositoriosGithub: 29,
  articulosTecnicos: 34,
} as const;

export const ANIO_FUNDACION = 2023;
