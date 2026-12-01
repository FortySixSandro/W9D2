import { Container } from 'react-bootstrap'

// L'anno corrente, calcolato una volta sola quando il file viene caricato
const year = new Date().getFullYear()

const MyFooter = () => (
  <footer className="bg-dark text-light text-center py-3">
    <Container>
      <small>© {year} EpiBooks - Tutti i diritti riservati</small>
    </Container>
  </footer>
)

export default MyFooter
