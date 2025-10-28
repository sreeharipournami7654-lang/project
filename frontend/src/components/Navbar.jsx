import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className="navbar">
      <nav>
        <div>
          <Link to="/">Book Inventory</Link>
        </div>
        <div>
          <Link to="/">Books</Link>
          <Link to="/add">Add Book</Link>
        </div>
      </nav>
    </div>
  )
}

export default Navbar