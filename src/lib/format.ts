import { ui, type Lang } from '../i18n/ui';

/** "2026-05" -> "may 2026" / "May 2026"; null -> "Actualidad" / "Present" */
export function formatMonth(value: string | null | undefined, lang: Lang = 'es'): string {
  if (!value) return ui[lang].present;
  const [y, m] = value.split('-').map(Number);
  return m ? `${ui[lang].months[m - 1]} ${y}` : String(y);
}

export function formatRange(start: string, end: string | null, lang: Lang = 'es'): string {
  return `${formatMonth(start, lang)} – ${formatMonth(end, lang)}`;
}

/** "2024-04 – 2024-08" o "2026-11" -> texto legible */
export function formatPeriod(value: string, lang: Lang = 'es'): string {
  return value.split(' – ').map((v) => formatMonth(v, lang)).join(' – ');
}

/** Duración "X años Y meses" / "X years Y months" entre dos "YYYY-MM" (end null = hoy). */
export function duration(start: string, end: string | null, lang: Lang = 'es', today = new Date()): string {
  const [sy, sm] = start.split('-').map(Number);
  const [ey, em] = end ? end.split('-').map(Number) : [today.getFullYear(), today.getMonth() + 1];
  const total = (ey - sy) * 12 + (em - sm) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];
  if (years) parts.push(ui[lang].years(years));
  if (months) parts.push(ui[lang].monthsN(months));
  return parts.join(' ');
}
