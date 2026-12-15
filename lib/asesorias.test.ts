import { asesoriasUi, getAdvisory, landingCopy, landingWhatsappMessage, whatsappUrl } from "./asesorias";
import { LINKS } from "./content";

const MESSAGE = "Hola, vengo por El empleado que no se cansa";
const MESSAGE_EN = "Hi, I'm here for The employee who never gets tired";

test("landing WhatsApp link reuses the site number and the funnel message", () => {
  expect(LINKS.whatsapp).toBe("https://wa.me/50684339541");
  expect(landingWhatsappMessage("es")).toBe(MESSAGE);
  expect(whatsappUrl(MESSAGE)).toBe(
    "https://wa.me/50684339541?text=Hola%2C%20vengo%20por%20El%20empleado%20que%20no%20se%20cansa"
  );
  expect(landingWhatsappMessage("en")).toBe(MESSAGE_EN);
  expect(whatsappUrl(MESSAGE_EN)).toBe(
    "https://wa.me/50684339541?text=Hi%2C%20I'm%20here%20for%20The%20employee%20who%20never%20gets%20tired"
  );
});

test("landing promise is a 90-minute session plus seven days of questions", () => {
  const es = getAdvisory("el-empleado-que-no-se-cansa")!.es;
  const en = getAdvisory("el-empleado-que-no-se-cansa")!.en;
  expect(es.duration).toBe("Unos 90 minutos");
  expect(es.deliverables).toContain("Tus primeras tareas funcionando");
  expect(es.about).toEqual([
    "Diagnóstico previo de lo que te quita tiempo.",
    "En la sesión te enseño a usar Grok Bot y salís con tus primeras tareas funcionando.",
    "7 días de dudas por WhatsApp.",
  ]);
  expect(landingCopy.es.promise).toBe(
    "Diagnóstico previo, una sesión de 90 minutos y 7 días de dudas por WhatsApp."
  );
  expect(en.duration).toBe("About 90 minutes");
  expect(en.deliverables).toContain("Your first tasks running");
  expect(en.about[1]).toContain("your first tasks running");
  expect(landingCopy.en.promise).toBe(
    "A diagnosis beforehand, a 90-minute session, and 7 days of questions on WhatsApp."
  );
  const blob = JSON.stringify({ es, en, landing: landingCopy, ui: asesoriasUi });
  expect(blob).not.toMatch(/pain points|por vida|horas que se necesiten|as many hours|lifetime support|base de cada bot|base de tus bots|base of each bot/i);
});

test("landing adds the diagnosis headline, three steps, and illustrative industries", () => {
  expect(landingCopy.es.valueProp).toBe("Estudio tu negocio y te digo qué automatizar");
  expect(landingCopy.en.valueProp).toBe("I study your business and tell you what to automate");
  expect(landingCopy.es.grokBot).toBe(
    "Grok Bot es un asistente con inteligencia artificial que contesta mensajes, manda recordatorios y hace tareas repetidas por vos."
  );
  expect(landingCopy.en.grokBot).toBe(
    "Grok Bot is an AI assistant that answers messages, sends reminders, and does repetitive tasks for you."
  );
  expect(landingCopy.es.stepsHeading).toBe("Cómo funciona");
  expect(landingCopy.en.stepsHeading).toBe("How it works");
  expect(landingCopy.es.steps).toEqual([
    "Diagnóstico previo de lo que te quita tiempo.",
    "Una sesión de unos 90 minutos donde te enseño y salís con tus primeras tareas funcionando.",
    "7 días de dudas por WhatsApp.",
  ]);
  expect(landingCopy.en.steps).toEqual([
    "A prior diagnosis of what takes your time.",
    "A session of about 90 minutes where I teach you and you leave with your first tasks running.",
    "7 days of questions on WhatsApp.",
  ]);
  expect(landingCopy.es.industriesNote).toBe("Ejemplos ilustrativos, no son clientes reales");
  expect(landingCopy.en.industriesNote).toBe("Illustrative examples, not real clients");
  expect(landingCopy.es.industries.map((item) => item.name)).toEqual([
    "Mueblería",
    "Clínica dental",
    "Boutique",
    "Veterinaria",
  ]);
  for (const lang of ["es", "en"] as const) {
    expect(landingCopy[lang].industries).toHaveLength(4);
    for (const industry of landingCopy[lang].industries) {
      expect(industry.tasks).toHaveLength(3);
    }
  }
  expect(JSON.stringify(landingCopy)).not.toMatch(/\$\s?\d|USD|₡|testimonio/);
});

