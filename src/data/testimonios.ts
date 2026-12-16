/*
 * Testimonios de la comunidad, en un solo sitio. Salen del formulario
 * «Testimonios FemCoders Club» (diciembre de 2026); los correos se quedan en
 * la hoja y no entran aquí.
 *
 * Cada testimonio respeta lo que pidió su autora:
 * - `firma` es el nombre tal como quiso aparecer (nombre y apellidos, solo el
 *   nombre o nada, si pidió no identificarse).
 * - `foto` solo existe si autorizó la de LinkedIn. Son recortes de la
 *   presentación de los equipos del piloto, en public/assets/testimonios/:
 *   las URL de LinkedIn caducan y no se enlazan.
 * - Todas autorizaron la web y las redes. Violeta no autorizó presentaciones
 *   ni materiales de difusión: este archivo es para la web.
 *
 * Los textos son los suyos; solo se corrigen erratas («encantaría»,
 * «mutuamente», «FemCoders Club»). Si alguien retira su permiso, se quita aquí
 * y desaparece de todas partes.
 */

export interface Testimonio {
  id: string;
  /** Sin firma, el testimonio es anónimo. */
  firma?: string;
  rol: string;
  /** Un párrafo por elemento. */
  texto: string[];
  /**
   * Frase literal del texto, para citarla sola: en un post o en el collage de
   * la portada. Sin ella, la portada cita el texto entero.
   */
  destacado?: string;
  /** Recorte de su foto de LinkedIn, solo si la autorizó. */
  foto?: string;
}

const PARTICIPANTE_PILOTO = "Participante del programa piloto con Vonage";

