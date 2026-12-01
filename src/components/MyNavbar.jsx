import { Container, Nav, Navbar } from 'react-bootstrap'

// Navbar: su mobile i link stanno nel menu "hamburger", da md in su si vedono in riga
const MyNavbar = () => (
  <Navbar expand="md" bg="dark" variant="dark">
    <Container>
      <Navbar.Brand href="#">EpiBooks</Navbar.Brand>
      <Navbar.Toggle aria-controls="main-nav" />
      <Navbar.Collapse id="main-nav">
        <Nav>
          <Nav.Link href="#">Home</Nav.Link>
          <Nav.Link href="#">About</Nav.Link>
          <Nav.Link href="#">Browse</Nav.Link>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
)

export default MyNavbar
