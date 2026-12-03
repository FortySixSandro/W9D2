import { Form } from 'react-bootstrap'

// Menu a tendina per il prezzo massimo: stesso schema di SearchBar
const PriceFilter = ({ value, onPriceChange }) => (
  <Form.Group controlId="maxPrice">
    <Form.Label>Prezzo massimo</Form.Label>
    <Form.Select
      value={value}
      onChange={(event) => onPriceChange(event.target.value)}
    >
      <option value="all">Tutti</option>
      <option value="10">Fino a 10 €</option>
      <option value="15">Fino a 15 €</option>
      <option value="20">Fino a 20 €</option>
    </Form.Select>
  </Form.Group>
)

export default PriceFilter
