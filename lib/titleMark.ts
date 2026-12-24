/**
 * The blue marker means "this is the point", so only three titles carry it on
 * /asesorias: the H1, the time question, and the closing.
 */
export const TITLE_MARKS: Record<string, string> = {
  "Tu negocio puede hacer más, sin que vos tengás que trabajar más.": "hacer más",
  "Dejá de contestar lo mismo todos los días.": "lo mismo",
  "¿Cuánto tiempo se te va en tareas que podrían hacerse solas?": "tiempo",
  "Tu negocio no necesita más trabajo manual. Necesita mejores procesos.": "procesos",
  "Your business can do more, without you having to work more.": "do more",
  "Stop answering the same questions every day.": "same questions",
  "How much of your time goes to tasks that could run on their own?": "time",
  "Your business doesn't need more manual work. It needs better processes.": "processes",
};

export function titleMarkup(text: string): string {
  const word = TITLE_MARKS[text];
  if (!word || !text.includes(word)) return text;
  return text.replace(word, `==${word}==`);
}
