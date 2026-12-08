import type { DiaSemana, Horario } from '@/data/tipos';

const NOMES: Record<DiaSemana, string> = {
  Monday: 'segunda',
  Tuesday: 'terça',
  Wednesday: 'quarta',
  Thursday: 'quinta',
  Friday: 'sexta',
  Saturday: 'sábado',
  Sunday: 'domingo',
};
const ORDEM: DiaSemana[] = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

/** "segunda a sexta" para dias consecutivos; "segunda, quarta" caso contrário. */
export function rotuloDias(dias: DiaSemana[]): string {
  const ordenados = [...dias].sort((a, b) => ORDEM.indexOf(a) - ORDEM.indexOf(b));
  const consecutivos = ordenados.every(
    (d, i) => i === 0 || ORDEM.indexOf(d) === ORDEM.indexOf(ordenados[i - 1]!) + 1,
  );
  if (ordenados.length > 2 && consecutivos) {
    return `${NOMES[ordenados[0]!]} a ${NOMES[ordenados.at(-1)!]}`;
  }
  return ordenados.map((d) => NOMES[d]).join(', ');
}

export function rotuloHorario(h: Horario): string {
  return `${rotuloDias(h.dias)}: ${h.abre.replace(':', 'h')} às ${h.fecha.replace(':', 'h')}`;
}
