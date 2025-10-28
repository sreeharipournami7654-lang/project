import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'

function BookList() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchBooks()
  }, [])

  const fetchBooks = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/books')
      setBooks(response.data)
      setLoading(false)
    } catch (err) {
      setError('Error fetching books')
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await axios.delete(`http://localhost:5000/api/books/${id}`)
        fetchBooks()
      } catch (err) {
        setError('Error deleting book')
      }
    }
  }

  if (loading) return <div>Loading...</div>
  if (error) return <div>{error}</div>

  return (
    <div>
      <h2>Book List</h2>
      <div className="book-list">
        {books.map((book) => (
          <div key={book._id} className="book-card">
            <h3>{book.title}</h3>
            <p>Author: {book.author}</p>
            <p>Genre: {book.genre}</p>
            <p>Price: ${book.price}</p>
            <p>Stock: {book.stock}</p>
            <p>Published: {book.publishedYear}</p>
            <div>
              <Link to={`/edit/${book._id}`} className="btn btn-secondary">
                Edit
              </Link>
              <button
                onClick={() => handleDelete(book._id)}
                className="btn btn-danger"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BookList