test("catalog prefill stays the longer advisory message", () => {
  const copy = getAdvisory("el-empleado-que-no-se-cansa")!.es;
  expect(copy.whatsappMessage).toContain("me interesa la asesoría");
  expect(copy.whatsappMessage).not.toBe(MESSAGE);
});

test("spanish bio says fundador and the subscription note says sesión", () => {
  expect(landingCopy.es.bio).toBe(
    "Soy Emmanuel Agüero, ingeniero de software y fundador en Costa Rica. Uso bots para automatizar mi propio negocio."
  );
  expect(landingCopy.en.bio).toBe(
    "I'm Emmanuel Agüero, a software engineer and founder in Costa Rica. I use bots to automate my own business."
  );
  const es = getAdvisory("el-empleado-que-no-se-cansa")!.es;
  const en = getAdvisory("el-empleado-que-no-se-cansa")!.en;
  expect(es.disclaimers[1]).toBe(
    "La suscripción a Grok Bot es un pago mensual aparte, que se paga directamente a la herramienta, y no está incluida en la sesión."
  );
  expect(en.disclaimers[1]).toBe(
    "A Grok Bot subscription is a separate monthly fee paid directly to the tool and is not included in the session."
  );
  expect(es.disclaimers[0]).toContain("oficial");
  expect(es.payment).toBe("Pago único · SINPE Móvil o transferencia");
});

test("landing FAQ has six questions with the session account copy", () => {
  expect(landingCopy.es.faq).toEqual([
    {
      question: "¿Necesito saber de tecnología?",
      answer: "No. Te lo enseño en la sesión.",
    },
    {
      question: "¿Qué necesito tener?",
      answer:
        "Tu computadora y una cuenta de Grok Bot. Si no la tenés, te ayudo a crearla antes de la sesión.",
    },
    {
      question: "¿La suscripción de Grok Bot está incluida?",
      answer: "No, se paga aparte, directo a la herramienta.",
    },
    {
      question: "¿Cuánto cuesta?",
      answer: "Escribime por WhatsApp y te paso el detalle.",
    },
    {
      question: "¿Qué es Grok Bot?",
      answer: landingCopy.es.grokBot,
    },
    {
      question: "¿Y si no me sale después?",
      answer:
        "Tenés 7 días después de la sesión para escribirme cualquier duda por WhatsApp. Si querés seguir, hay seguimiento mensual aparte.",
    },
    {
      question: "¿Y después de los 7 días?",
      answer: "Si querés seguir, hay seguimiento mensual aparte. Escribime y te paso el detalle.",
    },
  ]);
  expect(landingCopy.en.faq).toEqual([
    {
      question: "Do I need to know about technology?",
      answer: "No. I teach you in the session.",
    },
    {
      question: "What do I need to have?",
      answer:
        "Your computer and a Grok Bot account. If you don't have one, I'll help you set it up before the session.",
    },
    {
      question: "Is the Grok Bot subscription included?",
      answer: "No, it's paid separately, directly to the tool.",
    },
    {
      question: "How much does it cost?",
      answer: "Message me on WhatsApp and I'll send you the details.",
    },
    {
      question: "What is Grok Bot?",
      answer: landingCopy.en.grokBot,
    },
    {
      question: "What if I get stuck afterward?",
      answer:
        "You have 7 days after the session to message me any question on WhatsApp. If you want to continue, monthly follow-up is separate.",
    },
    {
      question: "What about after the 7 days?",
      answer:
        "If you want to continue, monthly follow-up is separate. Message me and I'll send you the details.",
    },
  ]);
});

test("english back link says consulting, not advisories", () => {
  expect(asesoriasUi.en.backToList).toBe("all consulting");
  expect(asesoriasUi.en.backToList.toLowerCase()).not.toContain("advisories");
  expect(asesoriasUi.es.backToList).toBe("todas las asesorías");
});
