import { Button, ButtonGroup } from 'react-bootstrap'

// I tre bottoni di ordinamento: ricevono l'ordinamento attivo (sortBy)
// e la funzione da chiamare al click (onSort)
const SortButtons = ({ sortBy, onSort }) => {
  // Bottone pieno se è quello attivo, solo bordo se no
  const getVariant = (name) => {
    if (sortBy === name) {
      return 'dark'
    } else {
      return 'outline-dark'
    }
  }

  return (
    <ButtonGroup size="sm" className="mb-3">
      <Button variant={getVariant('title')} onClick={() => onSort('title')}>
        Titolo
      </Button>
      <Button variant={getVariant('priceAsc')} onClick={() => onSort('priceAsc')}>
        Prezzo ↑
      </Button>
      <Button variant={getVariant('priceDesc')} onClick={() => onSort('priceDesc')}>
        Prezzo ↓
      </Button>
    </ButtonGroup>
  )
}

export default SortButtons
