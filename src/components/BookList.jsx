import { Component } from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import BookCard from './BookCard'
import SearchBar from './SearchBar'
import PriceFilter from './PriceFilter'
import SortButtons from './SortButtons'
import CommentArea from './CommentArea'

// Componente a classe: tiene nello stato TUTTE le scelte dell'utente
// (testo cercato, prezzo massimo, ordinamento) e le passa ai figli tramite props
class BookList extends Component {
  constructor(props) {
    super(props)
    this.state = {
      search: '',
      maxPrice: 'all',
      sortBy: 'title',
      selectedAsin: null, // l'asin del libro selezionato (null = nessuno)
    }
  }

  render() {
    // 1. FILTRO PER TITOLO: tengo solo i libri il cui titolo contiene il testo cercato.
    //    toLowerCase() su entrambi così la ricerca non distingue maiuscole e minuscole
    const searchText = this.state.search.toLowerCase()
    let books = this.props.books.filter((book) =>
      book.title.toLowerCase().includes(searchText),
    )

    // 2. FILTRO PER PREZZO: solo se l'utente ha scelto un limite
    if (this.state.maxPrice !== 'all') {
      const limit = Number(this.state.maxPrice)
      books = books.filter((book) => book.price <= limit)
    }

    // 3. ORDINAMENTO: filter() ha già creato un array nuovo, quindi posso ordinarlo
    //    senza toccare le props
    if (this.state.sortBy === 'title') {
      books.sort((a, b) => a.title.localeCompare(b.title))
    } else if (this.state.sortBy === 'priceAsc') {
      books.sort((a, b) => a.price - b.price)
    } else if (this.state.sortBy === 'priceDesc') {
      books.sort((a, b) => b.price - a.price)
    }

    // 4. COSA MOSTRARE: la griglia, oppure un messaggio se non c'è nessun risultato
    let content
    if (books.length === 0) {
      content = <p className="text-center text-secondary">Nessun libro trovato.</p>
    } else {
      content = (
        <Row>
          {books.map((book) => (
            // Mobile first: 2 card per riga (6/12), 3 da lg (4/12)
            <Col xs={6} lg={4} className="mb-4" key={book.asin}>
              <BookCard
                book={book}
                isSelected={book.asin === this.state.selectedAsin}
                onSelect={() => this.setState({ selectedAsin: book.asin })}
              />
            </Col>
          ))}
        </Row>
      )
    }

    return (
      <Container className="mb-5">
        <Row>
          <Col xs={12} md={6} className="mb-3">
            <SearchBar
              value={this.state.search}
              onSearch={(text) => this.setState({ search: text })}
            />
          </Col>
          <Col xs={12} md={6} className="mb-3">
            <PriceFilter
              value={this.state.maxPrice}
              onPriceChange={(price) => this.setState({ maxPrice: price })}
            />
          </Col>
        </Row>

        <SortButtons
          sortBy={this.state.sortBy}
          onSort={(type) => this.setState({ sortBy: type })}
        />

        <p className="small text-secondary">{books.length} libri trovati</p>

        <Row>
          <Col xs={12} md={8}>
            {content}
          </Col>

          <Col xs={12} md={4} className="order-first order-md-last mb-4">
            <div className="sticky-top">
              <CommentArea asin={this.state.selectedAsin} />
            </div>
          </Col>
        </Row>
      </Container>
    )
  }
}

export default BookList
