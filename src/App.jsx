import './App.css'

const artwork = {
  feature:
    'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?auto=format&fit=crop&w=2400&q=90',
  objects:
    'https://images.unsplash.com/photo-1564399579883-451a5d44ec08?auto=format&fit=crop&w=1400&q=85',
  sketchbook:
    'https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?auto=format&fit=crop&w=1400&q=85',
}

function App() {
  return (
    <>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Croemonia K. Vesey home">
          Croemonia K. Vesey
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#objects">Objects</a>
          <a href="#sketchbook">Sketchbook</a>
          <a href="#about">About</a>
        </nav>
      </header>

      <main id="top">
        <section className="featured-work" id="work" aria-label="Featured work">
          <img
            className="featured-image"
            src={artwork.feature}
            alt="Colorful painted portrait with expressive details"
            fetchPriority="high"
          />
          <div className="image-caption">
            <span>Work</span>
            <span className="caption-divider">/</span>
            <span>Selected work</span>
          </div>
        </section>

        <section className="secondary-work" aria-label="More work">
          <figure className="artwork-card" id="objects">
            <img
              src={artwork.objects}
              alt="Artworks displayed in a quiet museum gallery"
              loading="lazy"
            />
            <figcaption>
              <span>Objects</span>
              <span>View collection <span aria-hidden="true">↗</span></span>
            </figcaption>
          </figure>

          <figure className="artwork-card" id="sketchbook">
            <img
              src={artwork.sketchbook}
              alt="A painted pastoral landscape"
              loading="lazy"
            />
            <figcaption>
              <span>Sketchbook</span>
              <span>View collection <span aria-hidden="true">↗</span></span>
            </figcaption>
          </figure>
        </section>

        <section className="about-section" id="about">
          <p className="eyebrow">The artist</p>
          <h1>Croemonia K. Vesey</h1>
          <p className="about-copy">
            An evolving collection of paintings, objects, and studies.
          </p>
        </section>
      </main>

      <footer className="site-footer">
        <span>© {new Date().getFullYear()} Croemonia K. Vesey</span>
        <span>Sample images shown for layout only.</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </>
  )
}

export default App
