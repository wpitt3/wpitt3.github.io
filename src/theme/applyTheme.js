// Flattens a nested theme object into CSS custom properties on <html>.
//   { colors: { heading: '#000' } }  ->  --colors-heading: #000
function toVars(obj, prefix = '-') {
  return Object.entries(obj).flatMap(([key, value]) =>
    typeof value === 'object' && value !== null
      ? toVars(value, `${prefix}-${key}`)
      : [[`${prefix}-${key}`, String(value)]]
  )
}

export default function applyTheme(theme, root = document.documentElement) {
  toVars(theme).forEach(([name, value]) => root.style.setProperty(name, value))
}
