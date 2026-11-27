import { Container } from '../components/layout/Container'
import { clients } from '../data/site'
import { useReveal } from '../hooks/useReveal'
import { stagger } from '../lib/reveal'

/** Client logos sit on light plates so their own colours stay accurate. */
export function Clients() {
  const revealRef = useReveal<HTMLDivElement>()

  return (
    <section className="clients-section" aria-labelledby="clients-title">
      <Container>
        <div className="clients-inner" ref={revealRef}>
          <p className="mono clients-label" id="clients-title" data-reveal>
            Clients we have delivered for
          </p>
          <ul className="clients-list">
            {clients.map((client, index) => (
              <li key={client.name} className="client" data-reveal style={stagger(index)}>
                <span className="client-plate">
                  <img src={client.logo} alt={`${client.name} logo`} loading="lazy" />
                </span>
                <span className="client-meta">
                  <span className="client-name">{client.name}</span>
                  <span className="mono client-note">{client.note}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  )
}
