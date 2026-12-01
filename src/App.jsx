import MyNavbar from './components/MyNavbar'
import Welcome from './components/Welcome'
import BookList from './components/BookList'
import MyFooter from './components/MyFooter'
import fantasyBooks from './data/fantasy.json'

// App mette insieme i componenti e passa l'array di libri a BookList tramite props
function App() {
  return (
    <div className="page">
      <MyNavbar />
      <main>
        <Welcome />
        <BookList books={fantasyBooks} />
      </main>
      <MyFooter />
    </div>
  )
}

export default App
