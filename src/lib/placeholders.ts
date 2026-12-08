/** Parte un texto en trozos normales y pendientes marcados con [[ ]], para resaltar estos últimos. */
export function splitPh(text: string): { t: string; ph: boolean }[] {
  return text.split(/(\[\[.*?\]\])/).filter(Boolean).map((t) => ({ t, ph: t.startsWith('[[') }));
}
