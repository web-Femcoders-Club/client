/**
 * Escribe en src/data/cifrasAutomaticas.json las cifras que calcula el servidor.
 *
 * Va al principio del prebuild, así que cada despliegue sale con la cifra del
 * día. Se hace en el build y no en el navegador para que las personas, Google y
 * los modelos que no ejecutan JavaScript lean lo mismo.
 *
 * Si el servidor no responde, se conserva la última cifra y el build sigue.
 */
import { readFileSync, writeFileSync } from "fs";
import { dirname, resolve } from "path";
import { fileURLToPath } from "url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const SALIDA = resolve(ROOT, "src/data/cifrasAutomaticas.json");
const API = process.env.VITE_API_URL || "https://server-femcoders.up.railway.app";

const anteriores = JSON.parse(readFileSync(SALIDA, "utf-8")) as { eventos: number };

try {
  const respuesta = await fetch(`${API}/events/api/total`, { signal: AbortSignal.timeout(15000) });
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);

  const { total } = (await respuesta.json()) as { total?: unknown };
  if (typeof total !== "number" || !Number.isInteger(total) || total <= 0) {
    throw new Error("el total no es un número válido");
  }

  writeFileSync(SALIDA, JSON.stringify({ eventos: total }, null, 2) + "\n");
  console.log(`✅ Cifras: ${total} eventos`);
} catch (error) {
  const motivo = error instanceof Error ? error.message : String(error);
  console.warn(`⚠️  Cifras sin actualizar (${motivo}): se queda en ${anteriores.eventos} eventos`);
}
