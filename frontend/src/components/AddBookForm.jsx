import { useState } from 'react'
import axios from 'axios'

function AddBookForm({ onAdd, onClose }) {
  const [book, setBook] = useState({
    title: '',
    author: '',
    genre: '',
    price: '',
    stock: '',
    publishedYear: ''
  })

  const handleChange = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post('http://localhost:5000/api/books', {
        ...book,
        price: Number(book.price),
        stock: Number(book.stock),
        publishedYear: book.publishedYear ? Number(book.publishedYear) : undefined
      })
      onAdd(res.data)
      setBook({ title: '', author: '', genre: '', price: '', stock: '', publishedYear: '' })
      if (onClose) onClose()
    } catch (err) {
      console.error('AddBookForm error', err)
    }
  }

  return (
    <div className="card p-3 mb-4">
      <h5 className="card-title">Add New Book</h5>
      <form onSubmit={handleSubmit}>
        <div className="row">
          <div className="col-md-6 mb-2">
            <input name="title" value={book.title} onChange={handleChange} className="form-control" placeholder="Title" required />
          </div>
          <div className="col-md-6 mb-2">
            <input name="author" value={book.author} onChange={handleChange} className="form-control" placeholder="Author" required />
          </div>
          <div className="col-md-4 mb-2">
            <input name="genre" value={book.genre} onChange={handleChange} className="form-control" placeholder="Genre" required />
          </div>
          <div className="col-md-4 mb-2">
            <input name="price" value={book.price} onChange={handleChange} type="number" step="0.01" className="form-control" placeholder="Price" required />
          </div>
          <div className="col-md-4 mb-2">
            <input name="stock" value={book.stock} onChange={handleChange} type="number" className="form-control" placeholder="Stock" />
          </div>
          <div className="col-md-6 mb-2">
            <input name="publishedYear" value={book.publishedYear} onChange={handleChange} type="number" className="form-control" placeholder="Published Year" />
          </div>
          <div className="col-md-6 mb-2 d-flex gap-2">
            <button className="btn btn-primary" type="submit">Add Book</button>
            {onClose && <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>}
          </div>
        </div>
      </form>
    </div>
  )
}

export default AddBookForm
