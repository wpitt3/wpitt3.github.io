// Single figure:  <Figure src="a.png" alt="..." subtitle="optional caption" size="small" />
// Side by side:   <Figure images={[{ src, alt, subtitle? }, { src, alt, subtitle? }]} subtitle="spans both" />
// size: 'small' | 'wide' | undefined (full column width); applies to single figures only.
function Item({ src, alt = '', subtitle, className }) {
  return (
    <figure className={className}>
      <div className="image">
        <img src={src} alt={alt} />
      </div>
      {subtitle && <figcaption className="figure-subtitle">{subtitle}</figcaption>}
    </figure>
  )
}

export default function Figure({ images, size, subtitle, ...single }) {
  if (images) {
    // In pair mode `subtitle` is a caption spanning both images, below them.
    return (
      <figure className="figure-group">
        <div className="figure-pair">
          {images.slice(0, 2).map((img) => (
            <Item key={img.src} {...img} className="figure-item" />
          ))}
        </div>
        {subtitle && <figcaption className="figure-subtitle">{subtitle}</figcaption>}
      </figure>
    )
  }
  const cls = size === 'small' ? 'figure-item small-figure' : size === 'wide' ? 'figure-item wide-figure' : 'figure-item'
  return <Item {...single} subtitle={subtitle} className={cls} />
}
