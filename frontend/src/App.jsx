import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import BookList from './components/BookList'
import AddBook from './components/AddBook'
import EditBook from './components/EditBook'
import BookTable from './components/BookTable'
import Navbar from './components/Navbar'
import { ThemeProvider } from './contexts/ThemeContext'
import 'react-toastify/dist/ReactToastify.css'

function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="App">
          <Navbar />
          <div className="container">
            <Routes>
              <Route path="/" element={<BookTable />} />
              <Route path="/list" element={<BookList />} />
              <Route path="/add" element={<AddBook />} />
              <Route path="/edit/:id" element={<EditBook />} />
            </Routes>
          </div>
          <ToastContainer position="bottom-right" theme="colored" />
        </div>
      </Router>
    </ThemeProvider>
  )
}

export default App