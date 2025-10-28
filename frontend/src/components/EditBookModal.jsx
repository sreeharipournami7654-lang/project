import { useState, useEffect } from 'react'
import axios from 'axios'

function EditBookModal({ show, book, onClose, onSave }) {
  const [form, setForm] = useState(null)

  useEffect(() => {
    if (book) setForm({ ...book })
  }, [book])

  if (!show) return null
  if (!form) return null

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.put(`http://localhost:5000/api/books/${form._id}`, {
        title: form.title,
        author: form.author,
        genre: form.genre,
        price: Number(form.price),
        stock: Number(form.stock),
        publishedYear: form.publishedYear ? Number(form.publishedYear) : undefined
      })
      onSave(res.data)
      onClose()
    } catch (err) {
      console.error('EditBookModal error', err)
    }
  }

  return (
    <div className="modal-backdrop" style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="card p-3" style={{ width: '720px' }}>
        <h5>Edit Book</h5>
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-2">
              <input name="title" value={form.title} onChange={handleChange} className="form-control" placeholder="Title" required />
            </div>
            <div className="col-md-6 mb-2">
              <input name="author" value={form.author} onChange={handleChange} className="form-control" placeholder="Author" required />
            </div>
            <div className="col-md-4 mb-2">
              <input name="genre" value={form.genre} onChange={handleChange} className="form-control" placeholder="Genre" required />
            </div>
            <div className="col-md-4 mb-2">
              <input name="price" value={form.price} onChange={handleChange} type="number" step="0.01" className="form-control" placeholder="Price" required />
            </div>
            <div className="col-md-4 mb-2">
              <input name="stock" value={form.stock} onChange={handleChange} type="number" className="form-control" placeholder="Stock" />
            </div>
            <div className="col-md-6 mb-2">
              <input name="publishedYear" value={form.publishedYear} onChange={handleChange} type="number" className="form-control" placeholder="Published Year" />
            </div>
            <div className="col-12 d-flex gap-2 mt-2">
              <button className="btn btn-primary" type="submit">Save</button>
              <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditBookModal
