import { Link } from 'react-router-dom'

function NotFound() {
  return (
    <section>
      <h1>404 – Page Not Found</h1>
      <p className="sub">This page doesn't exist.</p>
      <Link to="/" className="btn">Back to Home</Link>
    </section>
  )
}

export default NotFound