export const TESTIMONIOS: Testimonio[] = [
  {
    id: "violeta",
    foto: "/assets/testimonios/violeta.jpg",
    firma: "Violeta",
    rol: PARTICIPANTE_PILOTO,
    texto: [
      "He aprendido que no estaba sola cuando he tenido algún problema o cuando me atascaba con el código y que hay muchos más roles acompañando al dev.",
    ],
    destacado:
      "He aprendido que no estaba sola cuando he tenido algún problema o cuando me atascaba con el código y que hay muchos más roles acompañando al dev.",
  },
  {
    id: "andrea",
    firma: "Andrea",
    rol: PARTICIPANTE_PILOTO,
    texto: [
      "No es la primera vez que participo en una actividad organizada por FemCoders Club, pero sí la primera que participo codo con codo con personas de la asociación. Solo tengo buenas palabras para describir la experiencia. Ya me lo parecía las veces que fui a algún taller o charla, pero ahora lo puedo decir con convencimiento: FemCoders Club es una comunidad acogedora, que pone a disposición de todas los recursos que tiene para poder apoyarse mutuamente, ya sea organizando talleres, charlas, eventos diversos o este maravilloso programa piloto con Vonage. Me siento muy agradecida con la asociación, con la mentora y las compis con las que he estado trabajando estas últimas semanas. He aprendido a trabajar con SDD, a empezar a usar un agente de IA, a desarrollar una aplicación más real... Me encantaría poder seguir colaborando y participar de otras actividades del estilo y, por supuesto, ir a más charlas y talleres! Puede que incluso plantearme organizar alguno... ¿quién sabe? Muchísimas gracias por todo lo que hacéis, de verdad <3 Os lo agradezco de corazón.",
    ],
    destacado:
      "FemCoders Club es una comunidad acogedora, que pone a disposición de todas los recursos que tiene para poder apoyarse mutuamente, ya sea organizando talleres, charlas, eventos diversos o este maravilloso programa piloto con Vonage.",
  },
  {
    id: "cande-zamora",
    foto: "/assets/testimonios/cande-zamora.jpg",
    firma: "Cande Zamora",
    rol: PARTICIPANTE_PILOTO,
    texto: [
      "He aprendido que la comunicación es muy importante aunque se trabaje de manera remota. También me llevo una grata experiencia no solo por el proyecto, sino también con mis compañeras y mentora porque he trabajado con un equipo que es responsable y comprometido.",
    ],
  },
  {
    // Pidió no identificarse: sin firma y sin foto, aunque autorizó la de LinkedIn.
    id: "anonimo-piloto-1",
    rol: PARTICIPANTE_PILOTO,
    texto: [
      "Formar parte de FemCoders Club me ha permitido trabajar en un proyecto real y aprender mucho más de lo que esperaba: trabajar en equipo, recibir revisiones de código y mejorar con cada comentario. Me llevo más confianza en mí misma y la sensación de pertenecer a una comunidad que te apoya. He conocido a mi mentora Elvia que sabe mucho, y también a Irina, además de mis compañeras.",
    ],
    destacado:
      "Formar parte de FemCoders Club me ha permitido trabajar en un proyecto real y aprender mucho más de lo que esperaba: trabajar en equipo, recibir revisiones de código y mejorar con cada comentario. Me llevo más confianza en mí misma y la sensación de pertenecer a una comunidad que te apoya.",
  },
  {
    id: "kat-leverton",
    foto: "/assets/testimonios/kat-leverton.jpg",
    firma: "Kat Leverton",
    rol: PARTICIPANTE_PILOTO,
    texto: [
      "El proyecto piloto ha sido una oportunidad fantástica para crear un servicio completo con las API de Vonage, con cursos y créditos para practicar, y una experiencia de la que me llevo muchísimo. Gracias a un equipo con un talento enorme y a Irina, nuestra mentora y tech lead, que lo ha preparado todo al detalle, nos ha proporcionado siempre feedback buenísimo y ha sabido tanto exigirnos como apoyarnos.",
    ],
    destacado:
      "El proyecto piloto ha sido una oportunidad fantástica para crear un servicio completo con las API de Vonage, con cursos y créditos para practicar, y una experiencia de la que me llevo muchísimo.",
  },
  {
    id: "gabriela-bustamante",
    foto: "/assets/testimonios/gabriela-bustamante.jpg",
    firma: "Gabriela Bustamante",
    rol: "Mentora y tech lead del programa piloto con Vonage",
    texto: [
      "Mi participación en el programa piloto de FemCoders Club y Vonage ha sido una experiencia de aprendizaje y crecimiento tanto profesional como personal.",
      "He tenido la oportunidad de asumir el doble reto de ser mentora y responsable técnica de un equipo, liderando el desarrollo de un proyecto que integra las APIs de comunicación de Vonage para automatizar la gestión de reservas de un restaurante.",
      "Esta experiencia me ha permitido ampliar mis conocimientos técnicos, pero también desarrollar competencias que van mucho más allá de la programación: la planificación, la toma de decisiones, la comunicación, la coordinación de un equipo y el acompañamiento de otras desarrolladoras en su proceso de aprendizaje.",
      "Uno de los aspectos que más valoro es haber podido compartir mis conocimientos mientras seguía aprendiendo. Ser mentora no significa tener todas las respuestas, sino también saber escuchar, investigar, afrontar retos y buscar soluciones en equipo.",
      "Formar parte de FemCoders Club me ha permitido conocer a otras profesionales, compartir experiencias y asumir retos que me han ayudado a salir de mi zona de confort y a ganar confianza en mis capacidades.",
      "Creo que iniciativas como esta son especialmente valiosas porque no solo facilitan el aprendizaje de nuevas tecnologías, sino que también generan oportunidades reales para que las mujeres podamos crecer, colaborar, asumir responsabilidades y dar visibilidad a nuestro talento dentro del sector tecnológico.",
      "Estoy muy agradecida por la confianza depositada en mí y por la oportunidad de formar parte de esta iniciativa.",
    ],
    destacado:
      "Uno de los aspectos que más valoro es haber podido compartir mis conocimientos mientras seguía aprendiendo. Ser mentora no significa tener todas las respuestas, sino también saber escuchar, investigar, afrontar retos y buscar soluciones en equipo.",
  },
  {
    id: "ines-salvans",
    foto: "/assets/testimonios/ines-salvans.jpg",
    // En el formulario escribió «Ines»; su nombre correcto, como en el certificado, lleva tilde.
    firma: "Inés Salvans",
    rol: PARTICIPANTE_PILOTO,
    texto: [
      "Ha sido una experiencia muy enriquecedora, en la que he aprendido nuevos lenguajes y tecnologías, soluciones, formas muy estructuradas de trabajar tanto en equipo como con la IA y unas compañeras que son muy buenas profesionales! Ha sido todo un acierto tener a Gabriela como Project Manager/Tech Lead y la verdad he tenido mucha suerte también con las demás compañeras. El apoyo de FemCoders ha sido pleno y también el de Vonage. ¡Muchas gracias!",
    ],
    destacado:
      "Ha sido una experiencia muy enriquecedora, en la que he aprendido nuevos lenguajes y tecnologías, soluciones, formas muy estructuradas de trabajar tanto en equipo como con la IA y unas compañeras que son muy buenas profesionales!",
  },
  {
    id: "joana",
    firma: "Joana",
    rol: PARTICIPANTE_PILOTO,
    texto: [
      "Ha sido una muy buena experiencia, he podido compartir tiempo y aprendizajes con mujeres muy capaces, muy dispuestas a dar lo mejor de sí mismas. He descubierto una comunidad que creo que aporta mucho al sector, formando tanto en hard como en soft skills. Considero que es importante dar visibilidad y acompañamiento a nuevas compañeras para entrar en este sector que avanza rápido. He participado en el programa piloto de FemCoders Club y Vonage, ha sido muy interesante por varios motivos: tanto por el trabajo junto a las compañeras y mentora, como por haber podido conocer el ecosistema de Vonage, que ofrece muchos recursos formativos. Creo que hacen falta más iniciativas como esta. ¡Muchas gracias!",
    ],
    destacado:
      "He descubierto una comunidad que creo que aporta mucho al sector, formando tanto en hard como en soft skills.",
  },
  {
    id: "alba",
    foto: "/assets/testimonios/alba.jpg",
    // Pidió nombre y apellidos; en el formulario solo escribió el nombre, y el
    // apellido sale de la presentación de los equipos del piloto.
    firma: "Alba Riera",
    rol: PARTICIPANTE_PILOTO,
    texto: ["Ha sido un reto."],
  },
];

export const testimoniosDestacados = (ids: string[]): Testimonio[] =>
  ids.map((id) => {
    const testimonio = TESTIMONIOS.find((t) => t.id === id);
    if (!testimonio?.destacado) {
      throw new Error(`El testimonio «${id}» no existe o no tiene frase destacada.`);
    }
    return testimonio;
  });
