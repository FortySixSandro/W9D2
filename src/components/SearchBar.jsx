import { Form } from 'react-bootstrap'

// Campo di ricerca: riceve dal padre il testo da mostrare (value)
// e la funzione da chiamare quando l'utente scrive (onSearch)
const SearchBar = ({ value, onSearch }) => (
  <Form.Group controlId="search">
    <Form.Label>Cerca un libro</Form.Label>
    <Form.Control
      type="text"
      placeholder="Titolo..."
      value={value}
      onChange={(event) => onSearch(event.target.value)}
    />
  </Form.Group>
)

export default SearchBar
