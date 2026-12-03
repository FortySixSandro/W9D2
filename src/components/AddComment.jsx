import { Component } from 'react'
import { Alert, Button, Form } from 'react-bootstrap'
import { addComment } from '../api'

// Form per scrivere una recensione. È una classe perché ha il suo stato:
// il testo scritto, il voto scelto, se sta inviando e un eventuale errore
class AddComment extends Component {
  constructor(props) {
    super(props)
    this.state = {
      comment: '',
      rate: '5',
      isSending: false,
      error: '',
    }
  }

  // Arrow function: così "this" resta il componente anche quando la usa il form
  handleSubmit = async (event) => {
    event.preventDefault() // il form non deve ricaricare la pagina
    this.setState({ isSending: true, error: '' })

    try {
      await addComment({
        comment: this.state.comment,
        rate: Number(this.state.rate),
        elementId: this.props.asin,
      })
      this.setState({ comment: '', rate: '5' }) // svuoto il form
      this.props.onCommentAdded() // avviso il padre: deve ricaricare le recensioni
    } catch (error) {
      this.setState({ error: error.message })
    } finally {
      this.setState({ isSending: false })
    }
  }

  render() {
    let buttonText
    if (this.state.isSending) {
      buttonText = 'Invio in corso...'
    } else {
      buttonText = 'Invia recensione'
    }

    let errorMessage = null
    if (this.state.error !== '') {
      errorMessage = <Alert variant="danger">{this.state.error}</Alert>
    }

    return (
      <Form onSubmit={this.handleSubmit}>
        <h6>Scrivi una recensione</h6>

        <Form.Group controlId="comment" className="mb-2">
          <Form.Label>Commento</Form.Label>
          <Form.Control
            as="textarea"
            rows={2}
            required
            value={this.state.comment}
            onChange={(event) => this.setState({ comment: event.target.value })}
          />
        </Form.Group>

        <Form.Group controlId="rate" className="mb-3">
          <Form.Label>Voto</Form.Label>
          <Form.Select
            value={this.state.rate}
            onChange={(event) => this.setState({ rate: event.target.value })}
          >
            <option value="1">1 ★</option>
            <option value="2">2 ★</option>
            <option value="3">3 ★</option>
            <option value="4">4 ★</option>
            <option value="5">5 ★</option>
          </Form.Select>
        </Form.Group>

        {errorMessage}

        <Button type="submit" variant="dark" disabled={this.state.isSending}>
          {buttonText}
        </Button>
      </Form>
    )
  }
}

export default AddComment
