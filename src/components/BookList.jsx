import { Component } from 'react'
import { Button, ButtonGroup, Col, Container, Row } from 'react-bootstrap'
import BookCard from './BookCard'

// Componente a classe: lo stato ricorda quale ordinamento è attivo
class BookList extends Component {
  constructor(props) {
    super(props)
    this.state = {
      sortBy: 'title',
    }
  }

  // Restituisce lo stile del bottone: pieno se è l'ordinamento attivo, solo bordo se no
  getVariant(name) {
    if (this.state.sortBy === name) {
      return 'dark'
    } else {
      return 'outline-dark'
    }
  }

  render() {
    // Copia dell'array con lo spread: sort() modifica l'array, e le props non si modificano
    const sortedBooks = [...this.props.books]

    if (this.state.sortBy === 'title') {
      sortedBooks.sort((a, b) => a.title.localeCompare(b.title))
    } else if (this.state.sortBy === 'priceAsc') {
      sortedBooks.sort((a, b) => a.price - b.price)
    } else if (this.state.sortBy === 'priceDesc') {
      sortedBooks.sort((a, b) => b.price - a.price)
    }

    return (
      <Container className="mb-5">
        <ButtonGroup size="sm" className="mb-3">
          <Button
            variant={this.getVariant('title')}
            onClick={() => this.setState({ sortBy: 'title' })}
          >
            Titolo
          </Button>
          <Button
            variant={this.getVariant('priceAsc')}
            onClick={() => this.setState({ sortBy: 'priceAsc' })}
          >
            Prezzo ↑
          </Button>
          <Button
            variant={this.getVariant('priceDesc')}
            onClick={() => this.setState({ sortBy: 'priceDesc' })}
          >
            Prezzo ↓
          </Button>
        </ButtonGroup>

        <Row>
          {sortedBooks.map((book) => (
            // Mobile first: 2 card per riga (6/12), 3 da md (4/12), 4 da lg (3/12)
            <Col xs={6} md={4} lg={3} className="mb-4" key={book.asin}>
              <BookCard book={book} />
            </Col>
          ))}
        </Row>
      </Container>
    )
  }
}

export default BookList
