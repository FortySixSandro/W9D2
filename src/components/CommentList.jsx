import { Button, ListGroup } from 'react-bootstrap'

// Trasforma il voto (da 1 a 5) in stelline: 3 → "★★★☆☆"
const getStars = (rate) => {
  let stars = ''
  for (let i = 1; i <= 5; i++) {
    if (i <= rate) {
      stars = stars + '★'
    } else {
      stars = stars + '☆'
    }
  }
  return stars
}

// Elenco delle recensioni: riceve l'array (comments) e la funzione per eliminare (onDelete)
const CommentList = ({ comments, onDelete }) => {
  if (comments.length === 0) {
    return <p className="text-secondary small">Ancora nessuna recensione: scrivi la prima!</p>
  }

  return (
    <ListGroup className="mb-3">
      {comments.map((comment) => (
        <ListGroup.Item key={comment._id} className="d-flex justify-content-between gap-2">
          <div className="text-break">
            <div className="text-warning">{getStars(comment.rate)}</div>
            <p className="mb-1">{comment.comment}</p>
            <small className="text-secondary">{comment.author}</small>
          </div>
          <div>
            <Button variant="outline-danger" size="sm" onClick={() => onDelete(comment._id)}>
              Elimina
            </Button>
          </div>
        </ListGroup.Item>
      ))}
    </ListGroup>
  )
}

export default CommentList
