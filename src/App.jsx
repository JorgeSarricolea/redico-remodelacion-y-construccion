import { useEffect, useState } from 'react'
import './App.css'
import Featured from './projects/Featured.jsx'
import projectData from './projects/data.json'

const HAS_PROJECTS = projectData.projects.length > 0

const WHATSAPP = "https://wa.me/5214427885693?text=Hola%20REDICO%20Remodelaci%C3%B3n%20y%20Construcci%C3%B3n%2C%20vi%20su%20p%C3%A1gina%20y%20me%20gustar%C3%ADa%20m%C3%A1s%20informaci%C3%B3n%20/%20cotizar."
const MAPS = "https://www.google.com/maps/place/REDICO+Remodelaci%C3%B3n+y+Construcci%C3%B3n/data=!4m7!3m6!1s0x85d35b55a2dce65d:0x8843f9f373bd3631!8m2!3d20.5950637!4d-100.351385!16s%2Fg%2F11ckqs8xyd!19sChIJXebcolVb04URMTa9c_P5Q4g"
const CALL = "tel:+5214427885693"
const BRAND = "REDICO Remodelación y Construcción"
const BRAND_SUB = ""
const ABOUT = null
const CITY = "Querétaro"
const PHONE = "442 788 5693"
const TYPE = "remodelación"
const EMAILS = []
const LOGO = ""
const ADDRESS = "Sendero del Alma 62, Milenio III, 76060 Santiago de Querétaro, Qro."
const HOURS = "Abierto · Cierra a las 7 p.m."
const RATING = "4.5★ · 4 opiniones"
const INITIALS = "RC"
const HEADLINE = "Remodelación sin sorpresas."
const LEDE = "Cocinas, baños y ampliaciones en Querétaro. Definimos alcance, tiempos y presupuesto antes de empezar."
const WHY = "Alcance por escrito y comunicación directa durante la obra."
const FAMILY = "project"
const URGENCY = ""
const HERO = "https://lh3.googleusercontent.com/grass-cs/AL4_8WgEhpP8BeD5y__e8vFag7kgcH-euKnFcBkLt4WS7O2ZKmf44v9W7OUWDKXp5ZMWue-cBjwMxexkeEv0C0OnsG7H1ZLPzenH3jTAG8_hugZOcK1Q1jfdGzQbYRb3nNGMIwJpNfn7=w1600-h1200-k-no"
const POINTS = [
  "Visita y propuesta por proyecto",
  "Cocinas, baños y ampliaciones",
  "Tiempos acordados desde el inicio"
]
const SERVICES = [
  { title: "Cocinas", blurb: "Servicio de cocinas en Querétaro." },
  { title: "Baños", blurb: "Servicio de baños en Querétaro." },
  { title: "Ampliaciones", blurb: "Servicio de ampliaciones en Querétaro." },
  { title: "Acabados", blurb: "Servicio de acabados en Querétaro." }
]
const REVIEWS = [
  { text: "Negocio local en Maps — escríbeles y confirma disponibilidad.", author: "Google Maps" }
]
const GALLERY = [
  { src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80", caption: "", year: "" },
  { src: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80", caption: "", year: "" },
  { src: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80", caption: "", year: "" }
]
const GALLERY_LEAD = "Referencias del oficio — sin repetir la foto del hero."
const FAQS = [
  { q: "¿Hacen proyectos completos?", a: "Sí, o solo una parte; lo definimos en la visita." },
  { q: "¿Cuánto tarda una remodelación?", a: "Depende del alcance; lo estimamos en la propuesta." },
  { q: "¿Puedo mandar fotos antes?", a: "Sí, por WhatsApp nos ayuda a preparar la visita." }
]

const serviceViews = {
  urgent: (
    <div className="service-rows">
      {SERVICES.map((s, i) => (
        <article className="service-row reveal" key={s.title}>
          <span className="n">{String(i + 1).padStart(2, '0')}</span>
          <div>
            <h3>{s.title}</h3>
            <p>{s.blurb}</p>
          </div>
        </article>
      ))}
    </div>
  ),
  emergency: (
    <div className="service-chips">
      {SERVICES.map((s) => (
        <span className="service-chip reveal" key={s.title}>{s.title}</span>
      ))}
    </div>
  ),
  project: (
    <ul className="checklist">
      {SERVICES.map((s) => (
        <li className="reveal" key={s.title}>
          <div>
            <h3>{s.title}</h3>
            <p>{s.blurb}</p>
          </div>
        </li>
      ))}
    </ul>
  ),
  service: (
    <ul className="checklist">
      {SERVICES.map((s) => (
        <li className="reveal" key={s.title}>
          <div>
            <h3>{s.title}</h3>
            <p>{s.blurb}</p>
          </div>
        </li>
      ))}
    </ul>
  ),
}

export default function App() {
  const [galleryLimit, setGalleryLimit] = useState(18)
  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -8% 0px' },
    )
    nodes.forEach((n) => io.observe(n))
    return () => io.disconnect()
  }, [])

  const servicesView = serviceViews[FAMILY] || serviceViews.service

  return (
    <div className={`page family-${FAMILY}`}>
      <div className="atmosphere" aria-hidden="true" />
      <header className="top">
        <a className="brand" href="#inicio">
          {LOGO ? (
            <img className="mark mark-logo" src={LOGO} alt={`Logo ${BRAND}`} width="40" height="40" />
          ) : (
            <span className="mark">{INITIALS}</span>
          )}
          <span>{BRAND}</span>
        </a>
        <nav className="nav" aria-label="Principal">
          {HAS_PROJECTS ? <a href="/proyectos/">Proyectos</a> : null}
          <a href="#servicios">Servicios</a>
          {ABOUT ? <a href="#quienes-somos">Nosotros</a> : null}
          <a href="#zona">Zona</a>
          <a href="#reseñas">Reseñas</a>
          <a href="#faq">FAQ</a>
        </nav>
        <a className="btn btn-accent btn-sm" href={WHATSAPP} target="_blank" rel="noreferrer">
          WhatsApp
        </a>
      </header>

      {URGENCY ? (
        <div className="urgency">
          {URGENCY} {PHONE}
        </div>
      ) : null}

      <main>
        <section className="hero" id="inicio">
          <div className="hero-media">
            <img src={HERO} alt={`${BRAND} — ${TYPE} en ${CITY}`} width="1600" height="900" />
            <div className="hero-scrim" aria-hidden="true" />
          </div>
          <div className="hero-copy">
            <p className="kicker">{TYPE} · {CITY}</p>
            <p className={`brand-hero${BRAND.length > 28 ? ' brand-long' : ''}`}>{BRAND}</p>
            {BRAND_SUB ? <p className="brand-sub">{BRAND_SUB}</p> : null}
            <h1 className="headline">{HEADLINE}</h1>
            <p className="lede">{LEDE}</p>
            <div className="meta">
              {RATING ? <span>{RATING}</span> : null}
              <span>{PHONE}</span>
            </div>
            <div className="cta-row">
              <a className="btn btn-accent" href={WHATSAPP} target="_blank" rel="noreferrer">
                {FAMILY === 'emergency' ? 'WhatsApp ahora' : 'WhatsApp'}
              </a>
              <a className="btn btn-ghost" href={CALL}>
                Llamar
              </a>
              <a className="btn btn-ghost" href={MAPS} target="_blank" rel="noreferrer">
                Ver en Maps
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="servicios">
          <h2 className="reveal">Servicios</h2>
          <p className="section-lead reveal">Lo que más piden en {CITY}.</p>
          {servicesView}
        </section>

        <section className="section" id="por-que">
          <h2 className="reveal">Por qué nosotros</h2>
          <p className="section-lead reveal">{WHY}</p>
          <div className="points">
            {POINTS.map((p) => (
              <div className="point reveal" key={p}>
                <strong>{p}</strong>
              </div>
            ))}
          </div>
        </section>

        {ABOUT ? (
        <section className="section about" id="quienes-somos">
          <h2 className="reveal">{ABOUT.title || 'Quiénes somos'}</h2>
          <div className="about-text">
            <p className="reveal"><strong>Misión.</strong> {ABOUT.mision}</p>
            <p className="reveal"><strong>Visión.</strong> {ABOUT.vision}</p>
          </div>
          <h3 className="reveal">Objeto social</h3>
          {(ABOUT.groups || []).map((g) => (
            <div className="about-group reveal" key={g.title}>
              <h4>{g.title}</h4>
              <ul>
                {g.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
        ) : null}

        <section className="section" id="reseñas">
          <h2 className="reveal">Reseñas</h2>
          <p className="section-lead reveal">
            {RATING ? `En Google Maps: ${RATING}.` : 'Revisa opiniones en Google Maps y escríbenos.'}
          </p>
          <div className="reviews">
            {REVIEWS.map((r, i) => (
              <blockquote className="review reveal" key={i}>
                <p>“{r.text}”</p>
                <span>— {r.author}</span>
              </blockquote>
            ))}
          </div>
        </section>

        {HAS_PROJECTS ? <Featured /> : (
        <section className="section" id="galeria">
          <h2 className="reveal">Galería</h2>
          <p className="section-lead reveal">{GALLERY_LEAD}</p>
          {GALLERY.length ? (
            <>
              <div className="gallery">
                {GALLERY.slice(0, galleryLimit).map((item) => (
                  <figure className="gallery-item" key={item.src}>
                    <img src={item.src} alt={item.caption || ''} width="800" height="600" loading="lazy" />
                    {item.caption ? <figcaption>{item.caption}</figcaption> : null}
                  </figure>
                ))}
              </div>
              {GALLERY.length > galleryLimit ? (
                <div className="gallery-more">
                  <button
                    type="button"
                    className="btn btn-accent"
                    onClick={() => setGalleryLimit((n) => Math.min(n + 24, GALLERY.length))}
                  >
                    Ver más proyectos ({GALLERY.length - galleryLimit} restantes)
                  </button>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setGalleryLimit(GALLERY.length)}
                  >
                    Ver todos ({GALLERY.length})
                  </button>
                </div>
              ) : null}
            </>
          ) : (
            <p className="gallery-empty reveal">Más fotos pronto — escríbenos por WhatsApp.</p>
          )}
        </section>
        )}

        <section className="section" id="zona">
          <h2 className="reveal">Zona y horario</h2>
          <div className="split">
            <div className="map-card reveal">
              <h3>Dónde</h3>
              <p>{ADDRESS}</p>
              <a className="btn btn-accent" href={MAPS} target="_blank" rel="noreferrer">
                Abrir en Google Maps
              </a>
            </div>
            <div className="hours-card reveal">
              <h3>Horario</h3>
              <p>{HOURS}</p>
              {EMAILS.map((email) => (
                <p key={email}>
                  <a href={`mailto:${email}`}>{email}</a>
                </p>
              ))}
              <div className="cta-row">
                <a className="btn btn-accent" href={WHATSAPP} target="_blank" rel="noreferrer">
                  Confirmar por WhatsApp
                </a>
                <a className="btn btn-ghost" href={CALL}>
                  Llamar
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section faq" id="faq">
          <h2 className="reveal">FAQ</h2>
          <p className="section-lead reveal">Preguntas frecuentes antes de escribirnos.</p>
          {FAQS.map((f) => (
            <details className="reveal" key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </section>
      </main>

      <footer className="foot">
        <div>
          <strong style={{ color: 'var(--fg)' }}>{BRAND}</strong>
          <div>{TYPE} · {CITY}</div>
        </div>
        <div className="cta-row">
          <a className="btn btn-accent btn-sm" href={WHATSAPP} target="_blank" rel="noreferrer">
            WhatsApp
          </a>
          <a className="btn btn-ghost btn-sm" href={CALL}>
            {PHONE}
          </a>
        </div>
      </footer>
    </div>
  )
}
