// Tutte le chiamate all'API delle recensioni stanno qui, in un file solo.
// I componenti importano queste funzioni e non devono sapere come funziona fetch.

const API_URL = 'https://striveschool-api.herokuapp.com/api'

// Il token NON è scritto nel codice: Vite lo legge dal file .env.local
const TOKEN = import.meta.env.VITE_STRIVE_TOKEN

// Headers comuni a tutte le richieste
const headers = {
  'Content-Type': 'application/json',
  Authorization: 'Bearer ' + TOKEN,
}

// Trasforma una risposta non andata a buon fine in un errore con un messaggio chiaro
const checkResponse = (response) => {
  if (response.status === 401) {
    throw new Error('Token non valido o scaduto: controlla il file .env.local')
  } else if (!response.ok) {
    throw new Error('Errore del server (' + response.status + ')')
  }
}

// GET: tutte le recensioni di un libro
export const getComments = async (asin) => {
  const response = await fetch(API_URL + '/books/' + asin + '/comments/', { headers })
  checkResponse(response)
  return await response.json()
}

// POST: salva una nuova recensione
export const addComment = async (newComment) => {
  const response = await fetch(API_URL + '/comments/', {
    method: 'POST',
    headers,
    body: JSON.stringify(newComment),
  })
  checkResponse(response)
  return await response.json()
}

// DELETE: elimina una recensione tramite il suo _id
export const deleteComment = async (id) => {
  const response = await fetch(API_URL + '/comments/' + id, {
    method: 'DELETE',
    headers,
  })
  checkResponse(response)
}
