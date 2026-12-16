/** One existing word per asesorías heading, wrapped for <Marked /> at render time. */
export const TITLE_MARKS: Record<string, string> = {
  "¿Cuánto tiempo se te va en tareas que podrían hacerse solas?": "tiempo",
  "Lo que se puede automatizar": "automatizar",
  "Quién está detrás": "detrás",
  "Nuestros paquetes": "paquetes",
  "La Business Automation Session": "Session",
  "Cómo empezar": "empezar",
  "Una de nuestras herramientas: Grok Bot": "Grok",
  "Preguntas frecuentes": "frecuentes",
  "Tu negocio no necesita más trabajo manual. Necesita mejores procesos.": "procesos",
  "How much of your time goes to tasks that could run on their own?": "time",
  "What can be automated": "automated",
  "Who's behind this": "behind",
  "Our packages": "packages",
  "The Business Automation Session": "Session",
  "How to start": "start",
  "One of our tools: Grok Bot": "Grok",
  "Common questions": "questions",
  "Your business doesn't need more manual work. It needs better processes.": "processes",
};

export function titleMarkup(text: string): string {
  const word = TITLE_MARKS[text];
  if (!word || !text.includes(word)) return text;
  return text.replace(word, `==${word}==`);
}
