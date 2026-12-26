// Les mesures de la bougie, à partir de la place qu'on lui donne.
export const LARGEUR = 124 // largeur de la bougie à l'échelle 1
export function géométrie(largeur, hauteur, montre) {
  const k = Math.max(.42, Math.min(1.45, hauteur / (largeur > hauteur * .85 ? 440 : 560), largeur / 290)), bas = hauteur - 32 * k, g = LARGEUR / 2 * k, cx = largeur / 2 + 15 * k
  // la bougie la plus haute de cette règle (86 % de ce qu'elle montre) doit laisser la place de sa flamme
  return { k, g, cx, bas, px: Math.max(.001, (bas - 104 * k) / (.86 * montre)) }
}
