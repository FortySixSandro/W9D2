import { Container } from 'react-bootstrap'

// Sezione di benvenuto: più padding verticale da md in su
const Welcome = () => (
  <section className="bg-light text-center py-4 py-md-5 mb-4">
    <Container>
      <h1 className="fw-light">Benvenuti in EpiBooks!</h1>
      <p className="text-secondary mb-0">Il catalogo dei libri fantasy</p>
    </Container>
  </section>
)

export default Welcome
