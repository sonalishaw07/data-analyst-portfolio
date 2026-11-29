import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skills' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
]

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        Sonali<span>.</span>Shaw
      </div>
      <nav>
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} end={l.to === '/'}>
            {l.label}
          </NavLink>
        ))}
      </nav>
      <p className="side-note">Data Analyst in the making</p>
    </aside>
  )
}

export default Sidebar