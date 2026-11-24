// size: 'small' | 'wide' | undefined (full column width)
export default function Figure({ src, alt = '', size }) {
  const cls = size === 'small' ? 'image small-image' : size === 'wide' ? 'image big-image' : 'image'
  return (
    <div className={cls}>
      <img src={src} alt={alt} />
    </div>
  )
}
