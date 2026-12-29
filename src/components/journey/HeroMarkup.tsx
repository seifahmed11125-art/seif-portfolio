import Arrow from './Arrow'

const pieces = ['a', 'b', 'c'] as const
const contour = 'M161 94H319Q331 94 331 106V124C331 155 307 177.4 278 177.4H127Q115 177.4 115 165V140C115 114.6 135.6 94 161 94Z'

// Each mobile layer is an independent SVG. Keep its gradients local so
// it can still render when the desktop mark is hidden.
function GlassPiece({ index, id }: { index: number; id: string }) {
  const middle = index === 1
  const transform = `translate(0 ${84 * index})${middle ? ' translate(446 0) scale(-1 1)' : ''}`
  return <>
    <path d={contour} transform={transform} fill={`url(#${id}-base)`} />
    <defs>
      <linearGradient id={`${id}-base`} x2=".12" y2="1">
        <stop stopColor="#ccffaa" stopOpacity=".94" />
        <stop offset=".38" stopColor="#adee90" stopOpacity=".47" />
        <stop offset=".66" stopColor="#a5ec92" stopOpacity=".31" />
        <stop offset="1" stopColor="#acfa93" stopOpacity=".74" />
      </linearGradient>
      <clipPath id={`${id}-cut`}><path d={contour} /></clipPath>
    </defs>
    <g transform={transform} clipPath={`url(#${id}-cut)`}>
      <image href="/journey/glass-rim.svg" x="115" y={middle ? 10 : 94} width="216" height="168" />
    </g>
  </>
}

function GlassDot({ mobile = false }: { mobile?: boolean }) {
  const id = mobile ? 'mobile-orb' : 'reel-orb'
  return <>
    <defs>
      <radialGradient id={id} cx=".31" cy=".2" r=".82">
        <stop stopColor="#fff" />
        <stop offset=".13" stopColor="#eaffd0" />
        <stop offset=".36" stopColor="#bef7a3" stopOpacity=".93" />
        <stop offset=".76" stopColor="#93dc78" stopOpacity=".64" />
        <stop offset=".94" stopColor="#bef79e" stopOpacity=".93" />
        <stop offset="1" stopColor="#edffdf" />
      </radialGradient>
    </defs>
    <circle className={mobile ? undefined : 'reel-mark-dot'} cx="359" cy="325" r="21" fill={`url(#${id})`} />
  </>
}

function MobileLogo() {
  return <div className="reel-mobile-art" aria-hidden="true">
    <svg className="reel-mobile-grid" viewBox="0 0 440 440" fill="none">
      <defs><pattern id="reel-mobile-dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r=".85" fill="#b9efa3" fillOpacity=".29" /></pattern></defs>
      <path d="M39 39H401V401H39Z" fill="url(#reel-mobile-dots)" />
      <circle cx="220" cy="220" r="172" stroke="currentColor" strokeOpacity=".4" strokeDasharray="4 7" />
      <circle cx="220" cy="220" r="126" stroke="currentColor" strokeOpacity=".2" />
      <path d="M220 21V419M21 220H419M54 54L386 386M386 54L54 386" stroke="currentColor" strokeOpacity=".17" />
      <path d="M79 136H361M79 220H361M79 304H361" stroke="currentColor" strokeOpacity=".46" strokeDasharray="3 4" />
    </svg>
    {[...pieces, 'dot'].map((part, index) => <div key={part} className="reel-mobile-piece" data-logo-part={part}>
      <svg viewBox="0 0 440 440" fill="none">{index < pieces.length
        ? <GlassPiece index={index} id={`mobile-piece-${part}`} />
        : <GlassDot mobile />}</svg>
    </div>)}
  </div>
}

export default function HeroMarkup() {
  return (
    <section id="home" className="director-reel" aria-labelledby="home-title">
      <div className="reel-stage">
        <div className="reel-grid" aria-hidden="true" />
        <div className="reel-media" aria-hidden="true">
          <div className="reel-paper" />
          <svg className="reel-mark" viewBox="0 0 440 440" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="reel-dot-grid" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="7" cy="7" r=".85" fill="#b9efa3" fillOpacity=".29" /></pattern>
            </defs>
            <g className="reel-drawing">
              <path d="M39 39H401V401H39Z" fill="url(#reel-dot-grid)" />
              <circle cx="220" cy="220" r="172" stroke="currentColor" strokeOpacity=".40" strokeDasharray="4 7" />
              <circle cx="220" cy="220" r="126" stroke="currentColor" strokeOpacity=".2" />
              <path d="M220 21V419M21 220H419M54 54L386 386M386 54L54 386" stroke="currentColor" strokeOpacity=".17" />
              <path d="M79 136H361M79 220H361M79 304H361" stroke="currentColor" strokeOpacity=".46" strokeDasharray="3 4" />
              <path d="M39 55V39H55M385 39H401V55M401 385V401H385M55 401H39V385" stroke="currentColor" strokeWidth="1.4" />
            </g>
            {pieces.map((part, index) => <g key={part} className={`reel-piece reel-piece-${part}`}>
              <GlassPiece index={index} id={`reel-piece-${part}`} />
            </g>)}
            <GlassDot />
          </svg>
          <MobileLogo />
        </div>
        <div className="reel-guides" aria-hidden="true" />
        <div className="reel-intro">
          <p className="reel-role"><span /> DESIGN &amp; VISUALS</p>
          <h1 id="home-title">Seif<br />{' '}El Din</h1>
          <p className="reel-sub hero-role">Graphic Designer &amp; Visual Creator</p>
          <a href="#portfolio" data-station="3" className="reel-work">View my work</a>
        </div>
        <div className="reel-statement" aria-hidden="true">
          <p className="reel-line">Creative<br />{' '}Designer</p>
        </div>
        <div className="reel-controls">
          <button type="button" className="reel-cue glass-button nav-button"><span className="nav-orb reel-cue-arrow" aria-hidden="true"><Arrow direction="down" /></span> <span className="reel-cue-text">Scroll to assemble</span></button>
          <div className="reel-timeline" aria-hidden="true">
            <span className="reel-counter">01</span><div className="reel-progress"><i /><b /><b /><b /></div><span>03</span>
          </div>
          <a href="#about" data-station="1" className="reel-next glass-button nav-button">About me<span className="nav-orb"><Arrow /></span></a>
        </div>
      </div>
    </section>
  )
}
