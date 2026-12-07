import { Button, Card } from 'react-bootstrap'

// Card di un libro: riceve il libro e la funzione da chiamare per aprire le recensioni
const BookCard = ({ book, isSelected, onSelect }) => {
  // 11.96 → "11.96" → "11,96 €"
  const price = book.price.toFixed(2).replace('.', ',') + ' €'

  // Se la card è quella selezionata, aggiungo un bordo rosso più spesso
  let cardClass = ''
  if (isSelected) {
    cardClass = 'border-danger border-3'
  }

  return (
    <Card className={cardClass}>
      <div className="cover-box overflow-hidden">
        <Card.Img variant="top" src={book.img} alt={book.title} />
      </div>
      <Card.Body className="p-2">
        <Card.Title className="book-title small overflow-hidden">{book.title}</Card.Title>
        <Card.Text className="small mb-2">{price}</Card.Text>
        <Button variant="outline-dark" size="sm" onClick={onSelect}>
          Recensioni
        </Button>
      </Card.Body>
    </Card>
  )
}

export default BookCard
