export type Slide =
  | {
      kind: "cover";
      title: string;
      subtitle?: string;
      footer: string;
    }
  | {
      kind: "intention";
      title: string;
      lead: string;
      body: string;
    }
  | {
      kind: "parts";
      title: string;
      subtitle: string;
      label: string;
      cards: readonly string[];
    }
  | {
      kind: "how";
      title: string;
      cards: readonly string[];
    }
  | {
      kind: "compare";
      title: string;
      headers: readonly [string, string, string];
      rows: readonly { label: string; typical: string; grok: string }[];
    }
  | {
      kind: "repeat";
      title: string;
      body: string;
    }
  | {
      kind: "ask";
      title: string;
      bad: string;
      good: string;
    }
  | {
      kind: "start";
      title: string;
      steps: readonly string[];
      note: string;
    }
  | {
      kind: "advisory";
      title: string;
      items: readonly string[];
      closing: string;
    };

export const slides: readonly Slide[] = [
  {
    kind: "cover",
    title: "El empleado que no se cansa",
    subtitle: "Lo que necesita saber antes de empezar",
    footer: "Emmanuel Agüero · Build Ambassador in the SpaceXSI Community",
  },
  {
    kind: "intention",
    title: "Mi intención",
    lead: "Hacerle la vida más fácil.",
    body: "Sea una persona, un emprendedor o una empresa grande, todos tenemos tareas manuales que se repiten. Muchas se pueden automatizar.",
  },
  {
    kind: "parts",
    title: "¿Qué es Grok Bot?",
    subtitle: "Un asistente que hace trabajo por usted.",
    label: "Tiene tres partes:",
    cards: [
      "Una tarea clara",
      "Las apps que usted le conecta (Gmail, calendario, Drive…)",
      "Su propia computadora en la nube",
    ],
  },
  {
    kind: "how",
    title: "¿Cómo trabaja?",
    cards: [
      "Arranca solo, a cierta hora o cuando le llega un mensaje.",
      "Recuerda sus preferencias.",
      "Varios bots se pasan el trabajo entre ellos.",
    ],
  },
  {
    kind: "compare",
    title: "Si viene de ChatGPT o Claude",
    headers: ["", "Uso típico de ChatGPT o Claude", "Grok Bot"],
    rows: [
      {
        label: "Cómo se usa",
        typical: "Usted pregunta y recibe respuesta",
        grok: "Usted le encarga un trabajo y lo hace",
      },
      {
        label: "Dónde trabaja",
        typical: "En la ventana del chat",
        grok: "En su propia computadora en la nube",
      },
      {
        label: "Sus apps",
        typical: "Copia y pega entre apps",
        grok: "Se conecta a sus apps",
      },
      {
        label: "Cuándo trabaja",
        typical: "Cuando usted le escribe",
        grok: "También solo, con rutinas",
      },
      {
        label: "Cómo arranca",
        typical: "Explicando todo desde cero",
        grok: "Con memoria y bots ya armados",
      },
    ],
  },
  {
    kind: "repeat",
    title: "Lo que funciona, se repite",
    body: "Cuando una tarea sale bien, el bot la guarda como receta y la repite cada vez que usted se la pida.",
  },
  {
    kind: "ask",
    title: "Pídale como a un compañero nuevo",
    bad: "Hágame un reporte.",
    good: "Quiero un reporte de una página con las ventas de la semana, en PDF.",
  },
  {
    kind: "start",
    title: "Cómo empezar",
    steps: [
      "Cree su cuenta",
      "Cuéntele quién es y a qué se dedica",
      "Conecte sus apps",
      "Dele su primera tarea",
    ],
    note: "Nunca pegue contraseñas en el chat.",
  },
  {
    kind: "advisory",
    title: "La asesoría",
    items: [
      "Diagnóstico previo: sus pain points y qué optimizar con Grok Bot, para no llegar desde cero",
      "Sesión personalizada, con las horas que se necesiten",
      "Explicamos la herramienta, damos un norte y creamos la base de cada bot para que el equipo siga solo",
      "Soporte de Emmanuel de por vida",
    ],
    closing: "Se va con bots funcionando, no solo con teoría.",
  },
  {
    kind: "cover",
    title: "¿Arrancamos?",
    footer: "Contenido independiente, sin afiliación ni respaldo de Grok Bot.",
  },
];
