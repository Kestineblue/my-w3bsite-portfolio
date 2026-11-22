// 0.8 reduced by a further 30%.
export const WAVE_VISIBILITY = 0.8 * 0.7;
export const WAVE_SPEED = 0.0012 * 0.6;

export function waveOpacity(energy: number) {
  return (0.25 + energy * 0.6) * WAVE_VISIBILITY;
}

export function wavePhase(elapsedMs: number) {
  return elapsedMs * WAVE_SPEED;
}