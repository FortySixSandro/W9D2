import { Component } from 'react'
import { Alert, Card, Spinner } from 'react-bootstrap'
import { deleteComment, getComments } from '../api'
import CommentList from './CommentList'
import AddComment from './AddComment'

// Sezione sempre visibile con le recensioni del libro selezionato.
// Riceve da BookList la prop "asin" (l'id del libro): se è null mostra solo un messaggio.
class CommentArea extends Component {
  constructor(props) {
    super(props)
    this.state = {
      comments: [],
      isLoading: false,
      error: '',
    }
  }

  // Parte ogni volta che CommentArea si aggiorna (props o stato cambiati)
  componentDidUpdate(prevProps) {
    if (prevProps.asin !== this.props.asin && this.props.asin !== null) {
      this.loadComments()
    }
  }

  // GET delle recensioni. Arrow function perché la passo anche ad AddComment come prop
  loadComments = async () => {
    this.setState({ isLoading: true, error: '' })
    try {
      const comments = await getComments(this.props.asin)
      this.setState({ comments: comments })
    } catch (error) {
      this.setState({ error: error.message })
    } finally {
      this.setState({ isLoading: false })
    }
  }

  // DELETE di una recensione, dopo aver chiesto conferma all'utente
  handleDelete = async (id) => {
    if (!window.confirm('Vuoi davvero eliminare questa recensione?')) {
      return
    }
    try {
      await deleteComment(id)
      this.loadComments() // ricarico la lista aggiornata
    } catch (error) {
      this.setState({ error: error.message })
    }
  }

  render() {
    // Nessun libro selezionato: mostro solo un messaggio
    if (this.props.asin === null) {
      return (
        <Card>
          <Card.Body className="text-secondary small">
            Clicca su "Recensioni" in un libro per leggere e scrivere le recensioni.
          </Card.Body>
        </Card>
      )
    }
    // Cosa mostrare al posto della lista: caricamento, errore o le recensioni
    let content
    if (this.state.isLoading) {
      content = (
        <div className="text-center my-3">
          <Spinner animation="border" role="status" />
        </div>
      )
    } else if (this.state.error !== '') {
      content = <Alert variant="danger">{this.state.error}</Alert>
    } else {
      content = <CommentList comments={this.state.comments} onDelete={this.handleDelete} />
    }

    return (
      <Card>
        <Card.Header>
          <h2 className="h6 mb-0">Recensioni ({this.state.comments.length})</h2>
        </Card.Header>
        <Card.Body>
          {content}
          <hr />
          <AddComment asin={this.props.asin} onCommentAdded={this.loadComments} />
        </Card.Body>
      </Card>
    )
  }
}

export default CommentArea
