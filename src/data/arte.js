// A colagem original é um painel com três capas, da esquerda para a direita.
export const colagem = {
  "fordlandia": "p0",
  "alarme-apollo-11": "p1",
  "endurance": "p2",
  "titanic": "p3"
};

const artes = import.meta.glob('../assets/arte/*.webp', { eager: true, import: 'default' });
export function arteLocal(h) {
  return artes[`../assets/arte/${h.id}.webp`];
}
