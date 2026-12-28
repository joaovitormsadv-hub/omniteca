import { fotoUrl } from './util.js';

const capas = import.meta.glob('../assets/capas/*.webp', { eager: true, import: 'default' });

export function capaLocal(historia) {
  return capas[`../assets/capas/${historia.id}.webp`];
}

export function imagemArtigo(historia, site) {
  const foto = historia.data.foto;
  if (!foto) return undefined;
  const local = capaLocal(historia);
  return local ? new URL(local.src, site).href : fotoUrl(foto.arquivo, 1200);
}
