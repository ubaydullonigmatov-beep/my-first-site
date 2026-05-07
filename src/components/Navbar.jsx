import { NavLink } from 'react-router-dom'
import "./Navbar.css"

const Navbar = () => {
	return (
		<nav className="navbar">
      <div className='navbar-shell'>
				<NavLink to="/"></NavLink>
				<ul className="nav-links">
					<li>
						<NavLink to="/">Home</NavLink>
					</li>
					<li>
						<NavLink to="/contact">Contact</NavLink>
					</li>
				</ul>
        </div>
		</nav>
	)
}

export default Navbar