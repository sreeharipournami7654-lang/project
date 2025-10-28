import { useEffect, useState } from 'react'
import axios from 'axios'
import { toast } from 'react-toastify'
import AddBookForm from './AddBookForm'
import EditBookModal from './EditBookModal'
import DeleteConfirm from './DeleteConfirm'
import { useTheme } from '../contexts/ThemeContext'

function BookTable() {
  const { darkMode, toggleDarkMode } = useTheme()
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [editingBook, setEditingBook] = useState(null)
  const [showEdit, setShowEdit] = useState(false)
  const [showDelete, setShowDelete] = useState(false)
  const [toDelete, setToDelete] = useState(null)
  const [search, setSearch] = useState('')
  const [filterGenre, setFilterGenre] = useState('')
  const [filterAuthor, setFilterAuthor] = useState('')

  // Calculate stats
  const totalBooks = books.length
  const outOfStock = books.filter(b => b.stock === 0).length
  const uniqueGenres = [...new Set(books.map(b => b.genre))]
  const uniqueAuthors = [...new Set(books.map(b => b.author))]

  // Filter books based on search and filters
  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase()) ||
      book.genre.toLowerCase().includes(search.toLowerCase())
    const matchesGenre = !filterGenre || book.genre === filterGenre
    const matchesAuthor = !filterAuthor || book.author === filterAuthor
    return matchesSearch && matchesGenre && matchesAuthor
  })

  useEffect(() => { fetchBooks() }, [])

  const fetchBooks = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/books')
      setBooks(res.data)
      setLoading(false)
    } catch (err) {
      setError('Error loading books')
      setLoading(false)
    }
  }

  const handleAdd = (book) => {
    setBooks(prev => [book, ...prev])
    toast.success('Book added successfully!')
  }

  const handleEditSave = (updated) => {
    setBooks(prev => prev.map(b => (b._id === updated._id ? updated : b)))
    toast.success('Book updated successfully!')
  }

  const openEdit = (book) => {
    setEditingBook(book)
    setShowEdit(true)
  }

  const openDelete = (book) => {
    setToDelete(book)
    setShowDelete(true)
  }

  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/books/${toDelete._id}`)
      setBooks(prev => prev.filter(b => b._id !== toDelete._id))
      setShowDelete(false)
      setToDelete(null)
      toast.success('Book deleted successfully!')
    } catch (err) {
      console.error('delete error', err)
      toast.error('Error deleting book')
  }

  if (loading) return <div>Loading...</div>
  if (error) return <div className="alert alert-danger">{error}</div>

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Book List</h3>
        <button 
          className={`btn ${darkMode ? 'btn-light' : 'btn-dark'}`}
          onClick={toggleDarkMode}
        >
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
      </div>

      <div className="stats-container mb-4">
        <div className="stat-card bg-primary text-white">
          <h4>{totalBooks}</h4>
          <p>Total Books</p>
        </div>
        <div className="stat-card bg-warning text-dark">
          <h4>{outOfStock}</h4>
          <p>Out of Stock</p>
        </div>
        <div className="stat-card bg-info text-white">
          <h4>{uniqueGenres.length}</h4>
          <p>Genres</p>
        </div>
      </div>

      <div className="search-filters">
        <div className="row g-3">
          <div className="col-md-4">
            <input
              type="text"
              className="form-control"
              placeholder="Search books..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <select
              className="form-control"
              value={filterGenre}
              onChange={(e) => setFilterGenre(e.target.value)}
            >
              <option value="">All Genres</option>
              {uniqueGenres.map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>
          <div className="col-md-4">
            <select
              className="form-control"
              value={filterAuthor}
              onChange={(e) => setFilterAuthor(e.target.value)}
            >
              <option value="">All Authors</option>
              {uniqueAuthors.map(author => (
                <option key={author} value={author}>{author}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <AddBookForm onAdd={handleAdd} />

      <div className="table-responsive">
        <table className="table table-striped table-bordered">
          <thead className="table-light">
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>Genre</th>
              <th>Price</th>
              <th>Stock</th>
              <th>Published</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.map(b => (
              <tr key={b._id}>
                <td>{b.title}</td>
                <td>{b.author}</td>
                <td>{b.genre}</td>
                <td>${b.price}</td>
                <td>{b.stock}</td>
                <td>{b.publishedYear}</td>
                <td>
                  <button className="btn btn-sm btn-outline-primary me-2" onClick={() => openEdit(b)}>Edit</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => openDelete(b)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <EditBookModal show={showEdit} book={editingBook} onClose={() => setShowEdit(false)} onSave={handleEditSave} />
      <DeleteConfirm show={showDelete} title={toDelete?.title} onCancel={() => setShowDelete(false)} onConfirm={confirmDelete} />
    </div>
  )
}

export default BookTable
