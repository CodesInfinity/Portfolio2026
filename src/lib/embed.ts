export function isCanvasEmbed() {
  try {
    return new URLSearchParams(window.location.search).has('canvas')
  } catch {
    return false
  }
}
