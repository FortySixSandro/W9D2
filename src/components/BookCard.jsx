import { Card } from 'react-bootstrap'

// Card di un libro: riceve il libro dalle props (destructuring) e lo mostra
const BookCard = ({ book }) => {
  // 11.96 → "11.96" → "11,96 €"
  const price = book.price.toFixed(2).replace('.', ',') + ' €'

  return (
    <Card>
      <div className="cover-box overflow-hidden">
        <Card.Img variant="top" src={book.img} alt={book.title} />
      </div>
      <Card.Body className="p-2">
        <Card.Title className="book-title small overflow-hidden">{book.title}</Card.Title>
        <Card.Text className="small">{price}</Card.Text>
      </Card.Body>
    </Card>
  )
}

export default BookCard
