const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

/** "2026-05" -> "may 2026"; null -> "Actualidad" */
export function formatMonth(value: string | null | undefined): string {
  if (!value) return 'Actualidad';
  const [y, m] = value.split('-').map(Number);
  return m ? `${MONTHS[m - 1]} ${y}` : String(y);
}

export function formatRange(start: string, end: string | null): string {
  return `${formatMonth(start)} – ${formatMonth(end)}`;
}

/** "2024-04 – 2024-08" o "2026-11" -> texto legible */
export function formatPeriod(value: string): string {
  return value.split(' – ').map(formatMonth).join(' – ');
}

/** Duración en "X años Y meses" entre dos "YYYY-MM" (end null = hoy). */
export function duration(start: string, end: string | null, today = new Date()): string {
  const [sy, sm] = start.split('-').map(Number);
  const [ey, em] = end ? end.split('-').map(Number) : [today.getFullYear(), today.getMonth() + 1];
  const total = (ey - sy) * 12 + (em - sm) + 1;
  const years = Math.floor(total / 12);
  const months = total % 12;
  const parts: string[] = [];
  if (years) parts.push(`${years} ${years === 1 ? 'año' : 'años'}`);
  if (months) parts.push(`${months} ${months === 1 ? 'mes' : 'meses'}`);
  return parts.join(' ');
}
