import { Component } from 'react'
import { Alert, Modal, Spinner } from 'react-bootstrap'
import { deleteComment, getComments } from '../api'
import CommentList from './CommentList'
import AddComment from './AddComment'

// Finestra (modal) con le recensioni del libro scelto.
// Riceve il libro (book) e la funzione per chiudersi (onClose)
class CommentArea extends Component {
  constructor(props) {
    super(props)
    this.state = {
      comments: [],
      isLoading: true,
      error: '',
    }
  }

  // Parte UNA volta, appena il componente compare sulla pagina: il momento giusto per la GET
  componentDidMount() {
    this.loadComments()
  }

  // GET delle recensioni. Arrow function perché la passo anche ad AddComment come prop
  loadComments = async () => {
    this.setState({ isLoading: true, error: '' })
    try {
      const comments = await getComments(this.props.book.asin)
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
      <Modal show={true} onHide={this.props.onClose} centered scrollable>
        <Modal.Header closeButton>
          <Modal.Title as="h2" className="h6">
            {this.props.book.title}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <h6>Recensioni ({this.state.comments.length})</h6>
          {content}
          <hr />
          <AddComment asin={this.props.book.asin} onCommentAdded={this.loadComments} />
        </Modal.Body>
      </Modal>
    )
  }
}

export default CommentArea
